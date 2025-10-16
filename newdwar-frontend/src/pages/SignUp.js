import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, User, ArrowLeft } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import '../styles/Auth.css';

const SignUp = () => {
  const { isDarkMode } = useTheme();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    otp: ''
  });
  const [showOtp, setShowOtp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match!');
      setIsLoading(false);
      return;
    }

    if (!showOtp) {
      // Simulate OTP sending
      setTimeout(() => {
        toast.success('OTP sent to your email!');
        setShowOtp(true);
        setIsLoading(false);
      }, 2000);
    } else {
      // Simulate registration verification
      setTimeout(() => {
        if (formData.otp === '123456') { // Demo OTP
          login({
            name: formData.name,
            email: formData.email
          });
          toast.success('Account created successfully!');
          navigate('/dashboard');
        } else {
          toast.error('Invalid OTP! Use 123456 for demo');
        }
        setIsLoading(false);
      }, 2000);
    }
  };

  return (
    <div className={`auth-page ${isDarkMode ? 'dark' : 'light'}`}>
      <motion.div 
        className="auth-container"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Link to="/" className="back-btn">
          <ArrowLeft size={20} />
          Back to Home
        </Link>

        <div className="auth-card">
          <div className="auth-header">
            <h1>Join NEWDWAR</h1>
            <p>Create your account to start your preparation journey</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {!showOtp ? (
              <>
                <div className="input-group">
                  <User size={20} />
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-group">
                  <Mail size={20} />
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-group">
                  <Lock size={20} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Create password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  <button 
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>

                <div className="input-group">
                  <Lock size={20} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    placeholder="Confirm password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </div>

                <motion.button 
                  type="submit"
                  className="auth-button primary"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isLoading}
                >
                  {isLoading ? 'Sending OTP...' : 'Send OTP'}
                </motion.button>
              </>
            ) : (
              <>
                <div className="otp-info">
                  <p>Enter the OTP sent to <strong>{formData.email}</strong></p>
                  <p className="demo-note">Demo OTP: <strong>123456</strong></p>
                </div>

                <div className="input-group">
                  <Lock size={20} />
                  <input
                    type="text"
                    name="otp"
                    placeholder="Enter 6-digit OTP"
                    value={formData.otp}
                    onChange={handleChange}
                    maxLength={6}
                    required
                  />
                </div>

                <div className="auth-actions">
                  <motion.button 
                    type="button"
                    className="auth-button secondary"
                    onClick={() => setShowOtp(false)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Back
                  </motion.button>
                  <motion.button 
                    type="submit"
                    className="auth-button primary"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={isLoading}
                  >
                    {isLoading ? 'Creating Account...' : 'Create Account'}
                  </motion.button>
                </div>
              </>
            )}
          </form>

          <div className="auth-footer">
            <p>
              Already have an account?{' '}
              <Link to="/signin" className="auth-link">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SignUp;