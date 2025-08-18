// src/App.jsx
import React from 'react';
import AppRoutes from './routes/Approutes';
import './App.css';

function App() {
  return (
    <div className="app-root d-flex flex-column min-vh-100">
      {/* Routes render pages including Navbar, Sidebar, Footer */}
      <AppRoutes />
    </div>
  );
}

export default App;
