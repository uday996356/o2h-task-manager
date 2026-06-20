const ICONS = {
  success: 'bi-check-circle-fill text-success',
  danger:  'bi-exclamation-triangle-fill text-danger',
  warning: 'bi-exclamation-circle-fill text-warning',
  info:    'bi-info-circle-fill text-info',
};

const ToastContainer = ({ toasts, onClose }) => {
  if (!toasts.length) return null;

  return (
    <div
      className="position-fixed bottom-0 end-0 p-3"
      style={{ zIndex: 1100 }}
      aria-live="polite"
    >
      {toasts.map(({ id, message, type }) => (
        <div
          key={id}
          className="toast show align-items-center border-0 shadow mb-2"
          role="alert"
        >
          <div className="d-flex">
            <div className="toast-body d-flex align-items-center gap-2">
              <i className={`bi ${ICONS[type] || ICONS.info}`}></i>
              {message}
            </div>
            <button
              type="button"
              className="btn-close me-2 m-auto"
              onClick={() => onClose(id)}
              aria-label="Close"
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;
