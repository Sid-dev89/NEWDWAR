import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Mail, Phone, MapPin } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import '../styles/Footer.css';

const Footer = () => {
  const { isDarkMode } = useTheme();

  return (
    <footer className={`footer ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="footer-container">
        <div className="footer-content">
          <motion.div 
            className="footer-section"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="footer-logo">
              <BookOpen size={32} />
              <h3>NEWDWAR</h3>
            </div>
            <p>Your ultimate exam preparation platform for competitive exams like GATE, ESE, UPSC, SSC, and RAILWAY.</p>
          </motion.div>

          <motion.div 
            className="footer-section"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/dashboard">Dashboard</a></li>
              <li><a href="/documentation">Documentation</a></li>
              <li><a href="/exam-info">Exams</a></li>
              <li><a href="/faq">FAQ</a></li>
            </ul>
          </motion.div>

          <motion.div 
            className="footer-section"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <h4>Exams</h4>
            <ul>
              <li><a href="/exam-info?exam=GATE">GATE</a></li>
              <li><a href="/exam-info?exam=ESE">ESE</a></li>
              <li><a href="/exam-info?exam=UPSC">UPSC</a></li>
              <li><a href="/exam-info?exam=SSC">SSC</a></li>
              <li><a href="/exam-info?exam=RAILWAY">RAILWAY</a></li>
            </ul>
          </motion.div>

          <motion.div 
            className="footer-section"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <h4>Contact Info</h4>
            <div className="contact-info">
              <div className="contact-item">
                <Mail size={16} />
                <span>support@newdwar.com</span>
              </div>
              <div className="contact-item">
                <Phone size={16} />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="contact-item">
                <MapPin size={16} />
                <span>New Delhi, India</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 NEWDWAR. All rights reserved.</p>
          <div className="footer-links">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
            <a href="/contact">Contact Us</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;