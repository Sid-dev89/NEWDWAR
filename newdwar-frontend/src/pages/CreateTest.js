import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Settings, Clock, BookOpen, Target, Trash2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import '../styles/CreateTest.css';

const CreateTest = () => {
  const { isDarkMode } = useTheme();
  // ... rest of your CreateTest component code
  const [testConfig, setTestConfig] = useState({
    title: '',
    description: '',
    duration: 60,
    subject: 'Mathematics',
    difficulty: 'Medium',
    questionsCount: 20
  });

  const [selectedQuestions, setSelectedQuestions] = useState([]);

  const availableQuestions = [
    { id: 1, text: 'What is the derivative of x²?', subject: 'Mathematics', difficulty: 'Easy', type: 'MCQ', marks: 1 },
    { id: 2, text: 'Calculate the force acting on a 5kg mass with acceleration 2m/s²', subject: 'Physics', difficulty: 'Easy', type: 'MCQ', marks: 1 },
    { id: 3, text: 'Balance the chemical equation: H2 + O2 → H2O', subject: 'Chemistry', difficulty: 'Medium', type: 'MCQ', marks: 1 },
    { id: 4, text: 'Solve the quadratic equation: x² - 5x + 6 = 0', subject: 'Mathematics', difficulty: 'Medium', type: 'Numerical', marks: 2 },
    { id: 5, text: 'Explain Newton\'s laws of motion with examples', subject: 'Physics', difficulty: 'Hard', type: 'Descriptive', marks: 5 },
    { id: 6, text: 'What is the molecular weight of H2SO4?', subject: 'Chemistry', difficulty: 'Easy', type: 'MCQ', marks: 1 },
    { id: 7, text: 'Find the integral of 3x² dx', subject: 'Mathematics', difficulty: 'Medium', type: 'Numerical', marks: 2 },
    { id: 8, text: 'Describe the process of photosynthesis', subject: 'Biology', difficulty: 'Medium', type: 'Descriptive', marks: 3 }
  ];

  const handleConfigChange = (field, value) => {
    setTestConfig(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addQuestion = (question) => {
    if (!selectedQuestions.find(q => q.id === question.id)) {
      setSelectedQuestions(prev => [...prev, question]);
    }
  };

  const removeQuestion = (questionId) => {
    setSelectedQuestions(prev => prev.filter(q => q.id !== questionId));
  };

  const calculateTotalMarks = () => {
    return selectedQuestions.reduce((total, question) => total + question.marks, 0);
  };

  const calculateEstimatedTime = () => {
    return selectedQuestions.reduce((total, question) => {
      const baseTime = question.type === 'MCQ' ? 1 : question.type === 'Numerical' ? 3 : 5;
      return total + baseTime;
    }, 0);
  };

  const createTest = () => {
    if (selectedQuestions.length === 0) {
      alert('Please add at least one question to the test');
      return;
    }
    alert(`Test "${testConfig.title}" created successfully with ${selectedQuestions.length} questions!`);
    // In real app, this would save the test configuration
  };

  return (
    <div className={`create-test ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="create-test-container">
        <motion.header 
          className="create-test-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="header-content">
            <div className="header-title">
              <Settings size={32} />
              <div>
                <h1>Create Custom Test</h1>
                <p>Build personalized tests tailored to your needs</p>
              </div>
            </div>
          </div>
        </motion.header>

        <div className="create-test-content">
          {/* Configuration Panel */}
          <motion.section 
            className="config-panel"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <div className="panel-header">
              <h2>Test Configuration</h2>
            </div>

            <div className="config-form">
              <div className="form-group">
                <label>Test Title</label>
                <input
                  type="text"
                  value={testConfig.title}
                  onChange={(e) => handleConfigChange('title', e.target.value)}
                  placeholder="Enter test title"
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={testConfig.description}
                  onChange={(e) => handleConfigChange('description', e.target.value)}
                  placeholder="Describe the purpose of this test"
                  rows="3"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Duration (minutes)</label>
                  <input
                    type="number"
                    value={testConfig.duration}
                    onChange={(e) => handleConfigChange('duration', parseInt(e.target.value))}
                    min="15"
                    max="180"
                  />
                </div>

                <div className="form-group">
                  <label>Subject</label>
                  <select
                    value={testConfig.subject}
                    onChange={(e) => handleConfigChange('subject', e.target.value)}
                  >
                    <option value="Mathematics">Mathematics</option>
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="Biology">Biology</option>
                    <option value="General Aptitude">General Aptitude</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Difficulty</label>
                  <select
                    value={testConfig.difficulty}
                    onChange={(e) => handleConfigChange('difficulty', e.target.value)}
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                    <option value="Mixed">Mixed</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Questions</label>
                  <input
                    type="number"
                    value={testConfig.questionsCount}
                    onChange={(e) => handleConfigChange('questionsCount', parseInt(e.target.value))}
                    min="5"
                    max="100"
                  />
                </div>
              </div>
            </div>

            {/* Test Summary */}
            <div className="test-summary">
              <h3>Test Summary</h3>
              <div className="summary-stats">
                <div className="stat">
                  <BookOpen size={20} />
                  <span>{selectedQuestions.length} Questions</span>
                </div>
                <div className="stat">
                  <Target size={20} />
                  <span>{calculateTotalMarks()} Total Marks</span>
                </div>
                <div className="stat">
                  <Clock size={20} />
                  <span>~{calculateEstimatedTime()} mins</span>
                </div>
              </div>
            </div>

            <motion.button 
              className="create-btn"
              onClick={createTest}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={selectedQuestions.length === 0}
            >
              Create Test
            </motion.button>
          </motion.section>

          {/* Questions Panel */}
          <motion.section 
            className="questions-panel"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="panel-header">
              <h2>Available Questions</h2>
              <span className="questions-count">{availableQuestions.length} questions available</span>
            </div>

            <div className="questions-list">
              {availableQuestions.map((question, index) => (
                <motion.div
                  key={question.id}
                  className="question-item"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <div className="question-content">
                    <h4>{question.text}</h4>
                    <div className="question-meta">
                      <span className="subject">{question.subject}</span>
                      <span className={`difficulty ${question.difficulty.toLowerCase()}`}>
                        {question.difficulty}
                      </span>
                      <span className="type">{question.type}</span>
                      <span className="marks">{question.marks} mark{question.marks > 1 ? 's' : ''}</span>
                    </div>
                  </div>

                  <motion.button 
                    className="add-btn"
                    onClick={() => addQuestion(question)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    disabled={selectedQuestions.find(q => q.id === question.id)}
                  >
                    <Plus size={18} />
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Selected Questions Panel */}
          <motion.section 
            className="selected-panel"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div className="panel-header">
              <h2>Selected Questions</h2>
              <span className="selected-count">{selectedQuestions.length} selected</span>
            </div>

            <div className="selected-list">
              {selectedQuestions.length > 0 ? (
                selectedQuestions.map((question, index) => (
                  <motion.div
                    key={question.id}
                    className="selected-item"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <div className="question-preview">
                      <span className="question-number">Q{index + 1}</span>
                      <span className="question-text">{question.text}</span>
                    </div>
                    <div className="question-info">
                      <span className="marks">{question.marks}m</span>
                      <motion.button 
                        className="remove-btn"
                        onClick={() => removeQuestion(question.id)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Trash2 size={16} />
                      </motion.button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="empty-state">
                  <BookOpen size={48} />
                  <p>No questions selected yet</p>
                  <span>Add questions from the available list</span>
                </div>
              )}
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
};

export default CreateTest;