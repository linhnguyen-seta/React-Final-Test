import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../styles/Product.css";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:3001/products");
      setProducts(res.data);
    } catch (err) {
      alert("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete ${name}?`)) return;

    await axios.delete(`http://localhost:3001/products/${id}`);
    fetchProducts();
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="product-page">
      <div className="product-header">
        <h2>Products</h2>

        <Link to="/products/new">
          <button className="btn-primary">New Product</button>
        </Link>
      </div>

      <p className="product-total">Total: {products.length}</p>

      {products.length === 0 ? (
        <p>No products. Add first product.</p>
      ) : (
        <table className="product-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td>
                  <img src={p.image} alt={p.name} />
                </td>

                <td>
                  <Link to={`/products/${p.id}`}>{p.name}</Link>
                </td>

                <td>${p.price}</td>

                <td className={p.stock < 10 ? "stock-low" : "stock-ok"}>
                  {p.stock}
                </td>

                <td>{p.status}</td>

                <td className="actions">
                  <Link to={`/products/${p.id}`}>
                    <button>View</button>
                  </Link>

                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(p.id, p.name)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Products;
