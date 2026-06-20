import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import AddTask from './pages/AddTask';

const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDark = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.setAttribute('data-bs-theme', next ? 'dark' : 'light');
  };

  return (
    <BrowserRouter>
      <ToastProvider>
        <Navbar darkMode={darkMode} onToggleDark={toggleDark} />
        <Routes>
          <Route path="/"    element={<Dashboard />} />
          <Route path="/add" element={<AddTask />} />
        </Routes>
      </ToastProvider>
    </BrowserRouter>
  );
};

export default App;
