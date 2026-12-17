
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Load saved orders
const loadOrders = () => {
  try {
    return JSON.parse(localStorage.getItem("orders")) || [];
  } catch {
    return [];
  }
};

// Async order placement
export const placeOrder = createAsyncThunk(
  "orders/placeOrder",
  async (orderData, { rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      return {
        ...orderData,
        id: Date.now(),
        date: new Date().toLocaleDateString(),
        status: "Confirmed",
      };
    } catch (error) {
      return rejectWithValue("Failed to place order");
    }
  }
);

const ordersSlice = createSlice({
  name: "orders",

  initialState: {
    items: loadOrders(),
    loading: false,
    error: null,
  },

  reducers: {
    clearOrders: (state) => {
      state.items = [];
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(placeOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(placeOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.items.unshift(action.payload);
      })

      .addCase(placeOrder.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || "Something went wrong";
      });
  },
});

export const { clearOrders } = ordersSlice.actions;

export default ordersSlice.reducer;
