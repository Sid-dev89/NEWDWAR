import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, HelpCircle, BookOpen, Users, Settings, Award } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import '../styles/FAQ.css';

const FAQ = () => {
  const { isDarkMode } = useTheme();
  const [activeCategory, setActiveCategory] = useState('general');
  const [searchTerm, setSearchTerm] = useState('');
  const [openItems, setOpenItems] = useState({});

  const categories = [
    { id: 'general', name: 'General', icon: <HelpCircle size={20} /> },
    { id: 'exams', name: 'Exams', icon: <BookOpen size={20} /> },
    { id: 'preparation', name: 'Preparation', icon: <Award size={20} /> },
    { id: 'technical', name: 'Technical', icon: <Settings size={20} /> },
    { id: 'account', name: 'Account', icon: <Users size={20} /> }
  ];

  const faqs = {
    general: [
      {
        question: 'What is NEWDWAR?',
        answer: 'NEWDWAR is a comprehensive exam preparation platform designed to help students prepare for competitive exams like GATE, ESE, UPSC, SSC, and RAILWAY. We provide study materials, mock tests, live classes, and personalized learning experiences.'
      },
      {
        question: 'Is NEWDWAR free to use?',
        answer: 'NEWDWAR offers both free and premium features. Basic access to study materials and some practice tests are free. Premium subscription unlocks advanced features like personalized study plans, live classes, and detailed analytics.'
      },
      {
        question: 'How do I get started?',
        answer: 'Simply create an account, select your target exam, and our platform will guide you through the setup process. You can access study materials, take diagnostic tests, and start your preparation journey immediately.'
      },
      {
        question: 'Can I access NEWDWAR on mobile?',
        answer: 'Yes, NEWDWAR is fully responsive and works seamlessly on all devices including smartphones, tablets, and desktop computers. We also have dedicated mobile apps for better user experience.'
      }
    ],
    exams: [
      {
        question: 'Which exams does NEWDWAR cover?',
        answer: 'We currently cover major competitive exams including GATE, ESE (Engineering Services Examination), UPSC Civil Services, SSC CGL, and Railway Recruitment Board exams. We are continuously adding more exams to our platform.'
      },
      {
        question: 'How updated is the study material?',
        answer: 'Our study materials are regularly updated to match the latest exam patterns and syllabi. We have a dedicated team of subject matter experts who ensure all content is current and relevant.'
      },
      {
        question: 'Are the mock tests similar to actual exams?',
        answer: 'Yes, our mock tests are designed to simulate the actual exam environment with similar question patterns, difficulty levels, and time constraints. This helps students get familiar with the real exam experience.'
      },
      {
        question: 'How many practice questions are available?',
        answer: 'We have a vast question bank with thousands of practice questions across all subjects and difficulty levels. New questions are added regularly to keep the content fresh and challenging.'
      }
    ],
    preparation: [
      {
        question: 'How can I track my progress?',
        answer: 'NEWDWAR provides detailed analytics and progress tracking features. You can monitor your performance in mock tests, track time spent on each subject, and get insights into your strengths and weaknesses.'
      },
      {
        question: 'What is the recommended study plan?',
        answer: 'We offer personalized study plans based on your target exam, available preparation time, and current knowledge level. The study plan adapts as you progress and complete tests.'
      },
      {
        question: 'Can I get doubt support?',
        answer: 'Yes, premium users get access to doubt support from our expert educators. You can ask questions and get detailed explanations within 24 hours.'
      },
      {
        question: 'How effective are the live classes?',
        answer: 'Our live classes are conducted by experienced educators and provide interactive learning experiences. You can ask questions in real-time and participate in discussions with other students.'
      }
    ],
    technical: [
      {
        question: 'What are the system requirements?',
        answer: 'NEWDWAR works on any modern web browser with internet connection. For optimal experience, we recommend Chrome, Firefox, Safari, or Edge with the latest updates.'
      },
      {
        question: 'How do I reset my password?',
        answer: 'Click on "Forgot Password" on the login page, enter your registered email address, and follow the instructions sent to your email to reset your password.'
      },
      {
        question: 'Can I download study materials for offline use?',
        answer: 'Yes, most study materials are available for download in PDF format. However, some interactive content and videos require internet connection.'
      },
      {
        question: 'How do I report a technical issue?',
        answer: 'You can report technical issues through the "Help & Support" section in your dashboard or email us at support@newdwar.com. Our technical team typically responds within 24 hours.'
      }
    ],
    account: [
      {
        question: 'How do I update my profile information?',
        answer: 'Go to your dashboard, click on your profile picture, and select "Edit Profile". You can update your personal information, exam preferences, and notification settings there.'
      },
      {
        question: 'Can I change my target exam?',
        answer: 'Yes, you can change your target exam anytime from your profile settings. However, changing exams may affect your progress tracking and study recommendations.'
      },
      {
        question: 'How do I cancel my subscription?',
        answer: 'You can cancel your premium subscription from the "Billing" section in your account settings. Cancellation will take effect at the end of your current billing cycle.'
      },
      {
        question: 'Is my personal information secure?',
        answer: 'Yes, we take data security seriously. All personal information is encrypted and stored securely. We never share your data with third parties without your consent.'
      }
    ]
  };

  const toggleItem = (index) => {
    setOpenItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const filteredFAQs = faqs[activeCategory].filter(faq =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={`faq ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="faq-container">
        <motion.header 
          className="faq-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="header-content">
            <div className="header-title">
              <HelpCircle size={32} />
              <div>
                <h1>Frequently Asked Questions</h1>
                <p>Find answers to common questions about NEWDWAR</p>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Search and Categories */}
        <motion.section 
          className="faq-controls"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <div className="search-bar">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search FAQs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="category-tabs">
            {categories.map(category => (
              <button
                key={category.id}
                className={`category-tab ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.icon}
                {category.name}
              </button>
            ))}
          </div>
        </motion.section>

        {/* FAQ List */}
        <motion.section 
          className="faq-list"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((faq, index) => (
              <motion.div
                key={index}
                className="faq-item"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <button
                  className="faq-question"
                  onClick={() => toggleItem(index)}
                >
                  <span>{faq.question}</span>
                  <motion.div
                    animate={{ rotate: openItems[index] ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown size={20} />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openItems[index] && (
                    <motion.div
                      className="faq-answer"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))
          ) : (
            <motion.div 
              className="no-results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <HelpCircle size={48} />
              <h3>No results found</h3>
              <p>Try adjusting your search terms or browse different categories</p>
            </motion.div>
          )}
        </motion.section>

        {/* Contact Support */}
        <motion.section 
          className="support-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <div className="support-card">
            <div className="support-content">
              <h3>Still have questions?</h3>
              <p>Can't find the answer you're looking for? Please contact our support team.</p>
            </div>
            <div className="support-actions">
              <button className="support-btn primary">
                Contact Support
              </button>
              <button className="support-btn secondary">
                Send Email
              </button>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default FAQ;