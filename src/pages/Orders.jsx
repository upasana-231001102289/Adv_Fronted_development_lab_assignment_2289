
import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function Orders() {
  const orders = useSelector(
    (state) => state.orders.items
  );

  const navigate = useNavigate();

  return (
    <div className="container">

      <h1 className="section-title">
        My Orders
      </h1>

      {orders.length === 0 ? (
        <div className="empty-cart">
          <h2>No orders yet!</h2>

          <button
            className="add-btn"
            onClick={() => navigate("/")}
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="orders-list">

          {[...orders].reverse().map((order) => (
            <div className="order-card" key={order.id}>

              <div className="order-header">
                <div>
                  <h3>Order #{order.id}</h3>
                  <p>{order.date}</p>
                </div>

                <span className="confirmed">
                  {order.status}
                </span>
              </div>

              <p>Customer: {order.customer}</p>
              <p>Address: {order.address}</p>
              <p>Payment: {order.payment}</p>

              <h3>Products</h3>

              {order.items.map((item) => (
                <div className="order-product" key={item.id}>
                  <span>
                    {item.title} × {item.quantity}
                  </span>

                  <span>
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}

              <h3 className="order-total">
                Total: ${order.total.toFixed(2)}
              </h3>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Orders;
