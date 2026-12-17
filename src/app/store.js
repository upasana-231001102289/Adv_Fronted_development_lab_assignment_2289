
import { configureStore } from "@reduxjs/toolkit";

import productsReducer from "../features/products/productsSlice";
import cartReducer from "../features/cart/cartSlice";
import authReducer from "../features/auth/authSlice";
import ordersReducer from "../features/orders/ordersSlice";
import preferencesReducer from "../features/preferences/preferencesSlice";

import loggerMiddleware from "../middleware/logger";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    auth: authReducer,
    orders: ordersReducer,
    preferences: preferencesReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
});

// Persist cart and preferences
store.subscribe(() => {
  const state = store.getState();

  localStorage.setItem(
    "cart",
    JSON.stringify(state.cart.items)
  );

  localStorage.setItem(
    "preferences",
    JSON.stringify(state.preferences)
  );

  if (state.auth.isAuthenticated) {
    sessionStorage.setItem(
      "user",
      JSON.stringify(state.auth.user)
    );
  } else {
    sessionStorage.removeItem("user");
  }
});

