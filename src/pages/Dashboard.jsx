import { useEffect, useState } from "react";
import StatCard from "../components/StatsCard";
import RecentOrders from "../components/RecentOrders";
import LowStockAlert from "../components/LowStockAlert";
import "../styles/Dashboard.css";

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("http://localhost:3001/products").then(res => res.json()),
      fetch("http://localhost:3001/orders").then(res => res.json())
    ])
      .then(([productsData, ordersData]) => {
        setProducts(productsData);
        setOrders(ordersData);
      })
      .catch(err => {
        console.error("Error loading dashboard data", err);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="dashboard-loading">Loading dashboard...</div>;
  }

  const totalProducts = products.length;
  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => o.status === "Pending").length;
  const revenue = orders.reduce((sum, o) => {
    const subtotal = o.items.reduce(
      (s, i) => s + i.price * i.quantity,
      0
    );
    return sum + subtotal + o.shippingFee;
}, 0);

  const recentOrders = orders.slice(0, 5);
  const lowStockProducts = products.filter(p => p.stock < 10);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <span className="dashboard-subtitle">
          Overview of products & orders
        </span>
      </header>

      {/* STATS */}
      <section className="dashboard-stats">
        <StatCard title="Total Products" value={totalProducts} />
        <StatCard title="Total Orders" value={totalOrders} />
        <StatCard title="Pending Orders" value={pendingOrders} />
        <StatCard title="Revenue" value={`$${revenue.toFixed(2)}`} />
      </section>

      {/* CONTENT */}
      <section className="dashboard-content">
        <div className="dashboard-panel">
          <RecentOrders orders={recentOrders} />
        </div>

        <div className="dashboard-panel">
          <LowStockAlert products={lowStockProducts} />
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
