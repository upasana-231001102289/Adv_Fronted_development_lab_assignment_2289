
import React, { useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  placeOrder,
} from "../features/orders/ordersSlice";

import {
  clearCart,
} from "../features/cart/cartSlice";

import {
  selectSubtotal,
  selectDiscount,
  selectTax,
  selectTotal,
} from "../app/selectors";

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const items = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state.auth.user);

  const { loading, error } = useSelector(
    (state) => state.orders
  );

  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscount);
  const tax = useSelector(selectTax);
  const total = useSelector(selectTotal);

  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("Cash on Delivery");
  const [message, setMessage] = useState("");

  const handleCheckout = async (e) => {
    e.preventDefault();

    setMessage("");

    if (items.length === 0) {
      setMessage("Your cart is empty.");
      return;
    }

    if (!address.trim()) {
      setMessage("Please enter your delivery address.");
      return;
    }

    const orderData = {
      customer: user.email,
      address,
      payment,
      items: [...items],
      subtotal,
      discount,
      tax,
      total,
    };

    const result = await dispatch(placeOrder(orderData));

    if (placeOrder.fulfilled.match(result)) {
      dispatch(clearCart());
      navigate("/orders");
    }
  };

  return (
    <div className="container">

      <h1 className="section-title">Checkout</h1>

      <form className="checkout-form" onSubmit={handleCheckout}>

        <h2>Delivery Information</h2>

        <label>Email</label>
        <input
          type="email"
          value={user?.email || ""}
          readOnly
        />

        <label>Delivery Address</label>
        <textarea
          placeholder="Enter your complete address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />

        <label>Payment Method</label>

        <select
          value={payment}
          onChange={(e) => setPayment(e.target.value)}
        >
          <option>Cash on Delivery</option>
          <option>Online Payment (Demo)</option>
        </select>

        <div className="checkout-summary">
          <p>Subtotal: ${subtotal.toFixed(2)}</p>
          <p>Discount: -${discount.toFixed(2)}</p>
          <p>Tax: ${tax.toFixed(2)}</p>
          <h2>Total: ${total.toFixed(2)}</h2>
        </div>

        {message && <p className="error">{message}</p>}
        {error && <p className="error">{error}</p>}

        <button
          type="submit"
          className="checkout-btn"
          disabled={loading}
        >
          {loading ? "Processing Order..." : "Place Order"}
        </button>

      </form>

    </div>
  );
}

export default Checkout;
