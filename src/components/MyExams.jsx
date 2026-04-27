import React, { useState, useEffect } from 'react';
import { examAPI } from '../services/api';

const MyExams = ({ user }) => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyExams();
  }, []);

  const fetchMyExams = async () => {
    try {
      const response = await examAPI.getMyExams();
      setExams(response.data.exams);
    } catch (error) {
      console.error('Error fetching my exams:', error);
      alert('Failed to load your exams');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <div>Loading your exams...</div>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h2>📚 My Registered Exams</h2>
        <p>Exams you have registered for</p>
      </div>

      <div style={{ overflowX: 'auto', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        {exams.length > 0 ? (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8f9fa' }}>
                <th style={{ border: '1px solid #dee2e6', padding: '1rem', textAlign: 'left' }}>Course</th>
                <th style={{ border: '1px solid #dee2e6', padding: '1rem', textAlign: 'left' }}>Date & Time</th>
                <th style={{ border: '1px solid #dee2e6', padding: '1rem', textAlign: 'left' }}>Room</th>
                <th style={{ border: '1px solid #dee2e6', padding: '1rem', textAlign: 'left' }}>Invigilator</th>
                <th style={{ border: '1px solid #dee2e6', padding: '1rem', textAlign: 'left' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {exams.map(exam => (
                <tr key={exam._id} style={{ borderBottom: '1px solid #dee2e6' }}>
                  <td style={{ padding: '1rem', border: '1px solid #dee2e6' }}>
                    <div>
                      <strong style={{ color: '#007bff' }}>{exam.courseCode}</strong>
                      <div style={{ color: '#666', fontSize: '0.9rem' }}>{exam.courseName}</div>
                    </div>
                  </td>
                  <td style={{ padding: '1rem', border: '1px solid #dee2e6' }}>
                    <div>
                      <strong>{new Date(exam.date).toLocaleDateString()}</strong>
                      <div style={{ color: '#666', fontSize: '0.9rem' }}>
                        {exam.startTime} - {exam.endTime}
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '1rem', border: '1px solid #dee2e6' }}>
                    {exam.room}
                  </td>
                  <td style={{ padding: '1rem', border: '1px solid #dee2e6' }}>
                    {exam.invigilator}
                  </td>
                  <td style={{ padding: '1rem', border: '1px solid #dee2e6' }}>
                    <span style={{ 
                      color: '#28a745',
                      fontWeight: 'bold',
                      padding: '0.25rem 0.5rem',
                      backgroundColor: '#d4edda',
                      borderRadius: '4px',
                      fontSize: '0.8rem'
                    }}>
                      Registered
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div style={{ 
            textAlign: 'center', 
            padding: '3rem',
            color: '#6c757d'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📝</div>
            <h3>No exams registered yet</h3>
            <p>Go to the Exam Schedule page to register for exams.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyExams;