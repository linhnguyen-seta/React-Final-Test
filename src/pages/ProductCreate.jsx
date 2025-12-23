import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/ProductCreate.css";

const ProductCreate = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    image: "",
    status: "Active"
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (form.description.length < 10)
      newErrors.description = "Min 10 characters";
    if (!form.price || form.price <= 0)
      newErrors.price = "Price must be > 0";
    if (form.stock < 0)
      newErrors.stock = "Stock must be >= 0";
    if (!form.image.startsWith("http"))
      newErrors.image = "Invalid image URL";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:3001/products", {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        createdAt: new Date().toISOString()
      });

      navigate(`/products/${res.data.id}`);
    } catch {
      alert("Create failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="product-create-page">
      <h1 className="product-create-title">Create Product</h1>

      <form className="product-create-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name *</label>
          <input name="name" onChange={handleChange} />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label>Description *</label>
          <textarea name="description" rows={4} onChange={handleChange} />
          {errors.description && (
            <p className="error">{errors.description}</p>
          )}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Price *</label>
            <input type="number" name="price" onChange={handleChange} />
            {errors.price && <p className="error">{errors.price}</p>}
          </div>

          <div className="form-group">
            <label>Stock *</label>
            <input type="number" name="stock" onChange={handleChange} />
            {errors.stock && <p className="error">{errors.stock}</p>}
          </div>
        </div>

        <div className="form-group">
          <label>Image URL *</label>
          <input name="image" onChange={handleChange} />
          {errors.image && <p className="error">{errors.image}</p>}
        </div>

        {form.image && (
          <div className="image-preview">
            <img src={form.image} alt="preview" />
          </div>
        )}

        <div className="form-group">
          <label>Status</label>
          <select name="status" onChange={handleChange}>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>

        <div className="form-actions">
          <button className="btn-primary" disabled={loading}>
            {loading ? "Saving..." : "Create"}
          </button>

          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate("/products")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductCreate;
