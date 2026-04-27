import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { facultyAPI, examAPI } from '../services/api';

const FacultyDashboard = ({ user }) => {
  const [stats, setStats] = useState({
    totalExams: 0,
    upcomingExams: 0,
    totalStudents: 0,
    todayExams: 0
  });
  const [todayExams, setTodayExams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch faculty's exams
      const examsResponse = await facultyAPI.getMyCreatedExams();
      const exams = examsResponse.data.exams;
      
      // Fetch all exams for today
      const today = new Date().toISOString().split('T')[0];
      const allExamsResponse = await examAPI.getExams();
      const allExams = allExamsResponse.data.exams;
      
      // Calculate statistics
      const todayExamsList = exams.filter(exam => {
        const examDate = new Date(exam.date).toISOString().split('T')[0];
        return examDate === today;
      });
      
      const upcomingExamsList = exams.filter(exam => new Date(exam.date) > new Date());
      
      // Calculate total unique students across all exams
      const allStudents = new Set();
      exams.forEach(exam => {
        exam.registeredStudents?.forEach(student => {
          allStudents.add(student._id);
        });
      });

      setStats({
        totalExams: exams.length,
        upcomingExams: upcomingExamsList.length,
        totalStudents: allStudents.size,
        todayExams: todayExamsList.length
      });
      
      setTodayExams(todayExamsList);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getWelcomeMessage = () => {
    const hours = new Date().getHours();
    if (hours < 12) return 'Good morning';
    if (hours < 18) return 'Good afternoon';
    return 'Good evening';
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '60vh' 
      }}>
        <div>Loading faculty dashboard...</div>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Welcome Section */}
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ 
          color: '#2c3e50', 
          marginBottom: '0.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem'
        }}>
          <span style={{ fontSize: '2.5rem' }}>👨‍🏫</span>
          Faculty Dashboard
        </h1>
        <p style={{ 
          fontSize: '1.1rem', 
          color: '#7f8c8d',
          marginBottom: '1.5rem'
        }}>
          {getWelcomeMessage()}, <strong style={{ color: '#2c3e50' }}>Professor {user.name}</strong>
        </p>
      </div>

      {/* Stats Cards */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
        gap: '1.5rem',
        marginBottom: '3rem'
      }}>
        <StatCard 
          title="Total Exams"
          value={stats.totalExams}
          icon="📋"
          color="#3498db"
          description="Exams you created"
        />
        
        <StatCard 
          title="Upcoming Exams"
          value={stats.upcomingExams}
          icon="📅"
          color="#2ecc71"
          description="Future exams"
        />
        
        <StatCard 
          title="Total Students"
          value={stats.totalStudents}
          icon="👥"
          color="#9b59b6"
          description="Across all exams"
        />
        
        <StatCard 
          title="Exams Today"
          value={stats.todayExams}
          icon="🏫"
          color="#e74c3c"
          description="Scheduled for today"
        />
      </div>

      {/* Quick Actions */}
      <div style={{ marginBottom: '3rem' }}>
        <h2 style={{ 
          color: '#2c3e50', 
          marginBottom: '1.5rem',
          paddingBottom: '0.75rem',
          borderBottom: '2px solid #ecf0f1'
        }}>
          Quick Actions
        </h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '1.5rem'
        }}>
          <ActionCard 
            title="📋 View My Exams"
            description="Manage all exams created by you"
            link="/faculty/exams"
            color="#3498db"
          />
          
          <ActionCard 
            title="➕ Create New Exam"
            description="Schedule a new exam for students"
            link="/create-exam"
            color="#2ecc71"
          />
          
          <ActionCard 
            title="📊 View Reports"
            description="Analytics and insights"
            link="/faculty/reports"
            color="#9b59b6"
          />
          
          <ActionCard 
            title="⚙️ Settings"
            description="Manage your profile and preferences"
            link="/faculty/settings"
            color="#f39c12"
          />
        </div>
      </div>

      {/* Today's Exams */}
      {todayExams.length > 0 && (
        <div style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
          marginBottom: '2rem'
        }}>
          <h2 style={{ 
            color: '#2c3e50', 
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem'
          }}>
            <span style={{ fontSize: '1.8rem' }}>📅</span>
            Today's Schedule
          </h2>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '1.5rem' 
          }}>
            {todayExams.map(exam => (
              <ExamCard key={exam._id} exam={exam} user={user} />
            ))}
          </div>
        </div>
      )}

      {/* Recent Activity */}
      <div style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
      }}>
        <h2 style={{ 
          color: '#2c3e50', 
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem'
        }}>
          <span style={{ fontSize: '1.8rem' }}>📈</span>
          Recent Activity
        </h2>
        
        <div style={{ color: '#7f8c8d', textAlign: 'center', padding: '3rem 1rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📊</div>
          <p style={{ fontSize: '1.1rem' }}>Activity tracking coming soon!</p>
          <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
            View exam registrations, student activity, and more.
          </p>
        </div>
      </div>
    </div>
  );
};

