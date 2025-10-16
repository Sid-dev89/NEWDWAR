import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Users, Calendar, Clock, Award, Star, TrendingUp } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import '../styles/Contest.css';

const Contest = () => {
  const { isDarkMode } = useTheme();
  const [activeTab, setActiveTab] = useState('live');

  const contests = [
    {
      id: 1,
      title: 'Weekly GATE Challenge',
      type: 'live',
      participants: 1247,
      duration: 120,
      prize: 'Premium Subscription',
      startTime: '2024-01-15T10:00:00',
      endTime: '2024-01-15T12:00:00',
      difficulty: 'Medium',
      entryFee: 'Free',
      registered: true
    },
    {
      id: 2,
      title: 'Mathematics Mastery',
      type: 'upcoming',
      participants: 856,
      duration: 90,
      prize: '₹5,000',
      startTime: '2024-01-20T14:00:00',
      endTime: '2024-01-20T15:30:00',
      difficulty: 'Hard',
      entryFee: '₹100',
      registered: false
    },
    {
      id: 3,
      title: 'Physics Olympiad',
      type: 'upcoming',
      participants: 623,
      duration: 180,
      prize: '₹10,000',
      startTime: '2024-01-25T09:00:00',
      endTime: '2024-01-25T12:00:00',
      difficulty: 'Hard',
      entryFee: '₹200',
      registered: true
    },
    {
      id: 4,
      title: 'Quick Aptitude Test',
      type: 'live',
      participants: 1895,
      duration: 45,
      prize: 'Study Materials',
      startTime: '2024-01-15T08:00:00',
      endTime: '2024-01-15T08:45:00',
      difficulty: 'Easy',
      entryFee: 'Free',
      registered: false
    },
    {
      id: 5,
      title: 'Chemistry Championship',
      type: 'completed',
      participants: 934,
      duration: 120,
      prize: '₹7,500',
      startTime: '2024-01-10T11:00:00',
      endTime: '2024-01-10T13:00:00',
      difficulty: 'Medium',
      entryFee: '₹150',
      rank: 45,
      score: 85
    },
    {
      id: 6,
      title: 'Engineering Concepts',
      type: 'completed',
      participants: 1123,
      duration: 150,
      prize: '₹8,000',
      startTime: '2024-01-08T15:00:00',
      endTime: '2024-01-08T17:30:00',
      difficulty: 'Hard',
      entryFee: '₹180',
      rank: 12,
      score: 92
    }
  ];

  const filteredContests = contests.filter(contest => contest.type === activeTab);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTimeRemaining = (startTime) => {
    const now = new Date();
    const start = new Date(startTime);
    const diff = start - now;
    
    if (diff <= 0) return 'Started';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) return `${days}d ${hours}h`;
    return `${hours}h`;
  };

  const joinContest = (contest) => {
    alert(`Joining contest: ${contest.title}`);
    // In real app, this would navigate to contest interface
  };

  const registerContest = (contest) => {
    alert(`Registered for: ${contest.title}`);
    // In real app, this would handle registration
  };

  return (
    <div className={`contest ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="contest-container">
        <motion.header 
          className="contest-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="header-content">
            <div className="header-title">
              <Trophy size={32} />
              <div>
                <h1>Live Contests</h1>
                <p>Compete with aspirants and win exciting prizes</p>
              </div>
            </div>
            <div className="header-stats">
              <div className="stat">
                <TrendingUp size={20} />
                <span>3,245 Active Participants</span>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Tabs */}
        <motion.section 
          className="tabs-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <div className="tabs">
            {[
              { id: 'live', label: 'Live Now', count: 2 },
              { id: 'upcoming', label: 'Upcoming', count: 2 },
              { id: 'completed', label: 'Completed', count: 2 }
            ].map(tab => (
              <button
                key={tab.id}
                className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
                <span className="tab-count">{tab.count}</span>
              </button>
            ))}
          </div>
        </motion.section>

        {/* Contests Grid */}
        <motion.section 
          className="contests-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {filteredContests.map((contest, index) => (
            <motion.div
              key={contest.id}
              className="contest-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="contest-header">
                <div className="contest-title">
                  <h3>{contest.title}</h3>
                  <span className={`difficulty ${contest.difficulty.toLowerCase()}`}>
                    {contest.difficulty}
                  </span>
                </div>
                <div className="contest-prize">
                  <Award size={20} />
                  <span>{contest.prize}</span>
                </div>
              </div>

              <div className="contest-meta">
                <div className="meta-item">
                  <Users size={16} />
                  <span>{contest.participants} participants</span>
                </div>
                <div className="meta-item">
                  <Clock size={16} />
                  <span>{contest.duration} minutes</span>
                </div>
                <div className="meta-item">
                  <Calendar size={16} />
                  <span>{formatDate(contest.startTime)}</span>
                </div>
              </div>

              <div className="contest-schedule">
                <div className="time-slot">
                  <span>Starts: {formatTime(contest.startTime)}</span>
                  <span>Ends: {formatTime(contest.endTime)}</span>
                </div>
                {contest.type !== 'completed' && (
                  <div className="time-remaining">
                    {getTimeRemaining(contest.startTime)}
                  </div>
                )}
              </div>

              {contest.type === 'completed' && (
                <div className="contest-result">
                  <div className="result-item">
                    <span>Your Rank</span>
                    <strong>#{contest.rank}</strong>
                  </div>
                  <div className="result-item">
                    <span>Score</span>
                    <strong>{contest.score}/100</strong>
                  </div>
                  <div className="result-item">
                    <span>Performance</span>
                    <div className="stars">
                      {[1, 2, 3, 4, 5].map(star => (
                        <Star 
                          key={star} 
                          size={16} 
                          fill={star <= Math.ceil(contest.score / 20) ? "#ffd700" : "none"}
                          color="#ffd700"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="contest-actions">
                {contest.type === 'live' && (
                  <motion.button 
                    className="action-btn primary"
                    onClick={() => joinContest(contest)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Join Now
                  </motion.button>
                )}

                {contest.type === 'upcoming' && (
                  <>
                    <div className="entry-fee">
                      Entry: {contest.entryFee}
                    </div>
                    <motion.button 
                      className={`action-btn ${contest.registered ? 'registered' : 'secondary'}`}
                      onClick={() => contest.registered ? null : registerContest(contest)}
                      whileHover={{ scale: contest.registered ? 1 : 1.05 }}
                      whileTap={{ scale: contest.registered ? 1 : 0.95 }}
                    >
                      {contest.registered ? 'Registered' : 'Register Now'}
                    </motion.button>
                  </>
                )}

                {contest.type === 'completed' && (
                  <motion.button 
                    className="action-btn secondary"
                    onClick={() => alert(`Viewing results for: ${contest.title}`)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Results
                  </motion.button>
                )}
              </div>
            </motion.div>
          ))}
        </motion.section>

        {filteredContests.length === 0 && (
          <motion.div 
            className="no-contests"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Trophy size={48} />
            <h3>No contests available</h3>
            <p>Check back later for new contests</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Contest;