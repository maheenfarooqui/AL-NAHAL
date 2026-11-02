
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../api/axios";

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

// Add product to database cart
export const addCartItem = createAsyncThunk(
  "cart/addItem",
  async ({ productId, quantity = 1 }, { rejectWithValue }) => {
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

// Update quantity in database cart
export const updateCartItem = createAsyncThunk(
  "cart/updateItem",
  async ({ productId, quantity }, { rejectWithValue }) => {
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

// Remove product from database cart
export const removeCartItem = createAsyncThunk(
  "cart/removeItem",
  async (productId, { rejectWithValue }) => {
    try {
      const response = await api.delete(`/cart/delete/${productId}`);

      return normalizeCart(response.data.cart);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

const initialState = {
  items: [],
  loading: false,
  error: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    clearCart: (state) => {
      state.items = [];
    },
    clearCartError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCartFromServer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCartFromServer.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCartFromServer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(addCartItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addCartItem.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(addCartItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(updateCartItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(updateCartItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(removeCartItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeCartItem.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(removeCartItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCart, clearCartError } = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;

export const selectCartCount = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);

export const selectCartTotal = (state) =>
  state.cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

export default cartSlice.reducer;
