import React from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, Trophy, PlusCircle, Info, 
  HelpCircle, TrendingUp, Calendar, Clock, Target 
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import ProgressChart from '../components/ProgressChart';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { isDarkMode } = useTheme();
  const { user } = useAuth();
  const navigate = useNavigate();

  const dashboardOptions = [
    { 
      icon: <BookOpen size={24} />, 
      title: 'Questions', 
      description: 'Practice questions and solutions',
      onClick: () => navigate('/questions'),
      color: '#2962ff'
    },
    { 
      icon: <Trophy size={24} />, 
      title: 'Contest', 
      description: 'Join live competitions',
      onClick: () => navigate('/contest'),
      color: '#ff6d00'
    },
    { 
      icon: <PlusCircle size={24} />, 
      title: 'Create Custom Test', 
      description: 'Build personalized tests',
      onClick: () => navigate('/create-test'),
      color: '#00b4d8'
    },
    { 
      icon: <Info size={24} />, 
      title: 'About Exam', 
      description: 'Exam details and patterns',
      onClick: () => navigate('/exam-info'),
      color: '#4caf50'
    },
    { 
      icon: <HelpCircle size={24} />, 
      title: 'Frequently Asked Questions', 
      description: 'Get your queries resolved',
      onClick: () => navigate('/faq'),
      color: '#9c27b0'
    }
  ];

  const exams = ['GATE', 'ESE', 'UPSC', 'SSC', 'RAILWAY'];

  const stats = [
    { icon: <Target size={20} />, label: 'Tests Taken', value: '12' },
    { icon: <TrendingUp size={20} />, label: 'Accuracy', value: '78%' },
    { icon: <Calendar size={20} />, label: 'Study Streak', value: '15 days' },
    { icon: <Clock size={20} />, label: 'Time Spent', value: '45h' }
  ];

  return (
    <div className={`dashboard ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="dashboard-container">
        {/* Welcome Section */}
        <motion.section 
          className="welcome-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1>Welcome back, {user?.name || 'Student'}!</h1>
          <p>Ready to continue your exam preparation journey?</p>
        </motion.section>

        {/* Stats Grid */}
        <motion.section 
          className="stats-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="stat-card"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="stat-icon">
                  {stat.icon}
                </div>
                <div className="stat-content">
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Main Options Grid */}
        <motion.section 
          className="options-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h2>Quick Access</h2>
          <div className="options-grid">
            {dashboardOptions.map((option, index) => (
              <motion.button
                key={option.title}
                className="option-card"
                onClick={option.onClick}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="option-icon" style={{ color: option.color }}>
                  {option.icon}
                </div>
                <div className="option-content">
                  <h3>{option.title}</h3>
                  <p>{option.description}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.section>

        {/* Progress Charts Section */}
        <motion.section 
          className="progress-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h2>Your Progress</h2>
          <div className="charts-container">
            <ProgressChart />
          </div>
        </motion.section>

        {/* Exams Section */}
        <motion.section 
          className="exams-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <h2>Available Exams</h2>
          <div className="exams-grid">
            {exams.map((exam, index) => (
              <motion.div
                key={exam}
                className="exam-card"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <h3>{exam}</h3>
                <button 
                  className="exam-btn"
                  onClick={() => navigate('/exam-info', { state: { exam } })}
                >
                  Explore
                </button>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Dashboard;