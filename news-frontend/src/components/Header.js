import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import LoginModal from './LoginModal';  // This should work if LoginModal.js is in same folder

const Header = ({ user, onLogout, onLogin }) => {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <Link to="/">NewsPortal</Link>
        </div>
        
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/category/politics">Politics</Link>
          <Link to="/category/technology">Technology</Link>
          <Link to="/category/sports">Sports</Link>
          
          {user ? (
            <div className="user-menu">
              <span>Welcome, {user.username}</span>
              <Link to="/profile">Profile</Link>
              <button onClick={onLogout}>Logout</button>
            </div>
          ) : (
            <button 
              className="login-btn"
              onClick={() => setShowLogin(true)}
            >
              Login
            </button>
          )}
        </nav>
      </div>

      {showLogin && (
        <LoginModal 
          onClose={() => setShowLogin(false)}
          onLogin={onLogin}
        />
      )}
    </header>
  );
};

export default Header;