import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Auth.css';
import Translate from '../../components/Translate/Translate';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    userType: 'athlete'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchParams] = useSearchParams();
  const { login } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    const type = searchParams.get('type');
    if (type) {
      setFormData(prev => ({ ...prev, userType: type }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await login(formData.email, formData.password, formData.userType);
    
    if (result.success) {
      // Redirect based on user type
      if (formData.userType === 'sai_official') {
        navigate('/sai-dashboard');
      } else {
        navigate('/dashboard');
      }
    } else {
      setError(result.message);
    }
    
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-container">
          <div className="auth-card">
            <div className="auth-header">
              <h1><Translate>Welcome Back</Translate></h1>
              <p><Translate>Sign in to your account to continue your athletic journey</Translate></p>
            </div>

            {error && (
              <div className="alert alert-error">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label className="form-label"><Translate>User Type</Translate></label>
                <select
                  name="userType"
                  value={formData.userType}
                  onChange={handleChange}
                  className="form-input"
                  required
                >
                  <option value="athlete"><Translate>Athlete / Student</Translate></option>
                  <option value="coach"><Translate>Coach / Trainer</Translate></option>
                  <option value="sai_official"><Translate>SAI Official</Translate></option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label"><Translate>Email Address</Translate></label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  placeholder={"Enter your email"}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label"><Translate>Password</Translate></label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="form-input"
                  placeholder={"Enter your password"}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-full"
                disabled={loading}
              >
                {loading ? (
                  <span>
                    <i className="fas fa-spinner fa-spin"></i> <Translate>Signing In...</Translate>
                  </span>
                ) : (
                  <Translate>Sign In</Translate>
                )}
              </button>
            </form>

            <div className="auth-footer">
              <p>
                <Translate>Don't have an account?</Translate>{' '}
                <Link to="/register" className="auth-link">
                  <Translate>Register here</Translate>
                </Link>
              </p>
              <Link to="/forgot-password" className="auth-link">
                <Translate>Forgot your password?</Translate>
              </Link>
            </div>
          </div>

          <div className="auth-info">
            <h2><Translate>AI-Powered Sports Assessment</Translate></h2>
            <div className="info-features">
              <div className="info-feature">
                <i className="fas fa-video"></i>
                <span><Translate>Video-based fitness assessments</Translate></span>
              </div>
              <div className="info-feature">
                <i className="fas fa-chart-line"></i>
                <span><Translate>Real-time performance analytics</Translate></span>
              </div>
              <div className="info-feature">
                <i className="fas fa-shield-alt"></i>
                <span><Translate>AI-powered cheat detection</Translate></span>
              </div>
              <div className="info-feature">
                <i className="fas fa-trophy"></i>
                <span><Translate>Gamified progress tracking</Translate></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
