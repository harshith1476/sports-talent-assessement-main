import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import SportsCategory from './pages/SportsCategory/SportsCategory';
import Contact from './pages/Contact/Contact';
import About from './pages/About/About';
import PuzzleGames from './pages/PuzzleGames/PuzzleGames';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Dashboard from './pages/Dashboard/Dashboard';
import SAIDashboard from './pages/SAIDashboard/SAIDashboard';
import SAIOfficialDashboard from './pages/Dashboard/SAIOfficialDashboard';
import VideoAssessment from './pages/VideoAssessment/VideoAssessment';
import GestureRecordingPage from './pages/GestureRecording/GestureRecordingPage';
import TrainingRecommendations from './pages/TrainingRecommendations/TrainingRecommendations';
import RegionalAnalytics from './pages/RegionalAnalytics/RegionalAnalytics';
import HelpFAQ from './pages/HelpFAQ/HelpFAQ';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
// import DebugInfo from './components/DebugInfo/DebugInfo';
import './App.css';
import ForgotPassword from './pages/Auth/Forgetpass';

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <div className="App">
            <Header />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/sports-category" element={<SportsCategory />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/about" element={<About />} />
                <Route path="/puzzle-games" element={<PuzzleGames />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/sai-dashboard" element={<SAIDashboard />} />
                <Route path="/sai-official" element={<SAIOfficialDashboard />} />
                <Route path="/video-assessment" element={<VideoAssessment />} />
                <Route path="/gesture-recording" element={<GestureRecordingPage />} />
                <Route path="/training-recommendations" element={<TrainingRecommendations />} />
                <Route path="/regional-analytics" element={<RegionalAnalytics />} />
                <Route path="/help-faq" element={<HelpFAQ />} />
                {/* Catch-all route for 404 errors */}
                <Route path="*" element={
                  <div style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    minHeight: '60vh', 
                    textAlign: 'center',
                    padding: '2rem'
                  }}>
                    <h1 style={{ fontSize: '3rem', color: '#1a365d', marginBottom: '1rem' }}>404</h1>
                    <h2 style={{ color: '#4a5568', marginBottom: '1rem' }}>Page Not Found</h2>
                    <p style={{ color: '#666', marginBottom: '2rem' }}>
                      The page you're looking for doesn't exist or has been moved.
                    </p>
                    <button 
                      onClick={() => window.location.href = '/'}
                      style={{
                        padding: '12px 24px',
                        backgroundColor: '#2b6cb0',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '1rem'
                      }}
                    >
                      Go Home
                    </button>
                  </div>
                } />
              </Routes>
            </main>
            <Footer />
            {/* Debug component - remove in production */}
            {/* {process.env.NODE_ENV === 'development' && <DebugInfo />} */}
          </div>
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
