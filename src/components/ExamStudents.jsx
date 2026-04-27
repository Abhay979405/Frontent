import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { facultyAPI } from '../services/api';

const ExamStudents = ({ user }) => {
  const { examId } = useParams();
  const [exam, setExam] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExamStudents();
  }, [examId]);

  const fetchExamStudents = async () => {
    try {
      setLoading(true);
      const response = await facultyAPI.getExamStudents(examId);
      setExam(response.data.exam);
      setStudents(response.data.students);
    } catch (error) {
      console.error('Error fetching exam students:', error);
      alert('Failed to load students');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async () => {
    try {
      const response = await facultyAPI.exportAttendance(examId);
      
      const blob = new Blob([response.data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `attendance-${exam.courseCode}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      alert('Failed to export attendance sheet');
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center' }}>
        <div>Loading students...</div>
      </div>
    );
  }

  if (!exam) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center' }}>
        <div>Exam not found</div>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: '2.5rem' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '1.5rem'
        }}>
          <div>
            <h1 style={{ 
              color: '#2c3e50', 
              margin: '0 0 0.5rem 0',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <span style={{ fontSize: '2.5rem' }}>👥</span>
              Registered Students
            </h1>
            <p style={{ color: '#7f8c8d', margin: 0 }}>
              {exam.courseCode} - {exam.courseName}
            </p>
            <p style={{ color: '#95a5a6', margin: '0.25rem 0 0 0', fontSize: '0.95rem' }}>
              {new Date(exam.date).toLocaleDateString()} | Room: {exam.room}
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button
              onClick={handleExport}
              style={{
                backgroundColor: '#2ecc71',
                color: 'white',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'background-color 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#27ae60'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#2ecc71'}
            >
              📊 Export Attendance
            </button>
          </div>
        </div>
      </div>

      {/* Students Table */}
      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
      }}>
        <div style={{ 
          padding: '1.5rem 2rem',
          backgroundColor: '#f8f9fa',
          borderBottom: '1px solid #ecf0f1',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h3 style={{ 
              color: '#2c3e50', 
              margin: 0,
              fontSize: '1.2rem'
            }}>
              Total Students: {students.length}
            </h3>
            <p style={{ 
              color: '#7f8c8d', 
              margin: '0.25rem 0 0 0',
              fontSize: '0.95rem'
            }}>
              Click on a student to view details
            </p>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <input
              type="text"
              placeholder="Search students..."
              style={{
                padding: '0.75rem 1rem',
                border: '1px solid #ddd',
                borderRadius: '8px',
                fontSize: '0.95rem',
                minWidth: '250px'
              }}
              // Add search functionality
            />
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8f9fa' }}>
                <th style={{ 
                  borderBottom: '2px solid #ecf0f1', 
                  padding: '1rem 1.5rem', 
                  textAlign: 'left',
                  color: '#7f8c8d',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  S.No
                </th>
                <th style={{ 
                  borderBottom: '2px solid #ecf0f1', 
                  padding: '1rem 1.5rem', 
                  textAlign: 'left',
                  color: '#7f8c8d',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Student Name
                </th>
                <th style={{ 
                  borderBottom: '2px solid #ecf0f1', 
                  padding: '1rem 1.5rem', 
                  textAlign: 'left',
                  color: '#7f8c8d',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Roll Number
                </th>
                <th style={{ 
                  borderBottom: '2px solid #ecf0f1', 
                  padding: '1rem 1.5rem', 
                  textAlign: 'left',
                  color: '#7f8c8d',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Email
                </th>
                <th style={{ 
                  borderBottom: '2px solid #ecf0f1', 
                  padding: '1rem 1.5rem', 
                  textAlign: 'left',
                  color: '#7f8c8d',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Department
                </th>
                <th style={{ 
                  borderBottom: '2px solid #ecf0f1', 
                  padding: '1rem 1.5rem', 
                  textAlign: 'left',
                  color: '#7f8c8d',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Semester
                </th>
                <th style={{ 
                  borderBottom: '2px solid #ecf0f1', 
                  padding: '1rem 1.5rem', 
                  textAlign: 'left',
                  color: '#7f8c8d',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Phone
                </th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <tr key={student._id} style={{ 
                  borderBottom: '1px solid #ecf0f1',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8f9fa'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
                >
                  <td style={{ 
                    padding: '1.25rem 1.5rem',
                    color: '#7f8c8d',
                    fontWeight: '500'
                  }}>
                    {index + 1}
                  </td>
                  <td style={{ 
                    padding: '1.25rem 1.5rem',
                    color: '#2c3e50',
                    fontWeight: '500'
                  }}>
                    {student.name}
                  </td>
                  <td style={{ 
                    padding: '1.25rem 1.5rem',
                    color: '#3498db',
                    fontWeight: '500'
                  }}>
                    {student.rollNumber || 'N/A'}
                  </td>
                  <td style={{ 
                    padding: '1.25rem 1.5rem',
                    color: '#2c3e50'
                  }}>
                    {student.email}
                  </td>
                  <td style={{ 
                    padding: '1.25rem 1.5rem',
                    color: '#2c3e50'
                  }}>
                    {student.department}
                  </td>
                  <td style={{ 
                    padding: '1.25rem 1.5rem',
                    color: '#2c3e50'
                  }}>
                    Sem {student.semester}
                  </td>
                  <td style={{ 
                    padding: '1.25rem 1.5rem',
                    color: '#2c3e50'
                  }}>
                    {student.phoneNumber || 'N/A'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {students.length === 0 && (
            <div style={{ 
              textAlign: 'center', 
              padding: '4rem 2rem',
              color: '#bdc3c7'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👤</div>
              <h3 style={{ color: '#95a5a6', marginBottom: '0.5rem' }}>No students registered yet</h3>
              <p>Students will appear here once they register for this exam.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExamStudents;