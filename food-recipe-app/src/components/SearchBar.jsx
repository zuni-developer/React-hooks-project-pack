export default function SearchBar({ value, onChange, onSubmit, placeholder }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || "Search..."}
        className="search-input"
      />
      <button type="submit" className="btn-primary">
        Search
      </button>
    </form>
  );
}