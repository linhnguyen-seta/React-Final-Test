import styles from "../styles/input.module.css";

const Input = ({ label, error, ...props }) => (
  <div className={styles.group}>
    <label>{label}</label>
    <input {...props} className={error ? styles.error : ""} />
    {error && <small>{error}</small>}
  </div>
);

export default Input;
