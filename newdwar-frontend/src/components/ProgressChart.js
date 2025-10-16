import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const ProgressChart = () => {
  const { isDarkMode } = useTheme();

  const progressData = [
    { subject: 'Mathematics', progress: 75, color: '#2962ff' },
    { subject: 'Physics', progress: 60, color: '#00b4d8' },
    { subject: 'Chemistry', progress: 45, color: '#ff6d00' },
    { subject: 'General Aptitude', progress: 80, color: '#4caf50' }
  ];

  return (
    <div className="progress-chart">
      <div className="chart-header">
        <TrendingUp size={24} />
        <h3>Subject-wise Progress</h3>
      </div>
      
      <div className="progress-bars">
        {progressData.map((item, index) => (
          <div key={item.subject} className="progress-item">
            <div className="progress-info">
              <span className="subject-name">{item.subject}</span>
              <span className="progress-percent">{item.progress}%</span>
            </div>
            <div className="progress-bar">
              <motion.div 
                className="progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${item.progress}%` }}
                transition={{ delay: index * 0.2, duration: 1 }}
                style={{ backgroundColor: item.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressChart;