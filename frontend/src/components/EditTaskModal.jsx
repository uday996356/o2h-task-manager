import { useState, useEffect } from 'react';

const ALLOWED_STATUSES = ['Pending', 'In Progress', 'Completed'];

const validate = (form) => {
  const e = {};
  if (!form.title.trim())                e.title = 'Title is required.';
  else if (form.title.trim().length < 3) e.title = 'Title must be at least 3 characters.';
  if (!form.description.trim())                  e.description = 'Description is required.';
  else if (form.description.trim().length < 5)   e.description = 'Description must be at least 5 characters.';
  if (!ALLOWED_STATUSES.includes(form.status))   e.status = 'Invalid status value.';
  return e;
};

const EditTaskModal = ({ show, task, onSave, onClose, saving }) => {
  const [form, setForm]     = useState({ title: '', description: '', status: 'Pending' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (task) {
      setForm({ title: task.title, description: task.description, status: task.status });
      setErrors({});
    }
  }, [task]);

  if (!show || !task) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    const updated = { ...form, [name]: value };
    const errs = validate(updated);
    setErrors((prev) => ({ ...prev, [name]: errs[name] || '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).filter((k) => errs[k]).length) { setErrors(errs); return; }
    onSave(task._id, form);
  };

  return (
    <>
      <div className="modal fade show d-block" tabIndex="-1" role="dialog">
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content border-0 shadow">
            <div className="modal-header border-0">
              <h5 className="modal-title fw-bold">Edit Task</h5>
              <button
                type="button"
                className="btn-close"
                onClick={onClose}
                disabled={saving}
                aria-label="Close"
              />
            </div>
            <form onSubmit={handleSubmit} noValidate>
              <div className="modal-body">
                {/* Title */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Title <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    className={`form-control ${errors.title ? 'is-invalid' : ''}`}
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
                    rows={3}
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
                <div className="mb-1">
                  <label className="form-label fw-semibold">Status</label>
                  <select
                    name="status"
                    className={`form-select ${errors.status ? 'is-invalid' : ''}`}
                    value={form.status}
                    onChange={handleChange}
                  >
                    {ALLOWED_STATUSES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                  {errors.status && <div className="invalid-feedback">{errors.status}</div>}
                </div>
              </div>

              <div className="modal-footer border-0">
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm"
                  onClick={onClose}
                  disabled={saving}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>
                  {saving
                    ? <><span className="spinner-border spinner-border-sm me-1"></span>Saving...</>
                    : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show"></div>
    </>
  );
};

export default EditTaskModal;
