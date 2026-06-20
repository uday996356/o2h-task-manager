import { useState, useEffect, useCallback, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import useTasks from '../hooks/useTasks';
import { useToastContext } from '../context/ToastContext';
import TaskCard from '../components/TaskCard';
import FilterBar from '../components/FilterBar';
import SearchBar from '../components/SearchBar';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import ConfirmModal from '../components/ConfirmModal';
import EditTaskModal from '../components/EditTaskModal';

const Dashboard = () => {
  const location = useLocation();
  const addToast = useToastContext();
  const { tasks, loading, error, counts, fetchTasks, editTask, removeTask } = useTasks();

  const [filter, setFilter]           = useState('All');
  const [search, setSearch]           = useState('');
  const [deleteId, setDeleteId]       = useState(null);
  const [deleting, setDeleting]       = useState(false);
  const [editTarget, setEditTarget]   = useState(null);
  const [saving, setSaving]           = useState(false);

  // Show success toast when navigated back from AddTask
  const locationState = location.state;
  useEffect(() => {
    if (locationState?.success) {
      addToast(locationState.success, 'success');
      window.history.replaceState({}, '');
    }
  }, [locationState, addToast]);

  const handleStatusChange = useCallback(async (id, data) => {
    try {
      await editTask(id, data);
      addToast('Status updated.', 'success');
    } catch {
      addToast('Failed to update status.', 'danger');
    }
  }, [editTask, addToast]);

  const handleDeleteConfirm = useCallback(async () => {
    setDeleting(true);
    try {
      await removeTask(deleteId);
      addToast('Task deleted successfully.', 'success');
    } catch {
      addToast('Failed to delete task.', 'danger');
    } finally {
      setDeleting(false);
      setDeleteId(null);
    }
  }, [deleteId, removeTask, addToast]);

  const handleEditSave = useCallback(async (id, formData) => {
    setSaving(true);
    try {
      await editTask(id, formData);
      addToast('Task updated successfully.', 'success');
      setEditTarget(null);
    } catch {
      addToast('Failed to update task.', 'danger');
    } finally {
      setSaving(false);
    }
  }, [editTask, addToast]);

  const filtered = useMemo(() => {
    let result = filter === 'All' ? tasks : tasks.filter((t) => t.status === filter);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q)
      );
    }
    return result;
  }, [tasks, filter, search]);

  return (
    <div className="container py-4">

      {/* Header */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div>
          <h4 className="fw-bold mb-0">Dashboard</h4>
          <span className="text-muted small">
            {tasks.length} total task{tasks.length !== 1 ? 's' : ''}
          </span>
        </div>
        <Link to="/add" className="btn btn-primary">
          <i className="bi bi-plus-lg me-1"></i>Add Task
        </Link>
      </div>

      {/* Stats */}
      <div className="row g-3 mb-4">
        {[
          { label: 'Total',        value: counts.All,            color: 'primary' },
          { label: 'Pending',      value: counts.Pending,        color: 'warning' },
          { label: 'In Progress',  value: counts['In Progress'], color: 'info'    },
          { label: 'Completed',    value: counts.Completed,      color: 'success' },
        ].map(({ label, value, color }) => (
          <div key={label} className="col-6 col-md-3">
            <div className={`card border-0 bg-${color} bg-opacity-10 text-center py-3`}>
              <h3 className={`fw-bold text-${color} mb-0`}>{value}</h3>
              <small className="text-muted">{label}</small>
            </div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="mb-3">
        <SearchBar value={search} onChange={setSearch} />
      </div>

      {/* Filter */}
      <div className="mb-4">
        <FilterBar active={filter} onChange={setFilter} counts={counts} />
      </div>

      {/* Error */}
      {error && (
        <div className="alert alert-danger d-flex align-items-center gap-2" role="alert">
          <i className="bi bi-exclamation-triangle-fill"></i>
          <span className="flex-grow-1">{error}</span>
          <button className="btn btn-sm btn-outline-danger" onClick={fetchTasks}>
            Retry
          </button>
        </div>
      )}

      {/* Content */}
      {loading ? (
        <Loader />
      ) : filtered.length === 0 ? (
        <EmptyState filter={filter} search={search} />
      ) : (
        <div className="row g-3">
          {filtered.map((task) => (
            <div key={task._id} className="col-12 col-sm-6 col-lg-4">
              <TaskCard
                task={task}
                onDelete={setDeleteId}
                onStatusChange={handleStatusChange}
                onEdit={setEditTarget}
              />
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirm Modal */}
      <ConfirmModal
        show={!!deleteId}
        title="Delete Task"
        message="Are you sure you want to delete this task? This action cannot be undone."
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
        loading={deleting}
      />

      {/* Edit Task Modal */}
      <EditTaskModal
        show={!!editTarget}
        task={editTarget}
        onSave={handleEditSave}
        onClose={() => setEditTarget(null)}
        saving={saving}
      />
    </div>
  );
};

export default Dashboard;
