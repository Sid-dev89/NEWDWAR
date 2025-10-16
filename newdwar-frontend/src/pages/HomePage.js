import React from 'react';
import { motion } from 'framer-motion';
import { Play, BookOpen, Award, Users, Target, ArrowRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/HomePage.css';

const HomePage = () => {
  const { isDarkMode } = useTheme();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const features = [
    { icon: <BookOpen size={40} />, title: 'Study Material', desc: 'Comprehensive notes & resources' },
    { icon: <Play size={40} />, title: 'Live Classes', desc: 'Interactive learning sessions' },
    { icon: <Award size={40} />, title: 'Mock Tests', desc: 'Real exam simulation' },
    { icon: <Users size={40} />, title: 'Expert Guidance', desc: 'Learn from top educators' },
    { icon: <Target size={40} />, title: 'Progress Tracking', desc: 'Monitor your performance' }
  ];

  const exams = ['GATE', 'ESE', 'UPSC', 'SSC', 'RAILWAY'];

  return (
    <div className={`homepage theme-animated ${isDarkMode ? 'dark' : 'light'}`}>
      {/* Animated Background */}
      <div className="animated-background">
        <div className="background-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          {[...Array(9)].map((_, i) => (
            <div key={i} className="particle"></div>
          ))}
        </div>
      </div>

      {/* Hero Section */}
      <section className="hero-section">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="hero-title">
            Welcome to <span className="gradient-text">NEWDWAR</span>
          </h1>
          <p className="hero-subtitle">
            Your ultimate preparation platform for competitive exams. 
            Ace GATE, ESE, UPSC, SSC, RAILWAY and more with confidence.
          </p>
          
          <motion.div 
            className="cta-buttons"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            {!isAuthenticated ? (
              <>
                <motion.button 
                  className="cta-button primary"
                  onClick={() => navigate('/signup')}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Get Started Free
                </motion.button>
                <motion.button 
                  className="cta-button secondary"
                  onClick={() => navigate('/signin')}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Sign In
                </motion.button>
              </>
            ) : (
              <motion.button 
                className="cta-button primary1"
                onClick={() => navigate('/dashboard')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Go to Dashboard
              </motion.button>
            )}
          </motion.div>

          <div className="stats-container">
            <div className="stat">
              <span className="stat-number">50K+</span>
              <span className="stat-label">Students</span>
            </div>
            <div className="stat">
              <span className="stat-number">95%</span>
              <span className="stat-label">Success Rate</span>
            </div>
            <div className="stat">
              <span className="stat-number">1000+</span>
              <span className="stat-label">Experts</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Rest of your existing HomePage JSX remains the same */}
      {/* Exams Section */}
      <section className="exams-section">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          Popular Exams
        </motion.h2>
        
        <div className="exams-grid">
          {exams.map((exam, index) => (
            <motion.div
              key={exam}
              className="exam-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
              onClick={() => navigate('/exam-info', { state: { exam } })}
            >
              <h3>{exam}</h3>
              <p>Complete preparation package</p>
              <motion.div 
                className="exam-arrow"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <ArrowRight size={20} />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          Why Choose NEWDWAR?
        </motion.h2>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="feature-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <motion.section 
        className="cta-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="cta-content">
          <h2>Ready to Start Your Journey?</h2>
          <p>Join thousands of successful students who have aced their exams with NEWDWAR</p>
          <motion.button 
            className="cta-button primary2"
            onClick={() => navigate(isAuthenticated ? '/dashboard' : '/signup')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isAuthenticated ? 'Continue Learning' : 'Start Learning Now'}
          </motion.button>
        </div>
      </motion.section>
    </div>
  );
};

export default HomePage;