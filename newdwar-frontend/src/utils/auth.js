// Utility functions for authentication
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 6;
};

export const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const storeUserData = (userData) => {
  localStorage.setItem('newdwar-user', JSON.stringify(userData));
};

export const getUserData = () => {
  const userData = localStorage.getItem('newdwar-user');
  return userData ? JSON.parse(userData) : null;
};

export const clearUserData = () => {
  localStorage.removeItem('newdwar-user');
};

export const isAuthenticated = () => {
  return !!getUserData();
};