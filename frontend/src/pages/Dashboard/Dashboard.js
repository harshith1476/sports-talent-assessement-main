import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import AthleteDashboard from './AthleteDashboard';
import CoachDashboard from './CoachDashboard';
import SAIOfficialDashboard from './SAIOfficialDashboard';
import './Dashboard.css';

const Dashboard = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      console.log('User not authenticated, redirecting to login');
      navigate('/login');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="dashboard-page">
        <div className="container">
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Loading dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="dashboard-page">
        <div className="container">
          <div className="error-message" style={{ textAlign: 'center', padding: '3rem' }}>
            <h2 style={{ color: '#1a365d', marginBottom: '1rem' }}>Access Denied</h2>
            <p style={{ color: '#666', marginBottom: '2rem' }}>
              Please log in to access your dashboard.
            </p>
            <button 
              onClick={() => navigate('/login')}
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
              Go to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Log user data for debugging
  console.log('Dashboard - User data:', {
    id: user._id,
    userType: user.userType,
    name: user.name,
    email: user.email
  });

  // Route to appropriate dashboard based on user type
  switch (user.userType) {
    case 'athlete':
      return <AthleteDashboard />;
    case 'coach':
      return <CoachDashboard />;
    case 'sai_official':
      // Fallback in case someone accesses /dashboard as SAI official
      return <SAIOfficialDashboard />;
    default:
      console.error('Unknown user type:', user.userType);
      return (
        <div className="dashboard-page">
          <div className="container">
            <div className="error-message">
              <h2>Invalid User Type: {user.userType || 'undefined'}</h2>
              <p>Unable to determine dashboard type for user: {user.userType}</p>
            </div>
          </div>
        </div>
      );
  }
};

export default Dashboard;
