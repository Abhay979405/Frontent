import React, { useState, useEffect } from 'react';
import { notificationAPI } from '../services/api';

const Notifications = ({ user }) => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchNotifications();
    // Refresh every 30 seconds
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const response = await notificationAPI.getNotifications();
      setNotifications(response.data.notifications);
      setUnreadCount(response.data.unreadCount);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (notificationId) => {
    try {
      await notificationAPI.markAsRead(notificationId);
      setNotifications(prev => prev.map(notification => 
        notification._id === notificationId 
          ? { ...notification, readBy: [...(notification.readBy || []), user.id] }
          : notification
      ));
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await notificationAPI.markAllAsRead();
      setNotifications(prev => prev.map(notification => ({
        ...notification,
        readBy: [...(notification.readBy || []), user.id]
      })));
      setUnreadCount(0);
    } catch (error) {
      console.error('Error marking all as read:', error);
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'exam_scheduled': return '📅';
      case 'exam_updated': return '🔄';
      case 'registration_open': return '🎯';
      case 'important': return '⚠️';
      default: return '📢';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'exam_scheduled': return '#007bff';
      case 'exam_updated': return '#ffc107';
      case 'registration_open': return '#28a745';
      case 'important': return '#dc3545';
      default: return '#6c757d';
    }
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div style={{ position: 'relative', marginLeft: '1rem' }}>
      {/* Notification Bell Button */}
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
        style={{
          position: 'relative',
          background: 'none',
          border: 'none',
          fontSize: '1.5rem',
          cursor: 'pointer',
          color: 'white',
          padding: '0.5rem',
          borderRadius: '50%',
          transition: 'background-color 0.2s'
        }}
        onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.1)'}
        onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
      >
        🔔
        {unreadCount > 0 && (
          <span style={{
            position: 'absolute',
            top: '0',
            right: '0',
            backgroundColor: '#dc3545',
            color: 'white',
            borderRadius: '50%',
            width: '20px',
            height: '20px',
            fontSize: '0.75rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold'
          }}>
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Notification Dropdown */}
      {showDropdown && (
        <div style={{
          position: 'absolute',
          top: '100%',
          right: 0,
          width: '400px',
          maxHeight: '500px',
          backgroundColor: 'white',
          border: '1px solid #ddd',
          borderRadius: '8px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          zIndex: 1000,
          marginTop: '0.5rem',
          display: 'flex',
          flexDirection: 'column'
        }}>
          {/* Header */}
          <div style={{
            padding: '1rem',
            borderBottom: '1px solid #ddd',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: '#f8fafaff'
          }}>
            <div>
              <h4 style={{ margin: 0, display: 'inline',color: 'blueviolet' }}>Notifications</h4>
              {unreadCount > 0 && (
                <span style={{
                  marginLeft: '0.5rem',
                  backgroundColor: '#007bff',
                  color: 'white',
                  padding: '0.1rem 0.4rem',
                  borderRadius: '10px',
                  fontSize: '0.8rem'
                }}>
                  {unreadCount} new
                </span>
              )}
            </div>
            <div>
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#007bff',
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                    marginRight: '0.5rem'
                  }}
                >
                  Mark all read
                </button>
              )}
              <button
                onClick={() => setShowDropdown(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '1.2rem',
                  cursor: 'pointer',
                  color: '#6c757d'
                }}
              >
                ✕
              </button>
            </div>
          </div>

          {/* Notification List */}
          <div style={{ overflowY: 'auto', flex: 1 }}>
            {loading ? (
              <div style={{ padding: '2rem', textAlign: 'center', color: '#6c757d' }}>
                Loading...
              </div>
            ) : notifications.length === 0 ? (
              <div style={{ padding: '2rem', textAlign: 'center', color: '#6c757d' }}>
                No notifications yet
              </div>
            ) : (
              notifications.map(notification => {
                const isRead = notification.readBy && notification.readBy.includes(user.id);
                return (
                  <div
                    key={notification._id}
                    onClick={() => !isRead && markAsRead(notification._id)}
                    style={{
                      padding: '1rem',
                      borderBottom: '1px solid #eee',
                      backgroundColor: isRead ? '#f8f9fa' : '#e7f3ff',
                      cursor: isRead ? 'default' : 'pointer',
                      transition: 'background-color 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      if (!isRead) e.currentTarget.style.backgroundColor = '#d4edda';
                    }}
                    onMouseLeave={(e) => {
                      if (!isRead) e.currentTarget.style.backgroundColor = '#e7f3ff';
                    }}
                  >
                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                      <span style={{ 
                        fontSize: '1.2rem',
                        color: getNotificationColor(notification.type)
                      }}>
                        {getNotificationIcon(notification.type)}
                      </span>
                      <div style={{ flex: 1 }}>
                        <div style={{ 
                          display: 'flex', 
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                          marginBottom: '0.25rem'
                        }}>
                          <h5 style={{ 
                            margin: 0,
                            color: getNotificationColor(notification.type),
                            fontSize: '0.95rem'
                          }}>
                            {notification.title}
                          </h5>
                          {!isRead && (
                            <span style={{
                              backgroundColor: '#007bff',
                              color: 'white',
                              fontSize: '0.7rem',
                              padding: '0.1rem 0.4rem',
                              borderRadius: '10px'
                            }}>
                              New
                            </span>
                          )}
                        </div>
                        <p style={{ 
                          margin: '0 0 0.5rem 0', 
                          color: '#495057',
                          fontSize: '0.9rem',
                          lineHeight: '1.4'
                        }}>
                          {notification.message}
                        </p>
                        <div style={{ 
                          display: 'flex', 
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontSize: '0.8rem',
                          color: '#6c757d'
                        }}>
                          <span>{formatTime(notification.createdAt)}</span>
                          {notification.exam && (
                            <span style={{
                              backgroundColor: '#e9ecef',
                              padding: '0.1rem 0.5rem',
                              borderRadius: '4px',
                              fontSize: '0.75rem'
                            }}>
                              📚 {notification.exam.courseCode}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer */}
          {notifications.length > 0 && (
            <div style={{ 
              padding: '0.75rem', 
              textAlign: 'center', 
              borderTop: '1px solid #ddd',
              backgroundColor: '#f8f9fa'
            }}>
              <button
                onClick={() => {
                  fetchNotifications();
                  setShowDropdown(false);
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#007bff',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  fontWeight: '500'
                }}
              >
                View All Notifications
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Notifications;