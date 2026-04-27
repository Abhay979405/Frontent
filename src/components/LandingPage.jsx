import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './LandingPage.css'; // We'll create this CSS file

const LandingPage = () => {
  const navigate = useNavigate();
  const [activeFeature, setActiveFeature] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: "📅",
      title: "Smart Scheduling",
      description: "Intelligent exam scheduling with automatic conflict detection"
    },
    {
      icon: "👨‍🎓",
      title: "Student Portal",
      description: "Easy exam registration and personalized schedules"
    },
    {
      icon: "👨‍🏫",
      title: "Faculty Dashboard",
      description: "Complete control over exams and student management"
    },
    {
      icon: "📊",
      title: "Real-time Analytics",
      description: "Instant insights and attendance tracking"
    }
  ];

  const stats = [
    { value: "1000+", label: "Students Served" },
    { value: "500+", label: "Exams Scheduled" },
    { value: "50+", label: "Faculty Members" },
    { value: "99.9%", label: "Uptime" }
  ];

  const testimonials = [
    {
      name: "Vikash Pandey",
      role: "Professor, Computer Science",
      text: "This platform revolutionized how we manage exams. It's intuitive and saves us hours of work every semester.",
      avatar: "👩‍🏫"
    },
    {
      name: "Aman kumar Jha",
      role: "Student, Engineering",
      text: "Registering for exams has never been easier. The notifications keep me on track with all my deadlines.",
      avatar: "👨‍🎓"
    }
  ];

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section" style={{ 
        background: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`,
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="hero-bg-pattern"></div>
        
        <nav className="landing-nav">
          <div className="nav-brand">
            <span className="brand-icon">🏫</span>
            <span className="brand-text">ExamSchedule</span>
          </div>
          <div className="nav-links">
            <a href="#features" className="nav-link">Features</a>
            <a href="#how-it-works" className="nav-link">How It Works</a>
            <a href="#testimonials" className="nav-link">Testimonials</a>
          </div>
          <div className="nav-buttons">
            <button className="btn-login" onClick={() => navigate('/Login')}>
              Login
            </button>
            {/* <button className="btn-register" onClick={() => navigate('/login')}>
              Get Started
            </button> */}
          </div>
        </nav>

        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Revolutionizing
              <span className="gradient-text"> Exam Management</span>
              for Modern Education
            </h1>
            <p className="hero-subtitle">
              Streamline your exam scheduling, registration, and management 
              with our intelligent platform built for students, faculty, and administrators.
            </p>
            <div className="hero-buttons">
              {/* <button 
                className="btn-primary" 
                onClick={() => navigate('/login')}
              >
                Start Free Trial
                <span className="btn-icon">🚀</span>
              </button> */}
              <button 
                className="btn-secondary"
                onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
              >
                <span className="btn-icon">📚</span>
                Explore Features
              </button>
            </div>
          </div>
          <div className="hero-visual">
            <div className="floating-card" style={{ transform: `translateY(${scrollY * 0.1}px)` }}>
              <div className="card-header">
                <div className="card-dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <div className="card-title">Dashboard Preview</div>
              </div>
              <div className="card-content">
                <div className="mock-calendar">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) => (
                    <div key={day} className="mock-day">
                      <div className="mock-day-header">{day}</div>
                      {i === 2 && (
                        <div className="mock-exam">
                          <div className="exam-indicator" style={{ backgroundColor: '#667eea' }}></div>
                          <div className="exam-details">
                            <div className="exam-name">Data Structures</div>
                            <div className="exam-time">10:00 AM</div>
                          </div>
                        </div>
                      )}
                      {i === 4 && (
                        <div className="mock-exam">
                          <div className="exam-indicator" style={{ backgroundColor: '#f56565' }}></div>
                          <div className="exam-details">
                            <div className="exam-name">Algorithms</div>
                            <div className="exam-time">2:00 PM</div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="scroll-indicator">
          <div className="mouse">
            <div className="wheel"></div>
          </div>
          <span>Scroll to explore</span>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="section-header">
          <h2 className="section-title">Powerful Features</h2>
          <p className="section-subtitle">
            Everything you need for efficient exam management in one platform
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`feature-card ${activeFeature === index ? 'active' : ''}`}
              onMouseEnter={() => setActiveFeature(index)}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="works-section">
        <div className="section-header">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">
            Simple steps to transform your exam management
          </p>
        </div>

        <div className="steps-container">
          <div className="step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h3>Schedule Exams</h3>
              <p>Faculty creates exams with dates, times, and rooms</p>
            </div>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h3>Student Registration</h3>
              <p>Students register for available exam slots</p>
            </div>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h3>Automatic Notifications</h3>
              <p>Real-time updates for all schedule changes</p>
            </div>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <div className="step-content">
              <h3>Attendance & Analytics</h3>
              <p>Track attendance and generate reports</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="testimonials-section">
        <div className="section-header">
          <h2 className="section-title">What Users Say</h2>
          <p className="section-subtitle">
            Trusted by educational institutions worldwide
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-content">
                <div className="quote-icon">❝</div>
                <p className="testimonial-text">{testimonial.text}</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">{testimonial.avatar}</div>
                <div className="author-info">
                  <div className="author-name">{testimonial.name}</div>
                  <div className="author-role">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Transform Your Exam Management?</h2>
          <p className="cta-subtitle">
            Join hundreds of institutions already using ExamSchedule
          </p>
          <div className="cta-buttons">
            <button 
              className="btn-cta-primary" 
              onClick={() => navigate('/login')}
            >
              Get Started
            </button>
            {/* <button 
              className="btn-cta-secondary"
              onClick={() => navigate('/')}
            >
              Schedule a Demo
            </button> */}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="brand-icon">🏫</span>
            <span className="brand-text">ExamSchedule</span>
            <p className="footer-tagline">
              Modern exam management for modern education
            </p>
          </div>
          
          <div className="footer-links">
            <div className="footer-column">
              <h4>Platform</h4>
              <a href="#features">Features</a>
              <a href="#how-it-works">How It Works</a>
              <a href="#testimonials">Testimonials</a>
              <a href="#pricing">Pricing</a>
            </div>
            <div className="footer-column">
              <h4>Resources</h4>
              <a href="#">Documentation</a>
              <a href="#">API Reference</a>
              <a href="#">Help Center</a>
              <a href="#">Blog</a>
            </div>
            <div className="footer-column">
              <h4>Company</h4>
              <a href="#">About Us</a>
              <a href="#">Careers</a>
              <a href="#">Contact</a>
              <a href="#">Privacy Policy</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© 2025 ExamSchedule Portal. All rights reserved.</p>
          <div className="social-links">
            <a href="#" className="social-link">🐦</a>
            <a href="#" className="social-link">📘</a>
            <a href="#" className="social-link">💼</a>
            <a href="#" className="social-link">📷</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;