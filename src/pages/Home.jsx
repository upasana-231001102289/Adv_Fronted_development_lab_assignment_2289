
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchProducts,
  fetchCategories,
} from "../features/products/productsSlice";

import {
  setSearch,
  setCategory,
  setSort,
} from "../features/preferences/preferencesSlice";

import { selectFilteredProducts } from "../app/selectors";

import ProductCard from "../components/ProductCard";

function Home() {
  const dispatch = useDispatch();

  const products = useSelector(selectFilteredProducts);

  const { loading, error, categories } = useSelector(
    (state) => state.products
  );

  const { search, category, sort } = useSelector(
    (state) => state.preferences
  );

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <div className="container">

      <div className="hero">
        <h1>Welcome to ShopEase</h1>
        <p>Discover products at amazing prices!</p>
      </div>

      <h2 className="section-title">Our Products</h2>

      {/* Search and Filters */}
      <div className="filters">

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) =>
            dispatch(setSearch(e.target.value))
          }
        />

        <select
          value={category}
          onChange={(e) =>
            dispatch(setCategory(e.target.value))
          }
        >
          <option value="all">All Categories</option>

          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) =>
            dispatch(setSort(e.target.value))
          }
        >
          <option value="default">Default Sorting</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>

      </div>

      {/* Loading State */}
      {loading && (
        <div className="message">
          Loading products...
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="error">
          <p>Error: {error}</p>

          <button
            onClick={() => dispatch(fetchProducts())}
          >
            Try Again
          </button>
        </div>
      )}

      {/* Product List */}
      {!loading && !error && (
        <div className="product-grid">

          {products.length > 0 ? (
            products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))
          ) : (
            <p className="message">
              No products found.
            </p>
          )}

        </div>
      )}

    </div>
  );
}

export default Home;
