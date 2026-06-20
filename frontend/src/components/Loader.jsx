const Loader = () => (
  <div className="d-flex justify-content-center align-items-center py-5" role="status" aria-label="Loading tasks">
    <div className="spinner-border text-primary" aria-hidden="true">
      <span className="visually-hidden">Loading…</span>
    </div>
  </div>
);

export default Loader;
