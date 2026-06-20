const Navbar = ({ darkMode, onToggleDark }) => {
  return (
    <nav className="navbar navbar-dark bg-primary px-4 py-2">
      <span className="navbar-brand fw-bold fs-5 mb-0">
        <i className="bi bi-check2-square me-2"></i>
        O2H Task Manager
      </span>
      <button
        className="btn btn-outline-light btn-sm"
        onClick={onToggleDark}
        title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        aria-label="Toggle dark mode"
      >
        <i className={`bi ${darkMode ? 'bi-sun-fill' : 'bi-moon-fill'}`}></i>
      </button>
    </nav>
  );
};

export default Navbar;