// Stat Card Component
const StatCard = ({ title, value, icon, color, description }) => (
  <div style={{
    backgroundColor: 'white',
    padding: '1.75rem',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
    borderLeft: `5px solid ${color}`,
    transition: 'transform 0.2s, box-shadow 0.2s'
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = 'translateY(-5px)';
    e.currentTarget.style.boxShadow = '0 6px 12px rgba(0,0,0,0.1)';
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.05)';
  }}
  >
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
      <div style={{
        backgroundColor: `${color}15`,
        color: color,
        width: '60px',
        height: '60px',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '2rem',
        marginRight: '1rem'
      }}>
        {icon}
      </div>
      <div>
        <div style={{ 
          fontSize: '2.5rem', 
          fontWeight: 'bold', 
          color: color,
          lineHeight: '1'
        }}>
          {value}
        </div>
        <div style={{ 
          fontSize: '0.9rem', 
          color: '#7f8c8d',
          marginTop: '0.25rem'
        }}>
          {title}
        </div>
      </div>
    </div>
    <div style={{ 
      fontSize: '0.85rem', 
      color: '#95a5a6',
      borderTop: '1px solid #ecf0f1',
      paddingTop: '0.75rem',
      marginTop: '0.75rem'
    }}>
      {description}
    </div>
  </div>
);

// Action Card Component
const ActionCard = ({ title, description, link, color }) => (
  <Link to={link} style={{ textDecoration: 'none' }}>
    <div style={{
      backgroundColor: 'white',
      padding: '1.75rem',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
      border: `2px solid ${color}20`,
      transition: 'all 0.2s',
      cursor: 'pointer',
      height: '100%'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-3px)';
      e.currentTarget.style.boxShadow = '0 6px 12px rgba(0,0,0,0.1)';
      e.currentTarget.style.borderColor = `${color}40`;
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.05)';
      e.currentTarget.style.borderColor = `${color}20`;
    }}
    >
      <div style={{ 
        color: color, 
        fontSize: '2.5rem',
        marginBottom: '1rem'
      }}>
        {title.split(' ')[0]}
      </div>
      <h3 style={{ 
        color: '#2c3e50', 
        marginBottom: '0.75rem',
        fontSize: '1.3rem'
      }}>
        {title}
      </h3>
      <p style={{ 
        color: '#7f8c8d', 
        fontSize: '0.95rem',
        lineHeight: '1.5'
      }}>
        {description}
      </p>
    </div>
  </Link>
);

// Exam Card Component
const ExamCard = ({ exam, user }) => (
  <div style={{
    backgroundColor: '#f8f9fa',
    padding: '1.5rem',
    borderRadius: '10px',
    borderLeft: `4px solid ${new Date(exam.date) < new Date() ? '#95a5a6' : '#2ecc71'}`,
    transition: 'transform 0.2s'
  }}
  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
  >
    <div style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'flex-start',
      marginBottom: '1rem' 
    }}>
      <div>
        <h4 style={{ 
          color: '#2c3e50', 
          margin: '0 0 0.5rem 0',
          fontSize: '1.2rem'
        }}>
          {exam.courseCode}
        </h4>
        <p style={{ 
          color: '#7f8c8d', 
          margin: 0,
          fontSize: '0.95rem'
        }}>
          {exam.courseName}
        </p>
      </div>
      <span style={{
        backgroundColor: new Date(exam.date) < new Date() ? '#ecf0f1' : '#d5f4e6',
        color: new Date(exam.date) < new Date() ? '#7f8c8d' : '#27ae60',
        padding: '0.25rem 0.75rem',
        borderRadius: '20px',
        fontSize: '0.85rem',
        fontWeight: '500'
      }}>
        {new Date(exam.date) < new Date() ? 'Completed' : 'Active'}
      </span>
    </div>
    
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: '1fr 1fr', 
      gap: '1rem',
      marginBottom: '1rem' 
    }}>
      <div>
        <div style={{ 
          fontSize: '0.85rem', 
          color: '#95a5a6',
          marginBottom: '0.25rem'
        }}>
          Time
        </div>
        <div style={{ 
          fontSize: '1rem', 
          color: '#2c3e50',
          fontWeight: '500'
        }}>
          {exam.startTime} - {exam.endTime}
        </div>
      </div>
      
      <div>
        <div style={{ 
          fontSize: '0.85rem', 
          color: '#95a5a6',
          marginBottom: '0.25rem'
        }}>
          Room
        </div>
        <div style={{ 
          fontSize: '1rem', 
          color: '#2c3e50',
          fontWeight: '500'
        }}>
          {exam.room}
        </div>
      </div>
    </div>
    
    <div style={{ 
      display: 'flex', 
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingTop: '1rem',
      borderTop: '1px solid #ecf0f1'
    }}>
      <div>
        <div style={{ 
          fontSize: '0.85rem', 
          color: '#95a5a6',
          marginBottom: '0.25rem'
        }}>
          Students Registered
        </div>
        <div style={{ 
          fontSize: '1.1rem', 
          color: '#2c3e50',
          fontWeight: 'bold'
        }}>
          {exam.registeredStudents?.length || 0} / {exam.maxStudents}
        </div>
      </div>
      
      <Link to={`/faculty/exams/${exam._id}/students`}>
        <button style={{
          backgroundColor: '#3498db',
          color: 'white',
          border: 'none',
          padding: '0.5rem 1rem',
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '0.9rem',
          fontWeight: '500',
          transition: 'background-color 0.2s'
        }}
        onMouseEnter={(e) => e.target.style.backgroundColor = '#2980b9'}
        onMouseLeave={(e) => e.target.style.backgroundColor = '#3498db'}
        >
          View Students
        </button>
      </Link>
    </div>
  </div>
);

export default FacultyDashboard;