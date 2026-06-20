import { useState, useCallback } from 'react';

const STATUS_BADGE = {
  Pending:       'bg-warning text-dark',
  'In Progress': 'bg-info text-dark',
  Completed:     'bg-success',
};

const TaskCard = ({ task, onDelete, onStatusChange, onEdit }) => {
  const [updating, setUpdating] = useState(false);

  const handleStatus = useCallback(async (e) => {
    setUpdating(true);
    try {
      await onStatusChange(task._id, { status: e.target.value });
    } finally {
      setUpdating(false);
    }
  }, [task._id, onStatusChange]);

  return (
    <div className="card h-100 shadow-sm border-0">
      <div className="card-body d-flex flex-column gap-2">
        <div className="d-flex justify-content-between align-items-start gap-2">
          <h6 className="card-title mb-0 fw-semibold">{task.title}</h6>
          <span className={`badge flex-shrink-0 ${STATUS_BADGE[task.status]}`}>
            {task.status}
          </span>
        </div>

        <p className="card-text text-muted small flex-grow-1 mb-0">{task.description}</p>

        <div className="text-muted" style={{ fontSize: '0.75rem' }}>
          <i className="bi bi-calendar3 me-1"></i>
          {new Date(task.createdAt).toLocaleDateString('en-IN', {
            day: '2-digit', month: 'short', year: 'numeric',
          })}
        </div>

        <div className="d-flex gap-2 align-items-center mt-1">
          <select
            className="form-select form-select-sm"
            value={task.status}
            onChange={handleStatus}
            disabled={updating}
            aria-label="Change task status"
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>

          <button
            className="btn btn-outline-primary btn-sm"
            onClick={() => onEdit(task)}
            title="Edit task"
            aria-label="Edit task"
          >
            <i className="bi bi-pencil"></i>
          </button>

          <button
            className="btn btn-outline-danger btn-sm"
            onClick={() => onDelete(task._id)}
            title="Delete task"
            aria-label="Delete task"
          >
            <i className="bi bi-trash"></i>
          </button>
        </div>

        {updating && (
          <div className="d-flex align-items-center gap-1 text-muted" style={{ fontSize: '0.75rem' }}>
            <span className="spinner-border spinner-border-sm"></span> Updating…
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
