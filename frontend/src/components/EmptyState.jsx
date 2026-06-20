import { Link } from 'react-router-dom';

const EmptyState = ({ filter, search }) => {
  const isSearch = search && search.trim().length > 0;

  return (
    <div className="text-center py-5 text-muted">
      <i className="bi bi-clipboard-x fs-1 d-block mb-3 opacity-50"></i>
      <h5 className="fw-semibold">No tasks found</h5>
      {isSearch ? (
        <p className="mb-0">No tasks match "<strong>{search}</strong>".</p>
      ) : filter === 'All' ? (
        <>
          <p className="mb-3">You have no tasks yet. Start by adding one.</p>
          <Link to="/add" className="btn btn-primary btn-sm">
            <i className="bi bi-plus-lg me-1"></i>Add Task
          </Link>
        </>
      ) : (
        <p className="mb-0">No tasks with status "<strong>{filter}</strong>".</p>
      )}
    </div>
  );
};

export default EmptyState;
