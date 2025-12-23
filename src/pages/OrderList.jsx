import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../styles/OrderList.css";

const OrderList = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:3001/orders")
      .then(res => setOrders(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="order-loading">Loading...</p>;

  return (
    <div className="order-page">
      <div className="order-header">
        <h2>Orders</h2>
      </div>

      <p className="order-total">Total: {orders.length}</p>

      {orders.length === 0 ? (
        <p>No orders</p>
      ) : (
        <table className="order-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {orders.map(o => {
              const subtotal = o.items.reduce(
                (sum, i) => sum + i.price * i.quantity,
                0
              );

              return (
                <tr key={o.id}>
                  <td>
                    <Link to={`/orders/${o.id}`}>{o.id}</Link>
                  </td>

                  <td>{o.customerName}</td>

                  <td>{new Date(o.date).toLocaleString()}</td>

                  <td>${subtotal + o.shippingFee}</td>

                  <td className={`status ${o.status.toLowerCase()}`}>
                    {o.status}
                  </td>

                  <td className="actions">
                    <Link to={`/orders/${o.id}`}>
                      <button>View</button>
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default OrderList;
