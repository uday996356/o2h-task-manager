const SearchBar = ({ value, onChange }) => {
  return (
    <div className="input-group">
      <span className="input-group-text bg-transparent border-end-0">
        <i className="bi bi-search text-muted"></i>
      </span>
      <input
        type="search"
        className="form-control border-start-0 ps-0"
        placeholder="Search tasks by title or description…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search tasks"
      />
      {value && (
        <button
          className="btn btn-outline-secondary"
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          <i className="bi bi-x-lg"></i>
        </button>
      )}
    </div>
  );
};

export default SearchBar;
