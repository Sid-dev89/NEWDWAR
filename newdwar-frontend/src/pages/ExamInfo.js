import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, Users, Target, Clock, Award, FileText, Download } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useNavigate, useLocation } from 'react-router-dom';
import '../styles/ExamInfo.css';

const ExamInfo = () => {
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedExam, setSelectedExam] = useState(location.state?.exam || 'GATE');

  const exams = {
    'GATE': {
      name: 'GATE',
      fullName: 'Graduate Aptitude Test in Engineering',
      description: 'GATE is a national-level examination that primarily tests the comprehensive understanding of various undergraduate subjects in engineering and science.',
      conductingBody: 'IITs and IISc',
      website: 'https://gate.iit.ac.in',
      eligibility: 'Bachelor\'s degree in Engineering/Technology or Master\'s degree in relevant science subjects',
      examPattern: [
        { section: 'General Aptitude', questions: 10, marks: 15 },
        { section: 'Engineering Mathematics', questions: 13, marks: 15 },
        { section: 'Subject-specific Questions', questions: 72, marks: 70 }
      ],
      importantDates: [
        { event: 'Notification Release', date: 'August 2024' },
        { event: 'Application Start', date: 'September 2024' },
        { event: 'Application End', date: 'October 2024' },
        { event: 'Admit Card', date: 'January 2025' },
        { event: 'Exam Date', date: 'February 2025' },
        { event: 'Result', date: 'March 2025' }
      ],
      syllabus: ['Engineering Mathematics', 'Technical Subjects as per branch', 'General Aptitude'],
      preparationTips: [
        'Focus on understanding fundamental concepts',
        'Practice previous year papers',
        'Time management during exam',
        'Regular revision of formulas'
      ]
    },
    'ESE': {
      name: 'ESE',
      fullName: 'Engineering Services Examination',
      description: 'ESE is conducted by UPSC for recruitment of engineers in four categories: Civil, Mechanical, Electrical, and Electronics & Telecommunications.',
      conductingBody: 'UPSC',
      website: 'https://upsc.gov.in',
      eligibility: 'Engineering degree from recognized university. Age limit: 21-30 years',
      examPattern: [
        { section: 'Preliminary - Paper I', questions: 100, marks: 200 },
        { section: 'Preliminary - Paper II', questions: 100, marks: 200 },
        { section: 'Mains - Technical Papers', questions: 'Descriptive', marks: 600 },
        { section: 'Personality Test', questions: 'Interview', marks: 200 }
      ],
      importantDates: [
        { event: 'Notification', date: 'September 2024' },
        { event: 'Preliminary Exam', date: 'February 2025' },
        { event: 'Mains Exam', date: 'June 2025' },
        { event: 'Interview', date: 'October 2025' }
      ],
      syllabus: ['Technical Subjects', 'Engineering Aptitude', 'General Studies'],
      preparationTips: [
        'Strong technical knowledge required',
        'Focus on current engineering developments',
        'Practice numerical problems',
        'Develop writing skills for mains'
      ]
    },
    'UPSC': {
      name: 'UPSC',
      fullName: 'Union Public Service Commission - Civil Services',
      description: 'UPSC Civil Services Examination is conducted for recruitment to various civil services of the Government of India including IAS, IPS, IFS, etc.',
      conductingBody: 'UPSC',
      website: 'https://upsc.gov.in',
      eligibility: 'Bachelor\'s degree in any discipline. Age limit: 21-32 years',
      examPattern: [
        { section: 'Preliminary - GS Paper I', questions: 100, marks: 200 },
        { section: 'Preliminary - CSAT', questions: 80, marks: 200 },
        { section: 'Mains - 9 Papers', questions: 'Descriptive', marks: 1750 },
        { section: 'Personality Test', questions: 'Interview', marks: 275 }
      ],
      importantDates: [
        { event: 'Notification', date: 'February 2024' },
        { event: 'Preliminary Exam', date: 'May 2024' },
        { event: 'Mains Exam', date: 'September 2024' },
        { event: 'Interview', date: 'January 2025' }
      ],
      syllabus: ['General Studies', 'Optional Subject', 'Essay', 'Current Affairs'],
      preparationTips: [
        'Comprehensive current affairs preparation',
        'Develop answer writing skills',
        'Choose optional subject wisely',
        'Regular revision is key'
      ]
    },
    'SSC': {
      name: 'SSC',
      fullName: 'Staff Selection Commission - CGL',
      description: 'SSC Combined Graduate Level Examination is conducted for recruitment to various Group B and Group C posts in government ministries and departments.',
      conductingBody: 'Staff Selection Commission',
      website: 'https://ssc.nic.in',
      eligibility: 'Bachelor\'s degree in any discipline. Age limit: 18-32 years',
      examPattern: [
        { section: 'Tier I - Objective', questions: 100, marks: 200 },
        { section: 'Tier II - Objective', questions: 'Multiple Papers', marks: 800 },
        { section: 'Tier III - Descriptive', questions: 'Essay/Letter', marks: 100 },
        { section: 'Tier IV - Skill Test', questions: 'Computer Skill', marks: 'Qualifying' }
      ],
      importantDates: [
        { event: 'Notification', date: 'April 2024' },
        { event: 'Tier I Exam', date: 'July 2024' },
        { event: 'Tier II Exam', date: 'November 2024' },
        { event: 'Final Result', date: 'March 2025' }
      ],
      syllabus: ['Quantitative Aptitude', 'English Language', 'General Awareness', 'Reasoning'],
      preparationTips: [
        'Focus on speed and accuracy',
        'Practice mock tests regularly',
        'Strong vocabulary for English',
        'Current affairs for general awareness'
      ]
    },
    'RAILWAY': {
      name: 'RAILWAY',
      fullName: 'Railway Recruitment Board - NTPC',
      description: 'RRB NTPC examination is conducted for recruitment to various non-technical popular categories in Indian Railways.',
      conductingBody: 'Railway Recruitment Board',
      website: 'https://rrbcdg.gov.in',
      eligibility: 'Bachelor\'s degree in any discipline. Age limit: 18-30 years',
      examPattern: [
        { section: 'CBT 1', questions: 100, marks: 100 },
        { section: 'CBT 2', questions: 120, marks: 120 },
        { section: 'Typing Skill Test', questions: 'Skill Test', marks: 'Qualifying' },
        { section: 'Document Verification', questions: 'Verification', marks: 'Final' }
      ],
      importantDates: [
        { event: 'Notification', date: 'To be announced' },
        { event: 'CBT 1', date: 'To be announced' },
        { event: 'CBT 2', date: 'To be announced' },
        { event: 'Final Result', date: 'To be announced' }
      ],
      syllabus: ['Mathematics', 'General Intelligence', 'General Awareness', 'General Science'],
      preparationTips: [
        'Focus on basic mathematics',
        'Practice reasoning questions',
        'Regular reading of newspapers',
        'Time management in computer-based test'
      ]
    }
  };

  const exam = exams[selectedExam];

  const downloadSyllabus = () => {
    alert(`Downloading ${exam.name} syllabus...`);
    // In real app, this would download PDF
  };

  const startPreparation = () => {
    navigate('/questions', { state: { exam: selectedExam } });
  };

  return (
    <div className={`exam-info ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="exam-info-container">
        {/* Header */}
        <motion.header 
          className="exam-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="header-content">
            <div className="exam-title">
              <BookOpen size={32} />
              <div>
                <h1>{exam.fullName} ({exam.name})</h1>
                <p>{exam.description}</p>
              </div>
            </div>
            <div className="exam-actions">
              <motion.button 
                className="action-btn primary"
                onClick={startPreparation}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Preparation
              </motion.button>
              <motion.button 
                className="action-btn secondary"
                onClick={downloadSyllabus}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download size={18} />
                Syllabus
              </motion.button>
            </div>
          </div>
        </motion.header>

        {/* Exam Selection */}
        <motion.section 
          className="exam-selection"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <div className="exam-buttons">
            {Object.keys(exams).map(examKey => (
              <button
                key={examKey}
                className={`exam-btn ${selectedExam === examKey ? 'active' : ''}`}
                onClick={() => setSelectedExam(examKey)}
              >
                {examKey}
              </button>
            ))}
          </div>
        </motion.section>

        <div className="exam-details-grid">
          {/* Basic Info */}
          <motion.section 
            className="info-card basic-info"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <h2>Basic Information</h2>
            <div className="info-grid">
              <div className="info-item">
                <Target size={20} />
                <div>
                  <span className="label">Conducting Body</span>
                  <span className="value">{exam.conductingBody}</span>
                </div>
              </div>
              <div className="info-item">
                <Users size={20} />
                <div>
                  <span className="label">Eligibility</span>
                  <span className="value">{exam.eligibility}</span>
                </div>
              </div>
              <div className="info-item">
                <Award size={20} />
                <div>
                  <span className="label">Official Website</span>
                  <a href={exam.website} className="value link">{exam.website}</a>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Exam Pattern */}
          <motion.section 
            className="info-card exam-pattern"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <h2>Exam Pattern</h2>
            <div className="pattern-table">
              {exam.examPattern.map((pattern, index) => (
                <div key={index} className="pattern-row">
                  <span className="section">{pattern.section}</span>
                  <span className="questions">{pattern.questions}</span>
                  <span className="marks">{pattern.marks}</span>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Important Dates */}
          <motion.section 
            className="info-card important-dates"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <h2>Important Dates</h2>
            <div className="dates-list">
              {exam.importantDates.map((date, index) => (
                <div key={index} className="date-item">
                  <Calendar size={16} />
                  <span className="event">{date.event}</span>
                  <span className="date">{date.date}</span>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Syllabus */}
          <motion.section 
            className="info-card syllabus"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <h2>Syllabus</h2>
            <div className="syllabus-list">
              {exam.syllabus.map((topic, index) => (
                <div key={index} className="syllabus-item">
                  <FileText size={16} />
                  <span>{topic}</span>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Preparation Tips */}
          <motion.section 
            className="info-card preparation-tips"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <h2>Preparation Tips</h2>
            <div className="tips-list">
              {exam.preparationTips.map((tip, index) => (
                <div key={index} className="tip-item">
                  <div className="tip-number">{index + 1}</div>
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
};

export default ExamInfo;