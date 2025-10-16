import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, AlertTriangle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import toast from 'react-hot-toast';

const ExamTimer = ({ duration = 3600, onTimeUp, examName = "Test" }) => {
  const { isDarkMode } = useTheme();
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timer);
          setIsRunning(false);
          onTimeUp?.();
          toast.error(`Time's up for ${examName}!`);
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, onTimeUp, examName]);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimerColor = () => {
    if (timeLeft < 300) return '#f44336'; // Red when less than 5 minutes
    if (timeLeft < 900) return '#ff9800'; // Orange when less than 15 minutes
    return '#4caf50'; // Green otherwise
  };

  const progress = ((duration - timeLeft) / duration) * 100;

  return (
    <motion.div 
      className="exam-timer"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="timer-header">
        <Clock size={20} />
        <h4>Exam Timer - {examName}</h4>
        {timeLeft < 300 && <AlertTriangle size={16} color="#f44336" />}
      </div>

      <div className="timer-display">
        <span 
          className="time"
          style={{ color: getTimerColor() }}
        >
          {formatTime(timeLeft)}
        </span>
      </div>

      <div className="progress-container">
        <div 
          className="progress-bar"
          style={{ backgroundColor: isDarkMode ? '#415a77' : '#e0e0e0' }}
        >
          <motion.div 
            className="progress-fill"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1 }}
            style={{ backgroundColor: getTimerColor() }}
          />
        </div>
      </div>

      <div className="timer-actions">
        <button 
          className={`timer-btn ${isRunning ? 'pause' : 'resume'}`}
          onClick={() => setIsRunning(!isRunning)}
        >
          {isRunning ? 'Pause' : 'Resume'}
        </button>
      </div>
    </motion.div>
  );
};

export default ExamTimer;