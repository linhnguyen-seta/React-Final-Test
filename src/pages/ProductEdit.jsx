import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const ProductEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);

  // Load product
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3001/products/${id}`
        );
        setForm(res.data);
      } catch {
        setForm(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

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

    try {
      await axios.put(
        `http://localhost:3001/products/${id}`,
        {
          ...form,
          price: Number(form.price),
          stock: Number(form.stock)
        }
      );
      navigate(`/products/${id}`);
    } catch {
      alert("Update failed");
    }
  };

  if (loading) return <p>Loading...</p>;

  if (!form)
    return (
      <div style={{ padding: 20 }}>
        <h2>Product not found</h2>
        <button onClick={() => navigate("/products")}>
          Back to Products
        </button>
      </div>
    );

  return (
    <div style={{ padding: 20, maxWidth: 600 }}>
      <h2>Edit Product</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name *</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
          />
          <p style={{ color: "red" }}>{errors.name}</p>
        </div>

        <div>
          <label>Description *</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
          />
          <p style={{ color: "red" }}>{errors.description}</p>
        </div>

        <div>
          <label>Price *</label>
          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
          />
          <p style={{ color: "red" }}>{errors.price}</p>
        </div>

        <div>
          <label>Stock *</label>
          <input
            type="number"
            name="stock"
            value={form.stock}
            onChange={handleChange}
          />
          <p style={{ color: "red" }}>{errors.stock}</p>
        </div>

        <div>
          <label>Image URL *</label>
          <input
            name="image"
            value={form.image}
            onChange={handleChange}
          />
          <p style={{ color: "red" }}>{errors.image}</p>
        </div>

        <img src={form.image} width={120} alt="preview" />

        <div>
          <label>Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>

        <br />

        <button>Update</button>

        <button
          type="button"
          onClick={() => navigate(`/products/${id}`)}
          style={{ marginLeft: 10 }}
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default ProductEdit;
