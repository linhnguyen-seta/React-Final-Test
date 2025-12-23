import styles from "../styles/button.module.css";

const Button = ({ children, loading, ...props }) => (
  <button {...props} className={styles.btn} disabled={loading}>
    {loading ? "Loading..." : children}
  </button>
);

export default Button;
