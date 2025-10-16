import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun, Bell, User, LogOut, LayoutDashboard, FileText, Menu, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/Header.css';

const Header = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleAuth = (type) => {
    navigate(`/${type}`);
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    setMobileMenuOpen(false);
    navigate('/');
  };

  const navigateTo = (path) => {
    navigate(path);
    setShowDropdown(false);
    setMobileMenuOpen(false);
  };

  return (
    <motion.header 
      className={`header ${isDarkMode ? 'dark' : 'light'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="header-container">
        {/* Logo Section - Left Side */}
        <motion.div 
          className="logo-section"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="logo" onClick={() => navigate('/')}>
            <span className="logo-icon"></span>
            <span className="logo-text">NEWDWAR</span>
          </div>
        </motion.div>

        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Navigation Section - Center */}
        <nav className={`nav-section ${mobileMenuOpen ? 'active' : ''}`}>
          {isAuthenticated && (
            <>
              <motion.button 
                className="nav-btn"
                onClick={() => navigateTo('/dashboard')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <LayoutDashboard size={20} />
                Dashboard
              </motion.button>
              
              <motion.button 
                className="nav-btn"
                onClick={() => navigateTo('/documentation')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FileText size={20} />
                Documentation
              </motion.button>

              <motion.button 
                className="nav-btn notification-btn"
                onClick={() => navigateTo('/notifications')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Bell size={20} />
                Notifications
                <span className="notification-dot"></span>
              </motion.button>
            </>
          )}
        </nav>

        {/* Actions Section - Right Side */}
        <div className="header-actions">
          {/* Theme Toggle */}
          <motion.button 
            className="theme-toggle"
            onClick={toggleTheme}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
          </motion.button>

          {/* Auth Buttons / User Profile */}
          {!isAuthenticated ? (
            <div className="auth-buttons">
              <motion.button 
                className="signin-btn"
                onClick={() => handleAuth('signin')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Sign In
              </motion.button>
              <motion.button 
                className="signup-btn"
                onClick={() => handleAuth('signup')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Sign Up
              </motion.button>
            </div>
          ) : (
            <div className="user-menu">
              <motion.button 
                className="user-btn"
                onClick={() => setShowDropdown(!showDropdown)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="avatar">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                <span className="user-name">{user?.name || 'User'}</span>
              </motion.button>

              {showDropdown && (
                <motion.div 
                  className="dropdown-menu"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <button onClick={() => navigateTo('/dashboard')}>
                    <LayoutDashboard size={16} />
                    Dashboard
                  </button>
                  <button onClick={() => navigateTo('/documentation')}>
                    <FileText size={16} />
                    Documentation
                  </button>
                  <button onClick={() => navigateTo('/notifications')}>
                    <Bell size={16} />
                    Notifications
                  </button>
                  <hr />
                  <button onClick={handleLogout} className="logout-btn">
                    <LogOut size={16} />
                    Logout
                  </button>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.header>
  );
};

export default Header;