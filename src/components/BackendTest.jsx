import React, { useState, useEffect } from 'react';
import { examAPI } from '../services/api';

const BackendTest = () => {
  const [message, setMessage] = useState('');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    testBackend();
  }, []);

  const testBackend = async () => {
    try {
      const response = await examAPI.testConnection();
      setMessage(response.data.message);
    } catch (error) {
      setMessage('❌ Backend connection failed');
      console.error('Connection error:', error); // Added console.log
    }
  };

  const createUser = async () => {
    setLoading(true);
    try {
      const response = await examAPI.createTestUser();
      setMessage(response.data.message);
      getUsers();
    } catch (error) {
      setMessage('❌ Error creating user');
      console.error('Create user error:', error); // Added console.log
    } finally {
      setLoading(false);
    }
  };

  const getUsers = async () => {
    try {
      const response = await examAPI.getUsers();
      setUsers(response.data.users);
    } catch (error) {
      console.error('Error fetching users:', error); // Added console.log
      setMessage('❌ Error fetching users');
    }
  };

  const healthCheck = async () => {
    try {
      const response = await examAPI.healthCheck();
      setMessage(`Health: ${response.data.status} | Database: ${response.data.database}`);
    } catch (error) {
      setMessage('❌ Health check failed');
      console.error('Health check error:', error); // Added console.log
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>🏫 Exam Portal - Backend Test</h1>
      
      <div style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '5px' }}>
        <strong>Status:</strong> {message}
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={testBackend}
          style={{ margin: '5px', padding: '10px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Test Connection
        </button>
        
        <button 
          onClick={createUser}
          disabled={loading}
          style={{ margin: '5px', padding: '10px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          {loading ? 'Creating...' : 'Create Test User'}
        </button>
        
        <button 
          onClick={getUsers}
          style={{ margin: '5px', padding: '10px 15px', backgroundColor: '#17a2b8', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Get Users
        </button>
        
        <button 
          onClick={healthCheck}
          style={{ margin: '5px', padding: '10px 15px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Health Check
        </button>
      </div>

      {users.length > 0 && (
        <div>
          <h3>Users ({users.length}):</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#e9ecef' }}>
                <th style={{ border: '1px solid #ddd', padding: '8px' }}>ID</th>
                <th style={{ border: '1px solid #ddd', padding: '8px' }}>Name</th>
                <th style={{ border: '1px solid #ddd', padding: '8px' }}>Email</th>
                <th style={{ border: '1px solid #ddd', padding: '8px' }}>Role</th>
                <th style={{ border: '1px solid #ddd', padding: '8px' }}>Department</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td style={{ border: '1px solid #ddd', padding: '8px' }}>{user.id}</td>
                  <td style={{ border: '1px solid #ddd', padding: '8px' }}>{user.name}</td>
                  <td style={{ border: '1px solid #ddd', padding: '8px' }}>{user.email}</td>
                  <td style={{ border: '1px solid #ddd', padding: '8px' }}>{user.role}</td>
                  <td style={{ border: '1px solid #ddd', padding: '8px' }}>{user.department}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default BackendTest;