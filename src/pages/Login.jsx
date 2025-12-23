import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Input from "../components/Input";
import Button from "../components/Button";
import { useAuth } from "../hooks/useAuth";
import "../styles/Login.css";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  const validate = (name, value) => {
    if (name === "email") {
      if (!value) return "Email required";
      if (!/\S+@\S+\.\S+/.test(value)) return "Invalid email";
    }
    if (name === "password") {
      if (!value) return "Password required";
      if (value.length < 6) return "Min 6 characters";
    }
    return "";
  };

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    const val = type === "checkbox" ? checked : value;

    setForm({ ...form, [name]: val });
    setErrors({ ...errors, [name]: validate(name, val) });
  };

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAuthError("");

    try {
      await login(form.email, form.password, form.remember);
      navigate(params.get("redirect") || "/dashboard");
    } catch (err) {
      setAuthError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={submit}>
        <h2 className="login-title">Welcome Back 👋</h2>
        <p className="login-subtitle">Please sign in to continue</p>

        {authError && <div className="auth-error">{authError}</div>}

        <Input
          label="Email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />

        <Input
          label="Password"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />

        <div className="login-options">
          <label className="remember">
            <input
              type="checkbox"
              name="remember"
              checked={form.remember}
              onChange={handleChange}
            />
            Remember me
          </label>

          <span className="forgot">Forgot password?</span>
        </div>

        <Button type="submit" loading={loading} fullWidth>
          Login
        </Button>
      </form>
    </div>
  );
};

export default Login;
