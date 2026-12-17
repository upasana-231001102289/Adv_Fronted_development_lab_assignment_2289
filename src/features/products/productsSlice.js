
import {
  createSlice,
  createAsyncThunk,
  createEntityAdapter,
} from "@reduxjs/toolkit";

import axios from "axios";

// Normalize product data
const productsAdapter = createEntityAdapter({
  selectId: (product) => product.id,
});

// Fetch all products
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        "https://fakestoreapi.com/products"
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.message || "Failed to fetch products"
      );
    }
  }
);

// Fetch categories
export const fetchCategories = createAsyncThunk(
  "products/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        "https://fakestoreapi.com/products/categories"
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const productsSlice = createSlice({
  name: "products",

  initialState: productsAdapter.getInitialState({
    loading: false,
    error: null,
    categories: [],
    categoriesLoading: false,
  }),

  reducers: {},

  extraReducers: (builder) => {
    builder
      // Fetch products pending
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // Fetch products fulfilled
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        productsAdapter.setAll(state, action.payload);
      })

      // Fetch products rejected
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || action.error.message;
      })

      // Fetch categories pending
      .addCase(fetchCategories.pending, (state) => {
        state.categoriesLoading = true;
      })

      // Fetch categories fulfilled
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categoriesLoading = false;
        state.categories = action.payload;
      })

      // Fetch categories rejected
      .addCase(fetchCategories.rejected, (state, action) => {
        state.categoriesLoading = false;
        state.error = action.payload || action.error.message;
      });
  },
});

export const productSelectors =
  productsAdapter.getSelectors(
    (state) => state.products
  );

export default productsSlice.reducer;
