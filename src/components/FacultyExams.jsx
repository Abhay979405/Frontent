import React, { useState, useEffect } from 'react';
import { facultyAPI } from '../services/api';
import { Link } from 'react-router-dom';

const FacultyExams = ({ user }) => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingExam, setEditingExam] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [filter, setFilter] = useState('all'); // all, upcoming, past

  useEffect(() => {
    fetchFacultyExams();
  }, [filter]);

  const fetchFacultyExams = async () => {
    try {
      setLoading(true);
      const response = await facultyAPI.getMyCreatedExams();
      let filteredExams = response.data.exams;
      
      // Apply filter
      const now = new Date();
      if (filter === 'upcoming') {
        filteredExams = filteredExams.filter(exam => new Date(exam.date) > now);
      } else if (filter === 'past') {
        filteredExams = filteredExams.filter(exam => new Date(exam.date) <= now);
      }
      
      setExams(filteredExams);
    } catch (error) {
      console.error('Error fetching faculty exams:', error);
      alert('Failed to load your exams');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (exam) => {
    setEditingExam(exam._id);
    setEditForm({
      date: exam.date.split('T')[0],
      startTime: exam.startTime,
      endTime: exam.endTime,
      room: exam.room,
      maxStudents: exam.maxStudents,
      invigilator: exam.invigilator
    });
  };

  const handleUpdate = async (examId) => {
    try {
      await facultyAPI.updateExam(examId, editForm);
      alert('✅ Exam updated successfully');
      setEditingExam(null);
      fetchFacultyExams();
    } catch (error) {
      alert(error.response?.data?.error || '❌ Failed to update exam');
    }
  };

  const handleExportAttendance = async (examId) => {
    try {
      const response = await facultyAPI.exportAttendance(examId);
      
      // Create blob and download
      const blob = new Blob([response.data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `attendance-${examId}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      alert('✅ Attendance sheet downloaded successfully');
    } catch (error) {
      alert('❌ Failed to export attendance sheet');
    }
  };

  const handleDelete = async (examId) => {
    if (window.confirm('Are you sure you want to delete this exam? This action cannot be undone.')) {
      try {
        // You need to create a delete endpoint in backend
        // await facultyAPI.deleteExam(examId);
        alert('Exam deleted successfully');
        fetchFacultyExams();
      } catch (error) {
        alert('Failed to delete exam');
      }
    }
  };

  const getExamStatus = (examDate) => {
    const now = new Date();
    const examDateObj = new Date(examDate);
    
    if (examDateObj < now) return 'completed';
    if (examDateObj.toDateString() === now.toDateString()) return 'today';
    return 'upcoming';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'today': return '#f39c12';
      case 'upcoming': return '#2ecc71';
      case 'completed': return '#95a5a6';
      default: return '#7f8c8d';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'today': return 'Today';
      case 'upcoming': return 'Upcoming';
      case 'completed': return 'Completed';
      default: return 'Unknown';
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center' }}>
        <div style={{ fontSize: '1.2rem', color: '#7f8c8d' }}>Loading your exams...</div>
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
          alignItems: 'center',
          marginBottom: '1rem'
        }}>
          <h1 style={{ 
            color: '#2c3e50', 
            margin: 0,
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem'
          }}>
            <span style={{ fontSize: '2.5rem' }}>📋</span>
            My Created Exams
          </h1>
          <Link to="/create-exam">
            <button style={{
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
              <span style={{ fontSize: '1.2rem' }}>+</span>
              Create New Exam
            </button>
          </Link>
        </div>
        
        <p style={{ color: '#7f8c8d', marginBottom: '1.5rem' }}>
          Manage and view all exams created by you. You can edit, view students, and export attendance.
        </p>
        
        {/* Filters */}
        <div style={{ 
          display: 'flex', 
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          {['all', 'upcoming', 'past'].map(filterType => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              style={{
                padding: '0.75rem 1.5rem',
                backgroundColor: filter === filterType ? '#3498db' : 'white',
                color: filter === filterType ? 'white' : '#7f8c8d',
                border: `2px solid ${filter === filterType ? '#3498db' : '#ecf0f1'}`,
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '0.95rem',
                fontWeight: '500',
                textTransform: 'capitalize',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                if (filter !== filterType) {
                  e.target.style.borderColor = '#3498db';
                  e.target.style.color = '#3498db';
                }
              }}
              onMouseLeave={(e) => {
                if (filter !== filterType) {
                  e.target.style.borderColor = '#ecf0f1';
                  e.target.style.color = '#7f8c8d';
                }
              }}
            >
              {filterType} ({filterType === 'all' ? exams.length : 
                filterType === 'upcoming' ? exams.filter(e => getExamStatus(e.date) === 'upcoming').length :
                exams.filter(e => getExamStatus(e.date) === 'completed').length})
            </button>
          ))}
        </div>
      </div>

      {/* Exams Grid */}
      {exams.length === 0 ? (
        <div style={{ 
          backgroundColor: 'white', 
          padding: '4rem 2rem', 
          borderRadius: '12px',
          textAlign: 'center',
          boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem', color: '#ecf0f1' }}>📚</div>
          <h3 style={{ color: '#7f8c8d', marginBottom: '0.5rem' }}>
            {filter === 'all' ? 'No exams created yet' :
             filter === 'upcoming' ? 'No upcoming exams' :
             'No past exams'}
          </h3>
          <p style={{ color: '#bdc3c7' }}>
            {filter === 'all' ? 'Create your first exam to get started!' :
             'All exams are in other categories'}
          </p>
        </div>
      ) : (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
          gap: '2rem' 
        }}>
          {exams.map(exam => {
            const status = getExamStatus(exam.date);
            const isEditing = editingExam === exam._id;
            
            return (
              <div key={exam._id} style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                border: `1px solid ${getStatusColor(status)}20`,
                transition: 'transform 0.2s, box-shadow 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.05)';
              }}
              >
                {/* Status Banner */}
                <div style={{
                  backgroundColor: `${getStatusColor(status)}20`,
                  color: getStatusColor(status),
                  padding: '0.75rem 1.5rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: `1px solid ${getStatusColor(status)}30`
                }}>
                  <span style={{ 
                    fontSize: '0.85rem', 
                    fontWeight: '600',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    {getStatusText(status)}
                  </span>
                  <span style={{ 
                    fontSize: '0.85rem', 
                    backgroundColor: getStatusColor(status),
                    color: 'white',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '12px'
                  }}>
                    {exam.department} - Sem {exam.semester}
                  </span>
                </div>

                {/* Exam Content */}
                <div style={{ padding: '1.5rem' }}>
                  {/* Course Info */}
                  <div style={{ marginBottom: '1.5rem' }}>
                    <h3 style={{ 
                      color: '#2c3e50', 
                      margin: '0 0 0.5rem 0',
                      fontSize: '1.3rem'
                    }}>
                      {exam.courseCode}
                    </h3>
                    <p style={{ 
                      color: '#7f8c8d', 
                      margin: 0,
                      fontSize: '0.95rem',
                      lineHeight: '1.5'
                    }}>
                      {exam.courseName}
                    </p>
                  </div>

                  {/* Date & Time */}
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: '1fr 1fr', 
                    gap: '1rem',
                    marginBottom: '1.5rem'
                  }}>
                    <div>
                      <div style={{ 
                        fontSize: '0.85rem', 
                        color: '#95a5a6',
                        marginBottom: '0.25rem'
                      }}>
                        Date
                      </div>
                      {isEditing ? (
                        <input
                          type="date"
                          value={editForm.date}
                          onChange={(e) => setEditForm({...editForm, date: e.target.value})}
                          style={{
                            width: '100%',
                            padding: '0.5rem',
                            border: '1px solid #ddd',
                            borderRadius: '6px',
                            fontSize: '0.95rem'
                          }}
                        />
                      ) : (
                        <div style={{ 
                          fontSize: '1rem', 
                          color: '#2c3e50',
                          fontWeight: '500'
                        }}>
                          {new Date(exam.date).toLocaleDateString('en-US', {
                            weekday: 'short',
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <div style={{ 
                        fontSize: '0.85rem', 
                        color: '#95a5a6',
                        marginBottom: '0.25rem'
                      }}>
                        Time
                      </div>
                      {isEditing ? (
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <input
                            type="time"
                            value={editForm.startTime}
                            onChange={(e) => setEditForm({...editForm, startTime: e.target.value})}
                            style={{
                              width: '50%',
                              padding: '0.5rem',
                              border: '1px solid #ddd',
                              borderRadius: '6px',
                              fontSize: '0.95rem'
                            }}
                          />
                          <input
                            type="time"
                            value={editForm.endTime}
                            onChange={(e) => setEditForm({...editForm, endTime: e.target.value})}
                            style={{
                              width: '50%',
                              padding: '0.5rem',
                              border: '1px solid #ddd',
                              borderRadius: '6px',
                              fontSize: '0.95rem'
                            }}
                          />
                        </div>
                      ) : (
                        <div style={{ 
                          fontSize: '1rem', 
                          color: '#2c3e50',
                          fontWeight: '500'
                        }}>
                          {exam.startTime} - {exam.endTime}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Room & Capacity */}
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: '1fr 1fr', 
                    gap: '1rem',
                    marginBottom: '1.5rem'
                  }}>
                    <div>
                      <div style={{ 
                        fontSize: '0.85rem', 
                        color: '#95a5a6',
                        marginBottom: '0.25rem'
                      }}>
                        Room
                      </div>
                      {isEditing ? (
                        <input
                          type="text"
                          value={editForm.room}
                          onChange={(e) => setEditForm({...editForm, room: e.target.value})}
                          style={{
                            width: '100%',
                            padding: '0.5rem',
                            border: '1px solid #ddd',
                            borderRadius: '6px',
                            fontSize: '0.95rem'
                          }}
                        />
                      ) : (
                        <div style={{ 
                          fontSize: '1rem', 
                          color: '#2c3e50',
                          fontWeight: '500'
                        }}>
                          {exam.room}
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <div style={{ 
                        fontSize: '0.85rem', 
                        color: '#95a5a6',
                        marginBottom: '0.25rem'
                      }}>
                        Capacity
                      </div>
                      {isEditing ? (
                        <input
                          type="number"
                          value={editForm.maxStudents}
                          onChange={(e) => setEditForm({...editForm, maxStudents: parseInt(e.target.value)})}
                          min="1"
                          style={{
                            width: '100%',
                            padding: '0.5rem',
                            border: '1px solid #ddd',
                            borderRadius: '6px',
                            fontSize: '0.95rem'
                          }}
                        />
                      ) : (
                        <div style={{ 
                          fontSize: '1rem', 
                          color: '#2c3e50',
                          fontWeight: '500'
                        }}>
                          {exam.registeredStudents?.length || 0} / {exam.maxStudents}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Invigilator */}
                  <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{ 
                      fontSize: '0.85rem', 
                      color: '#95a5a6',
                      marginBottom: '0.25rem'
                    }}>
                      Invigilator
                    </div>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editForm.invigilator}
                        onChange={(e) => setEditForm({...editForm, invigilator: e.target.value})}
                        style={{
                          width: '100%',
                          padding: '0.5rem',
                          border: '1px solid #ddd',
                          borderRadius: '6px',
                          fontSize: '0.95rem'
                        }}
                      />
                    ) : (
                      <div style={{ 
                        fontSize: '1rem', 
                        color: '#2c3e50',
                        fontWeight: '500'
                      }}>
                        {exam.invigilator}
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div style={{ 
                    display: 'flex', 
                    gap: '0.75rem',
                    flexWrap: 'wrap'
                  }}>
                    {isEditing ? (
                      <>
                        <button
                          onClick={() => handleUpdate(exam._id)}
                          style={{
                            flex: 1,
                            backgroundColor: '#2ecc71',
                            color: 'white',
                            border: 'none',
                            padding: '0.75rem',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '0.9rem',
                            fontWeight: '500',
                            transition: 'background-color 0.2s'
                          }}
                          onMouseEnter={(e) => e.target.style.backgroundColor = '#27ae60'}
                          onMouseLeave={(e) => e.target.style.backgroundColor = '#2ecc71'}
                        >
                          Save Changes
                        </button>
                        <button
                          onClick={() => setEditingExam(null)}
                          style={{
                            flex: 1,
                            backgroundColor: '#95a5a6',
                            color: 'white',
                            border: 'none',
                            padding: '0.75rem',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '0.9rem',
                            fontWeight: '500',
                            transition: 'background-color 0.2s'
                          }}
                          onMouseEnter={(e) => e.target.style.backgroundColor = '#7f8c8d'}
                          onMouseLeave={(e) => e.target.style.backgroundColor = '#95a5a6'}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => handleEdit(exam)}
                          style={{
                            flex: 1,
                            backgroundColor: '#3498db',
                            color: 'white',
                            border: 'none',
                            padding: '0.75rem',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '0.9rem',
                            fontWeight: '500',
                            transition: 'background-color 0.2s'
                          }}
                          onMouseEnter={(e) => e.target.style.backgroundColor = '#2980b9'}
                          onMouseLeave={(e) => e.target.style.backgroundColor = '#3498db'}
                        >
                          Edit Exam
                        </button>
                        <Link to={`/faculty/exams/${exam._id}/students`} style={{ flex: 1 }}>
                          <button
                            style={{
                              width: '100%',
                              backgroundColor: '#9b59b6',
                              color: 'white',
                              border: 'none',
                              padding: '0.75rem',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              fontSize: '0.9rem',
                              fontWeight: '500',
                              transition: 'background-color 0.2s'
                            }}
                            onMouseEnter={(e) => e.target.style.backgroundColor = '#8e44ad'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = '#9b59b6'}
                          >
                            View Students
                          </button>
                        </Link>
                        <button
                          onClick={() => handleExportAttendance(exam._id)}
                          style={{
                            flex: 1,
                            backgroundColor: '#1abc9c',
                            color: 'white',
                            border: 'none',
                            padding: '0.75rem',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '0.9rem',
                            fontWeight: '500',
                            transition: 'background-color 0.2s'
                          }}
                          onMouseEnter={(e) => e.target.style.backgroundColor = '#16a085'}
                          onMouseLeave={(e) => e.target.style.backgroundColor = '#1abc9c'}
                        >
                          Export CSV
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default FacultyExams;