
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { X, Trash2, Plus, Minus, CheckCircle } from "lucide-react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import shoppingBag from "../../assets/cart.png"
import { sizedImage } from "../../utils/imageUrl";

import {
  selectCartCount,
  selectCartItems,
  selectCartTotal,
  removeCartItem,
  updateCartItem,
  clearCart,
  selectIsGuest,
} from "../../redux/features/cart/cartSlice";

import { createOrder } from "../../api/orderApi/orderApi";

const emptyCustomer = {
  fullName: "",
  phone: "",
  email: "",
  address: "",
  city: "",
};

function FloatingCart() {
  const dispatch = useDispatch();

  const cartCount = useSelector(selectCartCount);
  const cartItems = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);
  const isGuest = useSelector(selectIsGuest);

  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [placedAsGuest, setPlacedAsGuest] = useState(false);

  const [customer, setCustomer] = useState(emptyCustomer);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCustomer((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!cartItems.length) {
      toast.error("Your cart is empty.");
      return;
    }

    try {
      setIsSubmitting(true);

      const { email, ...details } = customer;

      // Logged-in users: backend reads the cart from the account.
      // Guests: send the browser cart items and an email for tracking later.
      const payload = isGuest
        ? {
            ...details,
            email,
            items: cartItems.map((item) => ({
              productId: item._id,
              quantity: item.quantity,
            })),
          }
        : details;

      const response = await createOrder(payload);

      // Order is saved; empty the cart (database cart is cleared by the backend).
      dispatch(clearCart());

      setPlacedOrder(response.order);
      setPlacedAsGuest(isGuest);
      setCustomer(emptyCustomer);

      toast.success("Your order has been placed successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to place your order."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cartCount === 0 && !placedOrder) return null;

  return (
    <>
      {/* Floating Cart Button */}
      {!placedOrder && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={`Open cart, ${cartCount} items`}
          className="fixed bottom-24 right-6 md:bottom-28 md:right-8 z-[1100] flex h-14 w-14 items-center justify-center text-white rounded-full shadow-xl transition hover:scale-110  cursor-pointer"
        >
          <img
            src={shoppingBag}
            alt=""
            width="128"
            height="128"
            className="w-[80px] md:w-[100px]"
          />

          <span className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#C2501A] px-1 text-xs font-bold text-white">
            {cartCount}
          </span>
        </button>
      )}

      {/* Order Success Screen */}
      {placedOrder && (
        <div className="fixed inset-0 z-[1300] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl">
            <CheckCircle className="mx-auto mb-4 text-green-600" size={60} />

            <h2 className="text-2xl font-bold text-[#5A3733]">
              Order Placed Successfully!
            </h2>

            <p className="mt-3 text-gray-600">
              Thank you for shopping with Al-Nahal.
            </p>

            <div className="mt-5 rounded-xl bg-[#F9F4F0] p-4 text-left">
              <p className="text-sm text-gray-600">Order ID</p>
              <p className="break-all font-semibold text-[#5A3733]">
                {placedOrder._id}
              </p>

              <p className="mt-3 text-sm text-gray-600">Total Amount</p>
              <p className="font-bold text-[#B84A14]">
                Rs. {placedOrder.totalAmount?.toLocaleString("en-PK")}
              </p>
              <p className="text-xs text-gray-500">
                + Delivery charges (according to your area, confirmed on call)
              </p>

              <p className="mt-3 text-sm text-gray-600">Payment Method</p>
              <p className="font-semibold">Cash on Delivery</p>
            </div>

            <p className="mt-4 text-sm text-gray-600">
              {placedAsGuest ? (
                <>
                  Want to track this order?{" "}
                  <Link
                    to="/auth"
                    onClick={() => {
                      setPlacedOrder(null);
                      setIsOpen(false);
                    }}
                    className="font-semibold text-[#B84A14] underline"
                  >
                    Continue with Google
                  </Link>{" "}
                  with <span className="font-semibold">{placedOrder.email}</span>.
                </>
              ) : (
                <>
                  Track it anytime from{" "}
                  <Link
                    to="/my-orders"
                    onClick={() => {
                      setPlacedOrder(null);
                      setIsOpen(false);
                    }}
                    className="font-semibold text-[#B84A14] underline"
                  >
                    My Orders
                  </Link>
                  .
                </>
              )}
            </p>

            <button
              type="button"
              onClick={() => {
                setPlacedOrder(null);
                setIsOpen(false);
              }}
              className="mt-6 w-full rounded-xl bg-[#C2501A] px-5 py-3 font-bold text-white hover:bg-[#EDAC1D]"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}

      {/* Cart Modal */}
      {isOpen && !placedOrder && (
        <div
          className="fixed inset-0 z-[1200] bg-black/50"
          onClick={() => setIsOpen(false)}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            onClick={(e) => e.stopPropagation()}
            className="absolute top-0 right-0 flex h-full w-full max-w-md flex-col bg-[#F9F4F0] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
              <div>
                <h2 id="cart-title" className="text-2xl font-bold text-[#5A3733]">
                  Your Cart
                </h2>
                <p className="text-sm text-[#7C848F]">
                  {cartCount} item(s) in your cart
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close cart"
                className="rounded-full p-2 text-[#5A3733] hover:bg-gray-200"
              >
                <X size={24} />
              </button>
            </div>

            {/* Products */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cartItems.length === 0 ? (
                <p className="py-10 text-center text-gray-500">
                  Your cart is empty.
                </p>
              ) : (
                <div className="space-y-5">
                  {cartItems.map((item) => (
                    <div
                      key={item._id}
                      className="flex gap-3 border-b border-gray-200 pb-5"
                    >
                      <div className="flex h-24 w-24 shrink-0 items-center justify-center p-2">
                        <img
                          src={sizedImage(item.image, 160)}
                          alt={item.name}
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-[#5A3733]">
                          {item.name}
                        </h3>

                        <p className="mt-1 font-bold text-[#B84A14]">
                          Rs. {item.price}
                        </p>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              disabled={isSubmitting}
                              onClick={() => {
                                if (item.quantity > 1) {
                                  dispatch(
                                    updateCartItem({
                                      productId: item._id,
                                      quantity: item.quantity - 1,
                                    })
                                  )
                                    .unwrap()
                                    .catch((error) => toast.error(error));
                                }
                              }}
                              className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-100"
                            >
                              <Minus size={15} />
                            </button>

                            <span className="min-w-4 text-center font-semibold">
                              {item.quantity}
                            </span>

                            <button
                              type="button"
                              disabled={isSubmitting}
                              onClick={() =>
                                dispatch(
                                  updateCartItem({
                                    productId: item._id,
                                    quantity: item.quantity + 1,
                                  })
                                )
                                  .unwrap()
                                  .catch((error) => toast.error(error))
                              }
                              className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-100"
                            >
                              <Plus size={15} />
                            </button>
                          </div>

                          <button
                            type="button"
                            disabled={isSubmitting}
                            onClick={() =>
                              dispatch(removeCartItem(item._id))
                                .unwrap()
                                .catch((error) => toast.error(error))
                            }
                            className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Customer Form */}
              <form
                id="order-form"
                onSubmit={handleSubmit}
                className="mt-6 space-y-4"
              >
                <h3 className="text-xl font-bold text-[#5A3733]">
                  Delivery Details
                </h3>

                <div>
                  <label htmlFor="fullName" className="mb-1 block text-sm font-medium text-[#4D5159]">
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={customer.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 outline-none focus:border-[#EB6D2F]"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="mb-1 block text-sm font-medium text-[#4D5159]">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={customer.phone}
                    onChange={handleChange}
                    placeholder="03XXXXXXXXX"
                    required
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 outline-none focus:border-[#EB6D2F]"
                  />
                </div>

                {isGuest && (
                  <div>
                    <label htmlFor="email" className="mb-1 block text-sm font-medium text-[#4D5159]">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={customer.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 outline-none focus:border-[#EB6D2F]"
                    />
                    <p className="mt-1 text-xs text-gray-500">
                      To track your order later, use "Continue with Google" with this email.
                    </p>
                  </div>
                )}

                <div>
                  <label htmlFor="address" className="mb-1 block text-sm font-medium text-[#4D5159]">
                    Delivery Address
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    autoComplete="street-address"
                    value={customer.address}
                    onChange={handleChange}
                    placeholder="Enter your complete address"
                    required
                    rows={3}
                    className="w-full resize-none rounded-lg border border-gray-300 bg-white px-3 py-3 outline-none focus:border-[#EB6D2F]"
                  />
                </div>

                <div>
                  <label htmlFor="city" className="mb-1 block text-sm font-medium text-[#4D5159]">
                    City
                  </label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    value={customer.city}
                    onChange={handleChange}
                    placeholder="Enter your city"
                    required
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 outline-none focus:border-[#EB6D2F]"
                  />
                </div>
              </form>
            </div>

            {/* Total and Submit */}
            <div className="border-t border-gray-200 bg-white px-5 py-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-medium text-[#4D5159]">Total Amount</span>
                <span className="text-xl font-bold text-[#5A3733]">
                  Rs. {cartTotal.toLocaleString("en-PK")}
                </span>
              </div>
              <p className="-mt-2 mb-4 text-xs text-gray-500">
                Delivery charges are applicable according to your area and will
                be confirmed on call before dispatch.
              </p>

              <button
                type="submit"
                form="order-form"
                disabled={cartItems.length === 0 || isSubmitting}
                className="w-full rounded-xl bg-[#C2501A] px-5 py-3 font-bold text-white transition hover:bg-[#EDAC1D] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting ? "Placing Order..." : "Confirm Order"}
              </button>

              <p className="mt-2 text-center text-xs text-gray-500">
                Payment method: Cash on Delivery
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

export default FloatingCart;
