
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../features/cart/cartSlice";

import {
  selectSubtotal,
  selectDiscount,
  selectTax,
  selectTotal,
} from "../app/selectors";

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const items = useSelector((state) => state.cart.items);

  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscount);
  const tax = useSelector(selectTax);
  const total = useSelector(selectTotal);

  return (
    <div className="container">

      <h1 className="section-title">Shopping Cart</h1>

      {items.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty!</h2>
          <button
            className="add-btn"
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="cart-layout">

          <div className="cart-items">

            {items.map((item) => (
              <div className="cart-item" key={item.id}>

                <img src={item.image} alt={item.title} />

                <div className="cart-info">
                  <h3>{item.title}</h3>

                  <p>${item.price.toFixed(2)}</p>

                  <div className="quantity">
                    <button
                      onClick={() =>
                        dispatch(decreaseQuantity(item.id))
                      }
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        dispatch(increaseQuantity(item.id))
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      dispatch(removeFromCart(item.id))
                    }
                  >
                    Remove
                  </button>
                </div>

                <strong>
                  ${(item.price * item.quantity).toFixed(2)}
                </strong>

              </div>
            ))}

          </div>

          {/* Price Summary */}
          <div className="summary">

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className="summary-row">
              <span>Discount (10%)</span>
              <span>-${discount.toFixed(2)}</span>
            </div>

            <div className="summary-row">
              <span>Tax (5%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>

            <hr />

            <div className="summary-row total">
              <span>Final Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <p className="discount-note">
              Get 10% discount on purchases above $5000.
            </p>

            <button
              className="checkout-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default Cart;
