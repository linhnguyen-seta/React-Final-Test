const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  return (
    <div style={{ marginTop: 16 }}>
      <button disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}>
        Prev
      </button>

      {Array.from({ length: totalPages }, (_, i) => (
        <button key={i}
          onClick={() => onPageChange(i + 1)}
          disabled={currentPage === i + 1}>
          {i + 1}
        </button>
      ))}

      <button disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}>
        Next
      </button>
    </div>
  );
};

export default Pagination;
