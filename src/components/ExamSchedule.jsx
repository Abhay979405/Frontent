import React, { useState, useEffect } from 'react';
import { examAPI } from '../services/api';

const ExamSchedule = ({ user }) => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    department: user?.department || '',
    semester: user?.semester || ''
  });

  useEffect(() => {
    fetchExams();
  }, [filters]);

  const fetchExams = async () => {
    try {
      setLoading(true);
      const response = await examAPI.getExams(filters);
      setExams(response.data.exams);
    } catch (error) {
      console.error('Error fetching exams:', error);
      alert('Failed to load exams');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (examId) => {
    try {
      await examAPI.registerForExam(examId);
      alert('✅ Successfully registered for exam!');
      fetchExams(); // Refresh the list
    } catch (error) {
      alert(error.response?.data?.error || '❌ Registration failed');
    }
  };

  const isRegistered = (exam) => {
    return exam.registeredStudents.some(student => student._id === user.id);
  };

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <div>Loading exams...</div>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h2>📅 Exam Schedule</h2>
        <p>View and register for upcoming exams</p>
      </div>

      {/* Filters */}
      <div style={{ 
        display: 'flex', 
        gap: '1rem', 
        marginBottom: '2rem',
        flexWrap: 'wrap'
      }}>
        <select 
          value={filters.department}
          onChange={(e) => setFilters({...filters, department: e.target.value})}
          style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
        >
          <option value="">All Departments</option>
          <option value="Computer Science">Computer Science</option>
          <option value="Computer Science">Information Technology</option>
          <option value="Electrical Engineering">Electrical Engineering</option>
          <option value="Mechanical Engineering">Mechanical Engineering</option>
          <option value="Civil Engineering">Civil Engineering</option>
        </select>
        
        <select 
          value={filters.semester}
          onChange={(e) => setFilters({...filters, semester: e.target.value})}
          style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
        >
          <option value="">All Semesters</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
            <option key={sem} value={sem}>Semester {sem}</option>
          ))}
        </select>

        <button 
          onClick={fetchExams}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Refresh
        </button>
      </div>

      {/* Exams Table */}
      <div style={{ overflowX: 'auto', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8f9fa' }}>
              <th style={{ border: '1px solid #dee2e6', padding: '1rem', textAlign: 'left' }}>Course</th>
              <th style={{ border: '1px solid #dee2e6', padding: '1rem', textAlign: 'left' }}>Date & Time</th>
              <th style={{ border: '1px solid #dee2e6', padding: '1rem', textAlign: 'left' }}>Room</th>
              <th style={{ border: '1px solid #dee2e6', padding: '1rem', textAlign: 'left' }}>Invigilator</th>
              <th style={{ border: '1px solid #dee2e6', padding: '1rem', textAlign: 'left' }}>Available</th>
              <th style={{ border: '1px solid #dee2e6', padding: '1rem', textAlign: 'left' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {exams.map(exam => {
              const registered = isRegistered(exam);
              const isFull = exam.registeredStudents.length >= exam.maxStudents;
              
              return (
                <tr key={exam._id} style={{ borderBottom: '1px solid #dee2e6' }}>
                  <td style={{ padding: '1rem', border: '1px solid #dee2e6' }}>
                    <div>
                      <strong style={{ color: '#007bff' }}>{exam.courseCode}</strong>
                      <div style={{ color: '#666', fontSize: '0.9rem' }}>{exam.courseName}</div>
                      <div style={{ color: '#888', fontSize: '0.8rem' }}>
                        {exam.department} - Sem {exam.semester}
                      </div>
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
                      color: isFull ? '#dc3545' : '#28a745',
                      fontWeight: 'bold'
                    }}>
                      {exam.registeredStudents.length} / {exam.maxStudents}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', border: '1px solid #dee2e6' }}>
                    {user.role === 'student' && (
                      <button
                        onClick={() => handleRegister(exam._id)}
                        disabled={registered || isFull}
                        style={{
                          padding: '0.5rem 1rem',
                          backgroundColor: registered ? '#28a745' : isFull ? '#6c757d' : '#007bff',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: registered || isFull ? 'not-allowed' : 'pointer',
                          fontSize: '0.9rem'
                        }}
                      >
                        {registered ? 'Registered' : isFull ? 'Full' : 'Register'}
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        
        {exams.length === 0 && (
          <div style={{ 
            textAlign: 'center', 
            padding: '3rem',
            color: '#6c757d'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📚</div>
            <h3>No exams found</h3>
            <p>Try adjusting your filters or check back later for new exams.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExamSchedule;