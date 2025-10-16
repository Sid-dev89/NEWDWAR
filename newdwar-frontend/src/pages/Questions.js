import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Filter, Search, Clock, Target, BarChart3 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import '../styles/Questions.css';

const Questions = () => {
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const subjects = ['Mathematics', 'Physics', 'Chemistry', 'General Aptitude', 'Engineering'];
  const difficulties = ['Easy', 'Medium', 'Hard'];

  const questionSets = [
    {
      id: 1,
      title: 'Algebra Practice Set',
      subject: 'Mathematics',
      difficulty: 'Medium',
      questions: 25,
      time: 45,
      completed: 15,
      progress: 60,
      description: 'Practice problems covering algebraic expressions and equations'
    },
    {
      id: 2,
      title: 'Mechanics Fundamentals',
      subject: 'Physics',
      difficulty: 'Easy',
      questions: 20,
      time: 30,
      completed: 20,
      progress: 100,
      description: 'Basic mechanics concepts and problem solving'
    },
    {
      id: 3,
      title: 'Organic Chemistry Reactions',
      subject: 'Chemistry',
      difficulty: 'Hard',
      questions: 30,
      time: 60,
      completed: 8,
      progress: 27,
      description: 'Advanced organic chemistry reactions and mechanisms'
    },
    {
      id: 4,
      title: 'Logical Reasoning',
      subject: 'General Aptitude',
      difficulty: 'Medium',
      questions: 15,
      time: 25,
      completed: 15,
      progress: 100,
      description: 'Pattern recognition and logical thinking exercises'
    },
    {
      id: 5,
      title: 'Thermodynamics Problems',
      subject: 'Engineering',
      difficulty: 'Hard',
      questions: 18,
      time: 40,
      completed: 5,
      progress: 28,
      description: 'Thermodynamics principles and applications'
    },
    {
      id: 6,
      title: 'Calculus Derivatives',
      subject: 'Mathematics',
      difficulty: 'Medium',
      questions: 22,
      time: 35,
      completed: 0,
      progress: 0,
      description: 'Differential calculus problems and solutions'
    }
  ];

  const filteredSets = questionSets.filter(set => {
    const matchesSubject = selectedSubject === 'all' || set.subject === selectedSubject;
    const matchesDifficulty = selectedDifficulty === 'all' || set.difficulty === selectedDifficulty;
    const matchesSearch = set.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         set.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSubject && matchesDifficulty && matchesSearch;
  });

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return '#4caf50';
      case 'Medium': return '#ff9800';
      case 'Hard': return '#f44336';
      default: return '#9e9e9e';
    }
  };

  const startPractice = (set) => {
    alert(`Starting practice: ${set.title}`);
    // In real app, this would navigate to practice session
  };

  return (
    <div className={`questions ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="questions-container">
        <motion.header 
          className="questions-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="header-content">
            <div className="header-title">
              <BookOpen size={32} />
              <div>
                <h1>Practice Questions</h1>
                <p>Enhance your skills with curated question sets</p>
              </div>
            </div>
            <div className="header-stats">
              <div className="stat">
                <Target size={20} />
                <span>{questionSets.reduce((acc, set) => acc + set.questions, 0)} Questions</span>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Filters and Search */}
        <motion.section 
          className="filters-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <div className="search-bar">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search question sets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filters">
            <div className="filter-group">
              <Filter size={18} />
              <span>Subject:</span>
              <select 
                value={selectedSubject} 
                onChange={(e) => setSelectedSubject(e.target.value)}
              >
                <option value="all">All Subjects</option>
                {subjects.map(subject => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <span>Difficulty:</span>
              <select 
                value={selectedDifficulty} 
                onChange={(e) => setSelectedDifficulty(e.target.value)}
              >
                <option value="all">All Levels</option>
                {difficulties.map(difficulty => (
                  <option key={difficulty} value={difficulty}>{difficulty}</option>
                ))}
              </select>
            </div>
          </div>
        </motion.section>

        {/* Question Sets Grid */}
        <motion.section 
          className="question-sets-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {filteredSets.map((set, index) => (
            <motion.div
              key={set.id}
              className="question-set-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="set-header">
                <h3>{set.title}</h3>
                <span 
                  className="difficulty-badge"
                  style={{ backgroundColor: getDifficultyColor(set.difficulty) }}
                >
                  {set.difficulty}
                </span>
              </div>

              <div className="set-meta">
                <div className="meta-item">
                  <BookOpen size={16} />
                  <span>{set.questions} questions</span>
                </div>
                <div className="meta-item">
                  <Clock size={16} />
                  <span>{set.time} mins</span>
                </div>
                <div className="meta-item">
                  <BarChart3 size={16} />
                  <span>{set.subject}</span>
                </div>
              </div>

              <p className="set-description">{set.description}</p>

              <div className="progress-section">
                <div className="progress-header">
                  <span>Progress</span>
                  <span>{set.progress}%</span>
                </div>
                <div className="progress-bar">
                  <motion.div 
                    className="progress-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${set.progress}%` }}
                    transition={{ duration: 1, delay: index * 0.2 }}
                    style={{ backgroundColor: getDifficultyColor(set.difficulty) }}
                  />
                </div>
              </div>

              <div className="set-actions">
                <motion.button 
                  className="practice-btn"
                  onClick={() => startPractice(set)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {set.progress === 0 ? 'Start Practice' : 
                   set.progress === 100 ? 'Review' : 'Continue'}
                </motion.button>
                <button className="details-btn">
                  Details
                </button>
              </div>
            </motion.div>
          ))}
        </motion.section>

        {filteredSets.length === 0 && (
          <motion.div 
            className="no-results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <BookOpen size={48} />
            <h3>No question sets found</h3>
            <p>Try adjusting your search or filter criteria</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Questions;