import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../api/axios";

const GUEST_CART_KEY = "alnahal_guest_cart";

// Convert backend cart format into the format used by our UI
const normalizeCart = (cart = []) =>
  cart
    .filter((item) => item.product)
    .map((item) => ({
      ...item.product,
      quantity: item.quantity,
    }));

const getErrorMessage = (error) =>
  error.response?.data?.message || "Something went wrong";

// ---- Guest cart (saved in the browser) ----
const loadGuestCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(GUEST_CART_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const saveGuestCart = (items) => {
  localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));
};

export const clearGuestCart = () => localStorage.removeItem(GUEST_CART_KEY);

const isGuest = (getState) => getState().cart.isGuest;

// Called after the auth check.
// Logged in: move any guest cart items into the account, then load the server cart.
// Guest: load the cart saved in the browser.
export const initCart = createAsyncThunk(
  "cart/init",
  async ({ loggedIn }, { rejectWithValue }) => {
    if (!loggedIn) {
      return { isGuest: true, items: loadGuestCart() };
    }

    try {
      const guestItems = loadGuestCart();

      for (const item of guestItems) {
        try {
          await api.post("/cart/create", {
            productId: item._id,
            quantity: item.quantity,
          });
        } catch (error) {
          // Skip items that are out of stock or no longer exist.
          console.error("Could not move guest cart item:", getErrorMessage(error));
        }
      }

      clearGuestCart();

      const response = await api.get("/cart");
      return { isGuest: false, items: normalizeCart(response.data.cart) };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

// Fetch logged-in user's cart
export const fetchCartFromServer = createAsyncThunk(
  "cart/fetchFromServer",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/cart");
      return normalizeCart(response.data.cart);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

// Add product to cart.
// Guests must pass the full `product` object so it can be shown in the cart.
export const addCartItem = createAsyncThunk(
  "cart/addItem",
  async ({ productId, quantity = 1, product }, { getState, rejectWithValue }) => {
    if (isGuest(getState)) {
      if (!product) return rejectWithValue("Product details missing");

      const items = getState().cart.items.map((item) => ({ ...item }));
      const existing = items.find((item) => item._id === productId);
      const newQuantity = (existing?.quantity || 0) + quantity;

      if (newQuantity > product.stock) {
        return rejectWithValue("Requested quantity exceeds available stock");
      }

      if (existing) {
        existing.quantity = newQuantity;
      } else {
        items.push({ ...product, quantity });
      }

      saveGuestCart(items);
      return items;
    }

    try {
      const response = await api.post("/cart/create", {
        productId,
        quantity,
      });

      return normalizeCart(response.data.cart);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

// Update quantity in cart
export const updateCartItem = createAsyncThunk(
  "cart/updateItem",
  async ({ productId, quantity }, { getState, rejectWithValue }) => {
    if (isGuest(getState)) {
      const items = getState().cart.items.map((item) => ({ ...item }));
      const existing = items.find((item) => item._id === productId);

      if (!existing) return rejectWithValue("Product not found in cart");

      if (quantity > existing.stock) {
        return rejectWithValue("Requested quantity exceeds available stock");
      }

      existing.quantity = quantity;
      saveGuestCart(items);
      return items;
    }

    try {
      const response = await api.put(`/cart/edit/${productId}`, {
        quantity,
      });

      return normalizeCart(response.data.cart);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

// Remove product from cart
export const removeCartItem = createAsyncThunk(
  "cart/removeItem",
  async (productId, { getState, rejectWithValue }) => {
    if (isGuest(getState)) {
      const items = getState().cart.items.filter((item) => item._id !== productId);
      saveGuestCart(items);
      return items;
    }

    try {
      const response = await api.delete(`/cart/delete/${productId}`);

      return normalizeCart(response.data.cart);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

const initialState = {
  // Start as guest with the browser cart; initCart switches to the account cart after login.
  items: loadGuestCart(),
  isGuest: true,
  loading: false,
  error: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Empties the cart (after an order or logout). Also clears the browser copy.
    clearCart: (state) => {
      state.items = [];
      clearGuestCart();
    },
    // After logout the visitor is a guest again.
    setGuestMode: (state) => {
      state.isGuest = true;
      state.items = [];
      clearGuestCart();
    },
    clearCartError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    const pending = (state) => {
      state.loading = true;
      state.error = null;
    };
    const fulfilled = (state, action) => {
      state.loading = false;
      state.items = action.payload;
    };
    const rejected = (state, action) => {
      state.loading = false;
      state.error = action.payload;
    };

    builder
      .addCase(initCart.pending, pending)
      .addCase(initCart.fulfilled, (state, action) => {
        state.loading = false;
        state.isGuest = action.payload.isGuest;
        state.items = action.payload.items;
      })
      .addCase(initCart.rejected, rejected);

    for (const thunk of [fetchCartFromServer, addCartItem, updateCartItem, removeCartItem]) {
      builder
        .addCase(thunk.pending, pending)
        .addCase(thunk.fulfilled, fulfilled)
        .addCase(thunk.rejected, rejected);
    }
  },
});

export const { clearCart, setGuestMode, clearCartError } = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectIsGuest = (state) => state.cart.isGuest;

export const selectCartCount = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);

export const selectCartTotal = (state) =>
  state.cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

export default cartSlice.reducer;
