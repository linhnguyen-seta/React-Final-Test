import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "../styles/OrderDetail.css";

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`http://localhost:3001/orders/${id}`)
      .then(res => setOrder(res.data))
      .catch(() => setOrder(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="order-detail-loading">Loading...</p>;

  if (!order)
    return (
      <div className="order-detail-page">
        <h2>Order not found</h2>
        <button className="btn-secondary" onClick={() => navigate("/orders")}>
          Back to Orders
        </button>
      </div>
    );

  const subtotal = order.items.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  );

  return (
    <div className="order-detail-page">
      <div className="breadcrumb">
        <Link to="/dashboard">Home</Link>
        <span>/</span>
        <Link to="/orders">Orders</Link>
        <span>/</span>
        <span>#{order.id}</span>
      </div>

      <h1 className="order-detail-title">Order #{order.id}</h1>

      <div className="order-meta">
        <span className={`status ${order.status.toLowerCase()}`}>
          {order.status}
        </span>
        <span>{new Date(order.date).toLocaleString()}</span>
      </div>

      <div className="order-card">
        <div className="order-section">
          <h3>Customer</h3>
          <p><b>Name:</b> {order.customerName}</p>
          <p><b>Email:</b> {order.email}</p>
        </div>

        <div className="order-section">
          <h3>Items</h3>

          <table className="order-item-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Image</th>
                <th className="center">Qty</th>
                <th className="right">Price</th>
                <th className="right">Subtotal</th>
              </tr>
            </thead>

            <tbody>
              {order.items.map((i, idx) => (
                <tr key={idx}>
                  <td>{i.productName}</td>

                  <td>
                    <img src={i.image} alt={i.productName} />
                  </td>

                  <td className="center">{i.quantity}</td>
                  <td className="right">${i.price}</td>
                  <td className="right">${i.price * i.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="order-summary">
          <div>
            <span>Subtotal</span>
            <span>${subtotal}</span>
          </div>
          <div>
            <span>Shipping</span>
            <span>${order.shippingFee}</span>
          </div>
          <div className="total">
            <span>Total</span>
            <span>${subtotal + order.shippingFee}</span>
          </div>
        </div>

        <div className="order-actions">
          <button className="btn-secondary" onClick={() => navigate("/orders")}>
            Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
