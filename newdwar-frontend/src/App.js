import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Dashboard from './pages/Dashboard';
import Documentation from './pages/Documentation';
import Notifications from './pages/Notifications';
import Questions from './pages/Questions';
import Contest from './pages/Contest';
import CreateTest from './pages/CreateTest';
import ExamInfo from './pages/ExamInfo';
import FAQ from './pages/FAQ';
import { Toaster } from 'react-hot-toast';
import './styles/App.css';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="App">
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/signin" element={<SignIn />} />
                <Route path="/signup" element={<SignUp />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/documentation" element={<Documentation />} />
                <Route path="/notifications" element={<Notifications />} />
                <Route path="/questions" element={<Questions />} />
                <Route path="/contest" element={<Contest />} />
                <Route path="/create-test" element={<CreateTest />} />
                <Route path="/exam-info" element={<ExamInfo />} />
                <Route path="/faq" element={<FAQ />} />
              </Routes>
            </main>
            <Footer />
            <Toaster position="top-right" />
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;