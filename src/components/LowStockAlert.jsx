import "../styles/LowStockAlert.css";

const LowStockAlert = ({ products }) => {
  return (
    <div className="low-stock">
      <h3 className="low-stock-title">Low Stock Alert</h3>

      {products.length === 0 ? (
        <p className="low-stock-empty">
          All products have enough stock
        </p>
      ) : (
        <ul className="low-stock-list">
          {products.map(p => (
            <li
              key={p.id}
              className={`low-stock-item ${
                p.stock < 5 ? "critical" : "warning"
              }`}
            >
              <span className="product-name">{p.name}</span>
              <span className="product-stock">Stock: {p.stock}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LowStockAlert;
