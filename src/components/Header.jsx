import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header style={headerStyle}>
      <span style={logo}>Admin Panel</span>

      <nav style={navStyle}>
        <NavLink to="/dashboard" style={linkStyle}>
          Dashboard
        </NavLink>
        <NavLink to="/products" style={linkStyle}>
          Products
        </NavLink>
        <NavLink to="/orders" style={linkStyle}>
          Orders
        </NavLink>
      </nav>
    </header>
  );
};

const headerStyle = {
  position: "relative",
  background: "#111827",
  height: 56,
  display: "flex",
  alignItems: "center",
  padding: "0 24px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
};

const logo = {
  color: "#fff",
  fontSize: 16,
  fontWeight: 700,
};

const navStyle = {
  position: "absolute",
  left: "50%",
  transform: "translateX(-50%)",
  display: "flex",
  alignItems: "center",
  gap: 8,
};

const linkStyle = ({ isActive }) => ({
  color: isActive ? "#4f46e5" : "#e5e7eb",
  textDecoration: "none",
  fontSize: 14,
  fontWeight: 600,
  padding: "8px 14px",
  borderRadius: 8,
  background: isActive ? "rgba(79,70,229,0.18)" : "transparent",
  display: "flex",
  alignItems: "center",
  height: 36,
  transition: "all 0.2s ease",
});

export default Header;
