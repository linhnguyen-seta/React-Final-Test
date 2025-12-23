import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "../styles/ProductDetail.css";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:3001/products/${id}`);
        setProduct(res.data);
      } catch {
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    await axios.delete(`http://localhost:3001/products/${id}`);
    navigate("/products");
  };

  if (loading) return <p className="product-detail-loading">Loading...</p>;

  if (!product)
    return (
      <div className="product-detail-page">
        <h2>Product not found</h2>
        <button className="btn-secondary" onClick={() => navigate("/products")}>
          Back to Products
        </button>
      </div>
    );

  return (
    <div className="product-detail-page">
      <div className="breadcrumb">
        <Link to="/dashboard">Home</Link>
        <span>/</span>
        <Link to="/products">Products</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <div className="product-detail-card">
        <div className="product-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-info">
          <h1>{product.name}</h1>
          <p className="product-description">{product.description}</p>

          <div className="product-price">${product.price}</div>

          <div className="product-meta">
            <span>
              Stock:
              <strong
                className={
                  product.stock < 10 ? "stock-low" : "stock-ok"
                }
              >
                {product.stock}
              </strong>
            </span>

            <span>Status: {product.status}</span>
          </div>

          <div className="product-actions">
            <button
              className="btn-secondary"
              onClick={() => navigate("/products")}
            >
              Back
            </button>

            <Link to={`/products/${id}/edit`}>
              <button className="btn-primary">Edit</button>
            </Link>

            <button className="btn-danger" onClick={handleDelete}>
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
