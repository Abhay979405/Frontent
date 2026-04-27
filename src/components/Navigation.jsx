import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import Notifications from './Notifications';

const Navigation = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const navLinkStyle = ({ isActive }) => ({
    background: isActive ? '#007bff' : 'transparent',
    color: 'white',
    border: '1px solid white',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-block',
    transition: 'background-color 0.2s'
  });

  return (
    <nav style={{
      backgroundColor: '#dd1141ff',
      padding: '1rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      color: 'white',
      boxShadow: '0 2px 4px rgba(52, 44, 200, 0.1)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <NavLink to="/dashboard" style={{ textDecoration: 'none', color: 'white' }}>
          <h2 style={{ margin: 0, display:'flex', alignItems: 'center', gap: '1.5rem' }}>
            <span ><h1>🏫</h1></span>
            <span><h1>Exam Portal</h1></span>
          </h2>
        </NavLink>
        
        {/* Navigation Links */}
        {user && (
          <div style={{ display:'flex', gap: '0.75rem' }}>
            <NavLink to="/dashboard" style={navLinkStyle}>
              Dashboard
            </NavLink>
            
            <NavLink to="/exams" style={navLinkStyle}>
              Exam Schedule
            </NavLink>
            
            {user.role === 'student' && (
              <NavLink to="/my-exams" style={navLinkStyle}>
                My Exams
              </NavLink>
            )}
            
           {/* // Add faculty links */}
            {(user.role === 'admin' || user.role === 'faculty') && (
            <>
                <NavLink to="/faculty/dashboard" style={navLinkStyle}>
                Faculty Dashboard
                </NavLink>
                {/* <NavLink to="/faculty/exams" style={navLinkStyle}>
                My Exams
                </NavLink> */}
            </>
            )}
          </div>
        )}
      </div>

      {/* User Info & Actions */}
      {user && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          {/* Notifications Bell */}
          <Notifications user={user} />
          
          {/* User Info */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ 
              backgroundColor: user.role === 'admin' ? '#dc3545' : 
                              user.role === 'faculty' ? '#ffc107' : '#28a745ff',
              color: 'white',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '0.9rem'
            }}>
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div style={{ fontWeight: '500', fontSize: '0.9rem' }}>
                <a href="/user"> {user.name}</a>
              </div>
              <div style={{ 
                fontSize: '1 rem', 
                color: '#ededebff',
                textTransform: 'capitalize'
              }}>
                {user.role}
              </div>
            </div>
          </div>
          
          {/* Logout Button */}
          <button
            onClick={handleLogout}
            style={{
              backgroundColor: 'transparent',
              color: 'white',
              border: '1px solid white',
              padding: '0.5rem 1rem',
              borderRadius: '4px',
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontSize: '0.9rem'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#2cc645ff';
              e.target.style.borderColor = '#05010aff';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.borderColor = 'white';
            }}
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navigation;