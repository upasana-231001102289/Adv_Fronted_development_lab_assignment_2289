
import { createSelector } from "@reduxjs/toolkit";

import { productSelectors } from "../features/products/productsSlice";

// Get all products
export const selectAllProducts =
  productSelectors.selectAll;

// Filter products
export const selectFilteredProducts = createSelector(
  [
    selectAllProducts,
    (state) => state.preferences.search,
    (state) => state.preferences.category,
    (state) => state.preferences.sort,
  ],

  (products, search, category, sort) => {
    let result = [...products];

    if (search.trim()) {
      result = result.filter((product) =>
        product.title
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    if (category !== "all") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
      result.sort(
        (a, b) => b.rating.rate - a.rating.rate
      );
    }

    return result;
  }
);

// Calculate cart subtotal
export const selectSubtotal = createSelector(
  [(state) => state.cart.items],

  (items) =>
    items.reduce(
      (total, item) =>
        total + item.price * item.quantity,
      0
    )
);

// Calculate discount: 10% above ₹5000
export const selectDiscount = createSelector(
  [selectSubtotal],

  (subtotal) =>
    subtotal >= 5000 ? subtotal * 0.1 : 0
);

// Calculate tax: 5% after discount
export const selectTax = createSelector(
  [selectSubtotal, selectDiscount],

  (subtotal, discount) =>
    (subtotal - discount) * 0.05
);

// Calculate final amount
export const selectTotal = createSelector(
  [selectSubtotal, selectDiscount, selectTax],

  (subtotal, discount, tax) =>
    subtotal - discount + tax
);

// Cart item count
export const selectCartCount = createSelector(
  [(state) => state.cart.items],

  (items) =>
    items.reduce(
      (total, item) => total + item.quantity,
      0
    )
);
