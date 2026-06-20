const FILTERS = ['All', 'Pending', 'In Progress', 'Completed'];

const FilterBar = ({ active, onChange, counts }) => {
  return (
    <div className="d-flex flex-wrap gap-2" role="group" aria-label="Filter tasks by status">
      {FILTERS.map((f) => (
        <button
          key={f}
          className={`btn btn-sm ${active === f ? 'btn-primary' : 'btn-outline-primary'}`}
          onClick={() => onChange(f)}
          aria-pressed={active === f}
        >
          {f}
          <span className={`badge ms-2 ${active === f ? 'bg-white text-primary' : 'bg-primary text-white'}`}>
            {counts[f] ?? 0}
          </span>
        </button>
      ))}
    </div>
  );
};

export default FilterBar;
