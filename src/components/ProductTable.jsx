const ProductTable = ({ products, onDelete }) => {
  if (products.length === 0) {
    return <p>No products found</p>;
  }

  return (
    <table border="1" width="100%">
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
            <td><img src={p.image} width="50" /></td>
            <td>{p.name}</td>
            <td>${p.price.toFixed(2)}</td>
            <td style={{
              color:
                p.stock < 10 ? "red" :
                p.stock <= 50 ? "orange" : "green"
            }}>
              {p.stock}
            </td>
            <td>{p.status}</td>
            <td>
              <button>Edit</button>
              <button onClick={() => onDelete(p)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ProductTable;
