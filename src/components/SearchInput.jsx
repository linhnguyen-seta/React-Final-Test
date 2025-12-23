const SearchInput = ({ value, onChange, loading }) => {
  return (
    <div>
      <input
        placeholder="Search product name..."
        value={value}
        onChange={e => onChange(e.target.value)}
      />
      {loading && <span> Searching...</span>}
    </div>
  );
};

export default SearchInput;
