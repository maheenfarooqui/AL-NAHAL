import mongoose from "mongoose";
import orderModel from "../models/order.model.js";
import userModel from "../models/user.model.js";
import productModel from "../models/product.model.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Guest cart comes from the request body: [{ productId, quantity }].
// Merge duplicates and validate before touching the database.
function parseGuestItems(rawItems) {
  if (!Array.isArray(rawItems) || !rawItems.length) {
    throw new Error("CART_EMPTY");
  }

  const merged = new Map();

  for (const item of rawItems) {
    const productId = item?.productId;
    const quantity = Number(item?.quantity);

    if (!mongoose.isValidObjectId(productId)) {
      throw new Error("INVALID_ITEMS");
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new Error("INVALID_ITEMS");
    }

    merged.set(productId, (merged.get(productId) || 0) + quantity);
  }

  return [...merged].map(([product, quantity]) => ({ product, quantity }));
}

export const createOrder = async (req, res) => {
  const { fullName, phone, address, city } = req.body;
  const isGuest = !req.user;

  // Validate customer details
  if (![fullName, phone, address, city].every(
    (value) => typeof value === "string" && value.trim()
  )) {
    return res.status(400).json({
      message: "Full name, phone, address and city are required.",
    });
  }

  const guestEmail =
    typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";

  if (isGuest && !EMAIL_REGEX.test(guestEmail)) {
    return res.status(400).json({
      message: "A valid email is required so you can track your order later.",
    });
  }

  const session = await mongoose.startSession();

  try {
    let createdOrder;

    await session.withTransaction(async () => {
      let user = null;
      let cartItems;

      if (isGuest) {
        cartItems = parseGuestItems(req.body.items);
      } else {
        user = await userModel.findById(req.user.id).session(session);

        if (!user) {
          throw new Error("USER_NOT_FOUND");
        }

        if (!user.cart.length) {
          throw new Error("CART_EMPTY");
        }

        cartItems = user.cart;
      }

      const items = [];
      let subtotal = 0;

      for (const cartItem of cartItems) {
        const product = await productModel
          .findById(cartItem.product)
          .session(session);

        if (!product) {
          throw new Error("PRODUCT_NOT_FOUND");
        }

        // Reserve/decrease stock only if enough remains.
        const updatedProduct = await productModel.findOneAndUpdate(
          {
            _id: product._id,
            stock: { $gte: cartItem.quantity },
          },
          { $inc: { stock: -cartItem.quantity } },
          { new: true, session }
        );

        if (!updatedProduct) {
          throw new Error(`INSUFFICIENT_STOCK:${product.name}`);
        }

        // Price always comes from the database, never from the client.
        items.push({
          product: product._id,
          name: product.name,
          image: product.image,
          price: product.price,
          quantity: cartItem.quantity,
        });

        subtotal += product.price * cartItem.quantity;
      }

      // Set shipping fee here. For now, delivery is free.
      const shippingFee = 0;
      const totalAmount = subtotal + shippingFee;

      const orders = await orderModel.create(
        [
          {
            user: user?._id ?? null,
            email: user ? user.email : guestEmail,
            items,
            shippingAddress: {
              fullName: fullName.trim(),
              phone: phone.trim(),
              address: address.trim(),
              city: city.trim(),
            },
            subtotal,
            shippingFee,
            totalAmount,
            paymentMethod: "COD",
            paymentStatus: "PENDING",
            orderStatus: "PLACED",
          },
        ],
        { session }
      );

      createdOrder = orders[0];

      // Empty the saved cart only after order creation succeeds.
      if (user) {
        user.cart = [];
        await user.save({ session });
      }
    });

    return res.status(201).json({
      message: "Order placed successfully!",
      order: createdOrder,
    });
  } catch (error) {
    console.error("Create order error:", error);

    if (error.message === "USER_NOT_FOUND") {
      return res.status(404).json({ message: "User not found." });
    }

    if (error.message === "CART_EMPTY") {
      return res.status(400).json({ message: "Your cart is empty." });
    }

    if (error.message === "INVALID_ITEMS") {
      return res.status(400).json({ message: "Your cart has invalid items." });
    }

    if (error.message === "PRODUCT_NOT_FOUND") {
      return res.status(404).json({
        message: "A product in your cart no longer exists.",
      });
    }

    if (error.message.startsWith("INSUFFICIENT_STOCK:")) {
      const productName = error.message.split(":")[1];

      return res.status(400).json({
        message: `Not enough stock available for ${productName}. Please update your cart.`,
      });
    }

    return res.status(500).json({
      message: "Unable to place your order. Please try again.",
    });
  } finally {
    await session.endSession();
  }
};

// Get the logged-in user's orders, including guest orders placed with the same email
export const getMyOrders = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.id).select("email");

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    const orders = await orderModel
      .find({
        $or: [
          { user: user._id },
          { user: null, email: user.email.toLowerCase() },
        ],
      })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Orders fetched successfully.",
      orders,
    });
  } catch (error) {
    console.error("Fetch my orders error:", error);

    return res.status(500).json({
      message: "Unable to fetch your orders.",
    });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await orderModel
      .find()
      .populate("user", "username email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "All orders fetched successfully.",
      orders,
    });
  } catch (error) {
    console.error("Fetch all orders error:", error);
    return res.status(500).json({
      message: "Unable to fetch orders.",
    });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "PLACED",
      "CONFIRMED",
      "PROCESSING",
      "SHIPPED",
      "DELIVERED",
      "CANCELLED",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid order status.",
      });
    }

    const order = await orderModel.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found.",
      });
    }

    order.orderStatus = status;
    await order.save();

    return res.status(200).json({
      message: "Order status updated successfully.",
      order,
    });
  } catch (error) {
    console.error("Update order status error:", error);
    return res.status(500).json({
      message: "Unable to update order status.",
    });
  }
};
