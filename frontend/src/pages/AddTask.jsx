import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createTask } from '../services/taskService';

const INITIAL = { title: '', description: '', status: 'Pending' };

const AddTask = () => {
  const navigate = useNavigate();
  const [form, setForm]         = useState(INITIAL);
  const [errors, setErrors]     = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');

  const validate = () => {
    const e = {};
    if (!form.title.trim())               e.title = 'Title is required.';
    else if (form.title.trim().length < 3) e.title = 'Title must be at least 3 characters.';
    if (!form.description.trim())                  e.description = 'Description is required.';
    else if (form.description.trim().length < 5)   e.description = 'Description must be at least 5 characters.';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setSubmitting(true);
    try {
      await createTask(form);
      navigate('/', { state: { success: 'Task created successfully!' } });
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to create task. Please try again.';
      setApiError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-7 col-lg-6">

          <div className="d-flex align-items-center gap-2 mb-4">
            <Link to="/" className="btn btn-outline-secondary btn-sm">
              <i className="bi bi-arrow-left"></i>
            </Link>
            <h4 className="fw-bold mb-0">Add New Task</h4>
          </div>

          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">

              {apiError && (
                <div className="alert alert-danger d-flex align-items-center gap-2 py-2">
                  <i className="bi bi-exclamation-triangle-fill"></i> {apiError}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                {/* Title */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Title <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                    placeholder="Enter task title"
                    value={form.title}
                    onChange={handleChange}
                    maxLength={100}
                  />
                  {errors.title && <div className="invalid-feedback">{errors.title}</div>}
                </div>

                {/* Description */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Description <span className="text-danger">*</span>
                  </label>
                  <textarea
                    name="description"
                    className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                    placeholder="Enter task description"
                    rows={4}
                    value={form.description}
                    onChange={handleChange}
                    maxLength={500}
                  />
                  <div className="d-flex justify-content-between">
                    {errors.description
                      ? <div className="invalid-feedback d-block">{errors.description}</div>
                      : <span />}
                    <small className="text-muted ms-auto">{form.description.length}/500</small>
                  </div>
                </div>

                {/* Status */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">Status</label>
                  <select
                    name="status"
                    className="form-select"
                    value={form.status}
                    onChange={handleChange}
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                </div>

                {/* Actions */}
                <div className="d-flex gap-2">
                  <button
                    type="submit"
                    className="btn btn-primary flex-grow-1"
                    disabled={submitting}
                  >
                    {submitting
                      ? <><span className="spinner-border spinner-border-sm me-2"></span>Creating...</>
                      : <><i className="bi bi-plus-lg me-1"></i>Create Task</>}
                  </button>
                  <Link to="/" className="btn btn-outline-secondary">
                    Cancel
                  </Link>
                </div>
              </form>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddTask;
