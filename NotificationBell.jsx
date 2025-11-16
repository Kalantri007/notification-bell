import React, { useState, useEffect } from 'react';
import './NotificationBell.css';

const NotificationBell = () => {
  // State management
  const [notifications, setNotifications] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch notifications on mount
  useEffect(() => {
    fetchNotifications();
  }, []);

  // Fetch notifications from API
  const fetchNotifications = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/notifications');
      
      if (!response.ok) {
        throw new Error('Failed to fetch notifications');
      }
      
      const data = await response.json();
      setNotifications(data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching notifications:', err);
    } finally {
      setLoading(false);
    }
  };

  // Toggle dropdown open/closed
  const onBellClick = () => {
    setIsOpen(!isOpen);
  };

  // Mark all notifications as read
  const onMarkAllRead = async () => {
    try {
      const response = await fetch('/api/notifications/mark-all-read', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to mark notifications as read');
      }

      const data = await response.json();
      
      if (data.success) {
        // Update all notifications to read: true
        setNotifications(prevNotifications =>
          prevNotifications.map(notification => ({
            ...notification,
            read: true,
          }))
        );
      }
    } catch (err) {
      console.error('Error marking notifications as read:', err);
      setError(err.message);
    }
  };

  // Calculate unread count
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="notification-bell-container">
      {/* Bell Icon */}
      <button 
        className="bell-button" 
        onClick={onBellClick}
        aria-label="Notifications"
      >
        <span className="bell-icon">🔔</span>
        
        {/* Badge showing unread count */}
        {unreadCount > 0 && (
          <span className="notification-badge">{unreadCount}</span>
        )}
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="notification-dropdown">
          <div className="dropdown-header">
            <h3>Notifications</h3>
            {unreadCount > 0 && (
              <button 
                className="mark-all-read-btn"
                onClick={onMarkAllRead}
              >
                Mark all as read
              </button>
            )}
          </div>

          <div className="notification-list">
            {loading ? (
              <div className="notification-item">Loading...</div>
            ) : error ? (
              <div className="notification-item error">
                Error: {error}
              </div>
            ) : notifications.length === 0 ? (
              <div className="notification-item empty">
                No notifications
              </div>
            ) : (
              notifications.map(notification => (
                <div
                  key={notification.id}
                  className={`notification-item ${notification.read ? 'read' : 'unread'}`}
                >
                  <span className="notification-text">{notification.text}</span>
                  {!notification.read && (
                    <span className="unread-indicator">●</span>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
