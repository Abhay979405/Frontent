import React from 'react';

const Dashboard = ({ user }) => {
  const getWelcomeMessage = () => {
    const hours = new Date().getHours();
    if (hours < 12) return 'Good morning';
    if (hours < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1>📃 Exam Portal Dashboard</h1>
        <p style={{ fontSize: '1.2rem', color: '#666' }}>
          {getWelcomeMessage()}, <strong>{user.name}</strong>!
        </p>
      </div>

      {/* User Info Card */}
      <div style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        marginBottom: '2rem'
      }}>
        <h3 style={{ marginBottom: '1rem', color: '#333' }}>🧑‍🎓 Your Information</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div>
            <strong>Name:</strong> {user.name}
          </div>
          <div>
            <strong>Email:</strong> {user.email}
          </div>
          <div>
            <strong>Role:</strong> <span style={{
              padding: '0.25rem 0.5rem',
              borderRadius: '4px',
              backgroundColor: user.role === 'admin' ? '#dc3545' : user.role === 'faculty' ? '#ffc107' : '#28a745',
              color: 'white',
              fontSize: '0.8rem'
            }}>{user.role}</span>
          </div>
          <div>
            <strong>Department:</strong> {user.department}
          </div>
          {user.semester && (
            <div>
              <strong>Semester:</strong> {user.semester}
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 style={{ marginBottom: '1rem', color: '#333' }}>🚀 Quick Actions</h3>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '1rem' 
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '1.5rem',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            borderLeft: '4px solid #007bff'
          }}>
            <h4 style={{ margin: '0 0 0.5rem 0', color: '#007bff' }}><a href="/exams">View Exam Schedule</a></h4>
            <p style={{ margin: 0, color: '#666' }}>Check upcoming exams and register for them</p>
          </div>

          {user.role === 'student' && (
            <div style={{
              backgroundColor: 'white',
              padding: '1.5rem',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              borderLeft: '4px solid #28a745'
            }}>
              <h4 style={{ margin: '0 0 0.5rem 0', color: '#28a745' }}><a href="/my-exams">My Registered Exams</a></h4>
              <p style={{ margin: 0, color: '#666' }}>View exams you've registered for</p>
            </div>
          )}

          {(user.role === 'admin' || user.role === 'faculty') && (
            <div style={{
              backgroundColor: 'white',
              padding: '1.5rem',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              borderLeft: '4px solid #ffc107'
            }}>
              <h4 style={{ margin: '0 0 0.5rem 0', color: '#ffc107' }}><a href="/create-exam">Create New Exam</a></h4>
              <p style={{ margin: 0, color: '#666' }}>Schedule a new exam for students</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;