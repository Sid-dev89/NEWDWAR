import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Check, Trash2, Filter, Calendar, Award, Users, BookOpen } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import '../styles/Notifications.css';

const Notifications = () => {
  const { isDarkMode } = useTheme();
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'exam',
      title: 'GATE 2024 Schedule Released',
      message: 'The official schedule for GATE 2024 has been released. Check the dates now.',
      time: '2 hours ago',
      read: false,
      icon: <Calendar size={20} />
    },
    {
      id: 2,
      type: 'achievement',
      title: 'Practice Test Completed',
      message: 'You have successfully completed the Mathematics practice test with 85% score.',
      time: '5 hours ago',
      read: false,
      icon: <Award size={20} />
    },
    {
      id: 3,
      type: 'social',
      title: 'New Study Group',
      message: 'You have been added to "GATE Aspirants 2024" study group.',
      time: '1 day ago',
      read: true,
      icon: <Users size={20} />
    },
    {
      id: 4,
      type: 'update',
      title: 'New Study Material Added',
      message: 'New Physics study materials have been added to your dashboard.',
      time: '2 days ago',
      read: true,
      icon: <BookOpen size={20} />
    },
    {
      id: 5,
      type: 'reminder',
      title: 'Weekly Test Reminder',
      message: 'Your weekly mock test is scheduled for tomorrow at 10:00 AM.',
      time: '3 days ago',
      read: true,
      icon: <Bell size={20} />
    }
  ]);

  const [filter, setFilter] = useState('all');

  const markAsRead = (id) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const filteredNotifications = filter === 'all' 
    ? notifications 
    : notifications.filter(notif => notif.type === filter);

  const unreadCount = notifications.filter(notif => !notif.read).length;

  return (
    <div className={`notifications ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="notifications-container">
        <motion.header 
          className="notifications-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="header-content">
            <div className="header-title">
              <Bell size={32} />
              <div>
                <h1>Notifications</h1>
                <p>Stay updated with your exam preparation</p>
              </div>
            </div>
            <div className="header-stats">
              <span className="unread-badge">{unreadCount} unread</span>
            </div>
          </div>

          <div className="header-actions">
            <motion.button 
              className="action-btn"
              onClick={markAllAsRead}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={unreadCount === 0}
            >
              <Check size={18} />
              Mark all as read
            </motion.button>
            <motion.button 
              className="action-btn clear-btn"
              onClick={clearAll}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Trash2 size={18} />
              Clear all
            </motion.button>
          </div>
        </motion.header>

        {/* Filter Section */}
        <motion.section 
          className="filter-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <div className="filter-header">
            <Filter size={20} />
            <span>Filter by:</span>
          </div>
          <div className="filter-options">
            {['all', 'exam', 'achievement', 'social', 'update', 'reminder'].map(type => (
              <button
                key={type}
                className={`filter-btn ${filter === type ? 'active' : ''}`}
                onClick={() => setFilter(type)}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </motion.section>

        {/* Notifications List */}
        <motion.section 
          className="notifications-list"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification, index) => (
              <motion.div
                key={notification.id}
                className={`notification-card ${notification.read ? 'read' : 'unread'}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="notification-icon">
                  {notification.icon}
                </div>

                <div className="notification-content">
                  <div className="notification-header">
                    <h3>{notification.title}</h3>
                    <span className="notification-time">{notification.time}</span>
                  </div>
                  <p>{notification.message}</p>
                </div>

                <div className="notification-actions">
                  {!notification.read && (
                    <motion.button 
                      className="action-btn read-btn"
                      onClick={() => markAsRead(notification.id)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Check size={16} />
                    </motion.button>
                  )}
                  <motion.button 
                    className="action-btn delete-btn"
                    onClick={() => deleteNotification(notification.id)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Trash2 size={16} />
                  </motion.button>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div 
              className="no-notifications"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <Bell size={48} />
              <h3>No notifications</h3>
              <p>You're all caught up! New notifications will appear here.</p>
            </motion.div>
          )}
        </motion.section>
      </div>
    </div>
  );
};

export default Notifications;