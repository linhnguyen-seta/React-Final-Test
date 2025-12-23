const StatCard = ({ title, value }) => {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: 16,
        width: 200,
        borderRadius: 6,
        background: "#fafafa"
      }}
    >
      <h4>{title}</h4>
      <p style={{ fontSize: 24, fontWeight: "bold" }}>{value}</p>
    </div>
  );
};

export default StatCard;
