import { createSlice } from "@reduxjs/toolkit";
import { toast, Zoom } from "react-toastify";


const initialState = {
  orders: [],
  currentOrder: null,
  loading: false,
  error: null,
};

const orderSlice = createSlice({
  name: "order",
  initialState,

  reducers: {
    setOrders: (state, action) => {
      state.orders = action.payload;
    },

    setCurrentOrder: (state, action) => {
      state.currentOrder = action.payload;
    },

    setOrderLoading: (state, action) => {
      state.loading = action.payload;
    },

    setOrderError: (state, action) => {
      state.error = action.payload;
    },

    clearCurrentOrder: (state) => {
      state.currentOrder = null;
    },

    clearOrderError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setOrders,
  setCurrentOrder,
  setOrderLoading,
  setOrderError,
  clearCurrentOrder,
  clearOrderError,
} = orderSlice.actions;

export default orderSlice.reducer;
