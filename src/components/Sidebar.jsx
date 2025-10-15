import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>MusicStream</h2>
      </div>
      
      <nav className="sidebar-nav">
        <Link 
          to="/" 
          className={location.pathname === '/' ? 'nav-item active' : 'nav-item'}
        >
          🏠 Home
        </Link>
        <Link 
          to="/search" 
          className={location.pathname === '/search' ? 'nav-item active' : 'nav-item'}
        >
          🔍 Search
        </Link>
        <div className="nav-item">📚 Your Library</div>
        <div className="nav-item">❤️ Liked Songs</div>
      </nav>
    </div>
  );
};

export default Sidebar;