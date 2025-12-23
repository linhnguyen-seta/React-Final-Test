import "../styles/RecentOrders.css";

const RecentOrders = ({ orders }) => {
  const calcTotal = (order) => {
    const subtotal = order.items.reduce(
      (sum, i) => sum + i.price * i.quantity,
      0
    );
    return subtotal + order.shippingFee;
  };

  return (
    <div className="recent-orders">
      <h3 className="recent-orders-title">Recent Orders</h3>

      {orders.length === 0 ? (
        <p>No orders</p>
      ) : (
        <table className="recent-orders-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer</th>
              <th className="right">Total</th>
              <th className="center">Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.map(order => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.customerName}</td>
                <td className="right">
                  ${calcTotal(order)}
                </td>
                <td className="center">
                  <span className={`status ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default RecentOrders;
