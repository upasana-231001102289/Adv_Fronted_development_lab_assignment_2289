
import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchProducts,
  productSelectors,
} from "../features/products/productsSlice";

import { addToCart } from "../features/cart/cartSlice";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const product = useSelector((state) =>
    productSelectors.selectById(state, Number(id))
  );

  const loading = useSelector(
    (state) => state.products.loading
  );

  useEffect(() => {
    if (!product) {
      dispatch(fetchProducts());
    }
  }, [dispatch, product]);

  if (loading && !product) {
    return <p className="message">Loading product...</p>;
  }

  if (!product) {
    return <p className="message">Product not found.</p>;
  }

  return (
    <div className="details-container">

      <img src={product.image} alt={product.title} />

      <div>
        <h1>{product.title}</h1>

        <p>{product.description}</p>

        <p className="category">
          Category: {product.category}
        </p>

        <p>⭐ {product.rating.rate}</p>

        <h2 className="price">
          ${product.price.toFixed(2)}
        </h2>

        <button
          className="add-btn"
          onClick={() => {
            dispatch(addToCart(product));
            navigate("/cart");
          }}
        >
          Add to Cart
        </button>

        <button
          className="details-btn"
          onClick={() => navigate("/")}
        >
          Back to Products
        </button>
      </div>

    </div>
  );
}

export default ProductDetails;
