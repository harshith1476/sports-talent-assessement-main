import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import './Dashboard.css';

const SAIOfficialDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [assessments, setAssessments] = useState([
    { _id: '1', title: '100m Sprint Analysis', thumbnailUrl: 'https://via.placeholder.com/150', athlete: { name: 'Rohan Sharma', _id: 'a1' }, sport: 'Athletics', location: { city: 'Delhi', state: 'Delhi' }, status: 'pending' },
    { _id: '2', title: 'Long Jump Technique', thumbnailUrl: 'https://via.placeholder.com/150', athlete: { name: 'Priya Verma', _id: 'a2' }, sport: 'Athletics', location: { city: 'Mumbai', state: 'Maharashtra' }, status: 'pending' },
  ]);
  const [stats, setStats] = useState({ totalAssessments: 1250, pendingReviews: 75, approved: 1100, activeAthletes: 800 });
  const [loading, setLoading] = useState(true);
  const [userLocation, setUserLocation] = useState(null);
  const [filters, setFilters] = useState({
    sport: '',
    category: '',
    status: '',
    radius: 100
  });
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [moderationModal, setModerationModal] = useState(false);
  const [moderationData, setModerationData] = useState({
    status: '',
    notes: ''
  });

  const [registryFilters, setRegistryFilters] = useState({ q: '', state: '', sport: '', level: '' });
  const [searchResults, setSearchResults] = useState({
    users: [
      { _id: 'a1', name: 'Rohan Sharma', email: 'rohan@example.com', state: 'Delhi', specialization: 'Athletics', level: 'National' },
      { _id: 'a2', name: 'Priya Verma', email: 'priya@example.com', state: 'Maharashtra', specialization: 'Athletics', level: 'State' },
    ],
    pagination: { page: 1, pages: 1, total: 2 }
  });
  const [searchLoading, setSearchLoading] = useState(false);
  const [selectedAthlete, setSelectedAthlete] = useState(null);
  const [viewProfileModal, setViewProfileModal] = useState(false);

  // Create axios instance with base URL to avoid double API path
  const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    }
  });

  const fetchNearbyAssessments = useCallback(async () => {
    if (!userLocation) return;
    
    try {
      const params = {
        latitude: userLocation.latitude,
        longitude: userLocation.longitude,
        radius: filters.radius
      };
      
      if (filters.sport) params.sport = filters.sport;
      if (filters.category) params.category = filters.category;
      if (filters.status) params.status = filters.status;

      const response = await api.get('/assessments/nearby', { params });
      setAssessments(response.data.assessments || []);
    } catch (error) {
      console.error('Error fetching nearby assessments:', error);
    }
  }, [userLocation, filters.radius, filters.sport, filters.category, filters.status]);

  useEffect(() => {
    if (user) {
      getCurrentLocation();
      fetchDashboardData();
    }
  }, [user]);

  // Auto-load athlete registry when tab opened
  useEffect(() => {
    if (activeTab === 'registry') {
      handleSearch(1);
    }
  }, [activeTab]);

  useEffect(() => {
    if (userLocation) {
      fetchNearbyAssessments();
    }
  }, [userLocation, fetchNearbyAssessments]);

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          setUserLocation({ latitude: 28.6139, longitude: 77.2090 }); // Delhi default
        }
      );
    }
  };

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Fetch dashboard stats
      const statsRes = await api.get('/dashboard/stats');
      setStats(statsRes.data.stats || {});
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleModerateAssessment = async (assessmentId, status, notes) => {
    try {
      await api.put(`/assessments/${assessmentId}/moderate`, {
        status,
        moderationNotes: notes
      });
      
      setModerationModal(false);
      setSelectedAssessment(null);
      setModerationData({ status: '', notes: '' });
      fetchNearbyAssessments(); // Refresh assessments
      alert(`Assessment ${status} successfully!`);
    } catch (error) {
      console.error('Error moderating assessment:', error);
      alert('Error moderating assessment. Please try again.');
    }
  };

  const renderOverview = () => (
    <div className="overview-content">
      <div className="welcome-section">
        <h2>Welcome, {user?.name}</h2>
        <p>Monitor and moderate sports talent content across your region.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <i className="fas fa-video"></i>
          </div>
          <div className="stat-info">
            <h3>{stats.totalAssessments || assessments.length}</h3>
            <p>Total Assessments</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <i className="fas fa-clock"></i>
          </div>
          <div className="stat-info">
            <h3>{stats.pendingReviews || assessments.filter(v => v.status === 'pending').length}</h3>
            <p>Pending Review</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <i className="fas fa-check-circle"></i>
          </div>
          <div className="stat-info">
            <h3>{stats.approved || assessments.filter(v => v.status === 'approved').length}</h3>
            <p>Approved</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <i className="fas fa-users"></i>
          </div>
          <div className="stat-info">
            <h3>{stats.activeAthletes || new Set(assessments.map(v => v.athlete?._id)).size}</h3>
            <p>Active Athletes</p>
          </div>
        </div>
      </div>

      <div className="recent-activity">
        <h3>Recent Submissions</h3>
        {assessments.filter(v => v.status === 'pending').slice(0, 5).map(assessment => (
          <div key={assessment._id} className="activity-item">
            <div className="activity-thumbnail">
              {assessment.thumbnailUrl ? (
                <img src={assessment.thumbnailUrl} alt="Assessment thumbnail" />
              ) : (
                <div className="thumbnail-placeholder">
                  <i className="fas fa-play"></i>
                </div>
              )}
            </div>
            <div className="activity-info">
              <h4>{assessment.title}</h4>
              <p>by {assessment.athlete?.name} • {assessment.sport}</p>
              <small>{assessment.location?.city}, {assessment.location?.state}</small>
            </div>
            <div className="activity-status">
              <span className="status-badge pending">Pending Review</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAssessmentModeration = () => (
    <div className="moderation-content">
      <div className="moderation-header">
        <h2>Assessment Moderation</h2>
        <div className="filters">
          <select
            value={filters.status}
            onChange={(e) => setFilters({...filters, status: e.target.value})}
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="flagged">Flagged</option>
          </select>
          <select
            value={filters.sport}
            onChange={(e) => setFilters({...filters, sport: e.target.value})}
          >
            <option value="">All Sports</option>
            <option value="athletics">Athletics</option>
            <option value="football">Football</option>
            <option value="cricket">Cricket</option>
            <option value="basketball">Basketball</option>
            <option value="badminton">Badminton</option>
            <option value="swimming">Swimming</option>
            <option value="wrestling">Wrestling</option>
            <option value="boxing">Boxing</option>
          </select>
          <input
            type="number"
            placeholder="Radius (km)"
            value={filters.radius}
            onChange={(e) => setFilters({...filters, radius: e.target.value})}
            min="1"
            max="500"
          />
        </div>
      </div>

      <div className="assessments-grid moderation-grid">
        {assessments.map(assessment => (
          <div key={assessment._id} className="assessment-card moderation-card">
            <div className="assessment-thumbnail">
              {assessment.thumbnailUrl ? (
                <img src={assessment.thumbnailUrl} alt="Assessment thumbnail" />
              ) : (
                <div className="thumbnail-placeholder">
                  <i className="fas fa-play"></i>
                </div>
              )}
              <div className="assessment-duration">
                {Math.floor(assessment.duration / 60)}:{(assessment.duration % 60).toString().padStart(2, '0')}
              </div>
            </div>
            <div className="assessment-details">
              <div className="athlete-info">
                <div className="athlete-avatar">
                  {assessment.athlete?.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h4>{assessment.athlete?.name}</h4>
                  <p className="athlete-type">{assessment.athlete?.userType}</p>
                </div>
              </div>
              <h3 className="assessment-title">{assessment.title}</h3>
              <p className="assessment-meta">{assessment.sport} • {assessment.category} • {assessment.skillLevel}</p>
              <p className="assessment-location">
                <i className="fas fa-map-marker-alt"></i>
                {assessment.location?.city}, {assessment.location?.state}
              </p>
              {assessment.description && (
                <p className="assessment-description">{assessment.description}</p>
              )}
              
              <div className="assessment-stats">
                <span><i className="fas fa-eye"></i> {assessment.views || 0}</span>
                <span><i className="fas fa-heart"></i> {assessment.likeCount || 0}</span>
                <span><i className="fas fa-comment"></i> {assessment.commentCount || 0}</span>
              </div>

              <div className="moderation-info">
                <div className="current-status">
                  <span className={`status-badge ${assessment.status}`}>
                    {assessment.status}
                  </span>
                  <small>Uploaded: {new Date(assessment.createdAt).toLocaleDateString()}</small>
                </div>
                
                {assessment.moderatedBy && (
                  <div className="moderation-history">
                    <small>
                      Moderated by: {assessment.moderatedBy.name} on {new Date(assessment.moderatedAt).toLocaleDateString()}
                    </small>
                    {assessment.moderationNotes && (
                      <p className="moderation-notes">{assessment.moderationNotes}</p>
                    )}
                  </div>
                )}
              </div>

              <div className="moderation-actions">
                <button 
                  className="action-btn approve-btn"
                  onClick={() => {
                    setSelectedAssessment(assessment);
                    setModerationData({ status: 'approved', notes: '' });
                    setModerationModal(true);
                  }}
                  disabled={assessment.status === 'approved'}
                >
                  <i className="fas fa-check"></i>
                  Approve
                </button>
                <button 
                  className="action-btn reject-btn"
                  onClick={() => {
                    setSelectedAssessment(assessment);
                    setModerationData({ status: 'rejected', notes: '' });
                    setModerationModal(true);
                  }}
                  disabled={assessment.status === 'rejected'}
                >
                  <i className="fas fa-times"></i>
                  Reject
                </button>
                <button 
                  className="action-btn flag-btn"
                  onClick={() => {
                    setSelectedAssessment(assessment);
                    setModerationData({ status: 'flagged', notes: '' });
                    setModerationModal(true);
                  }}
                >
                  <i className="fas fa-flag"></i>
                  Flag
                </button>
              </div>

              {assessment.tags && assessment.tags.length > 0 && (
                <div className="assessment-tags">
                  {assessment.tags.map((tag, index) => (
                    <span key={index} className="tag">{tag}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

      const handleSearch = async (page = 1) => {
    setSearchLoading(true);
    try {
      const response = await api.get('/users/search', {
        params: { ...registryFilters, page, userType: 'athlete' }
      });
      setSearchResults(response.data);
    } catch (error) {
      console.error('Error searching athletes:', error);
      toast && toast.error('Failed to load athlete registry.');
    } finally {
      setSearchLoading(false);
    }
  };

    const handleViewProfile = async (athleteId) => {
    try {
      const response = await api.get(`/users/profile/${athleteId}`);
      setSelectedAthlete(response.data.user);
      setViewProfileModal(true);
    } catch (error) {
      console.error('Error fetching athlete profile:', error);
    }
  };

  const renderAthleteRegistry = () => (
    <div className="athlete-registry-content">
      <h2>Athlete Registry</h2>
      <p>Search and manage athlete profiles.</p>
      <div className="registry-filters">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={registryFilters.q}
          onChange={(e) => setRegistryFilters({ ...registryFilters, q: e.target.value })}
        />
        <input
          type="text"
          placeholder="State..."
          value={registryFilters.state}
          onChange={(e) => setRegistryFilters({ ...registryFilters, state: e.target.value })}
        />
        <input
          type="text"
          placeholder="Sport..."
          value={registryFilters.sport}
          onChange={(e) => setRegistryFilters({ ...registryFilters, sport: e.target.value })}
        />
        <select
          value={registryFilters.level}
          onChange={(e) => setRegistryFilters({ ...registryFilters, level: e.target.value })}
        >
          <option value="">All Levels</option>
          <option value="beginner">Beginner</option>
          <option value="district">District</option>
          <option value="state">State</option>
          <option value="national">National</option>
          <option value="international">International</option>
        </select>
        <button onClick={() => handleSearch(1)} disabled={searchLoading}>
          {searchLoading ? 'Searching...' : 'Search'}
        </button>
      </div>

      <div className="registry-results">
        {searchLoading ? (
          <p>Loading...</p>
        ) : (
          <table className="results-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>State</th>
                <th>Sport</th>
                <th>Level</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {searchResults.users.map(athlete => (
                <tr key={athlete._id}>
                  <td>{athlete.name}</td>
                  <td>{athlete.email}</td>
                  <td>{athlete.state}</td>
                  <td>{athlete.sport || athlete.specialization || '-'}</td>
                  <td>{athlete.level}</td>
                  <td>
                    <button onClick={() => handleViewProfile(athlete._id)}>View Profile</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <div className="pagination">
          {searchResults.pagination.page > 1 && (
            <button onClick={() => handleSearch(searchResults.pagination.page - 1)}>Previous</button>
          )}
          <span>Page {searchResults.pagination.page} of {searchResults.pagination.pages}</span>
          {searchResults.pagination.page < searchResults.pagination.pages && (
            <button onClick={() => handleSearch(searchResults.pagination.page + 1)}>Next</button>
          )}
        </div>
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="analytics-content">
      <h2>Regional Analytics</h2>
      
      <div className="analytics-grid">
        <div className="analytics-card">
          <h3>Sport Distribution</h3>
          <div className="chart-placeholder">
            <p>Chart showing sport popularity in the region</p>
          </div>
        </div>
        
        <div className="analytics-card">
          <h3>Monthly Submissions</h3>
          <div className="chart-placeholder">
            <p>Monthly assessment submission trends</p>
          </div>
        </div>
        
        <div className="analytics-card">
          <h3>Top Performing Athletes</h3>
          <div className="leaderboard">
            {assessments
              .sort((a, b) => (b.likeCount || 0) - (a.likeCount || 0))
              .slice(0, 5)
              .map((assessment, index) => (
                <div key={assessment._id} className="leaderboard-item">
                  <span className="rank">#{index + 1}</span>
                  <span className="name">{assessment.athlete?.name}</span>
                  <span className="score">{assessment.likeCount || 0} likes</span>
                </div>
              ))}
          </div>
        </div>
        
        <div className="analytics-card">
          <h3>Regional Coverage</h3>
          <div className="coverage-stats">
            <div className="coverage-item">
              <label>Cities Covered</label>
              <span>{new Set(assessments.map(v => v.location?.city)).size}</span>
            </div>
            <div className="coverage-item">
              <label>States Covered</label>
              <span>{new Set(assessments.map(v => v.location?.state)).size}</span>
            </div>
            <div className="coverage-item">
              <label>Average Distance</label>
              <span>{filters.radius}km</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="profile-content">
      <div className="profile-header">
        <div className="profile-avatar">
          {user?.profileImage ? (
            <img src={user.profileImage} alt="Profile" />
          ) : (
            <div className="avatar-placeholder">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
          )}
        </div>
        <div className="profile-info">
          <h2>{user?.name}</h2>
          <p className="user-type sai-official">SAI Official</p>
          <p>{user?.department}</p>
          <p><i className="fas fa-map-marker-alt"></i> {user?.city}, {user?.state}</p>
        </div>
      </div>

      <div className="profile-details">
        <div className="detail-section">
          <h3>Official Information</h3>
          <div className="detail-grid">
            <div className="detail-item">
              <label>Employee ID</label>
              <span>{user?.employeeId || 'Not specified'}</span>
            </div>
            <div className="detail-item">
              <label>Department</label>
              <span>{user?.department || 'Not specified'}</span>
            </div>
            <div className="detail-item">
              <label>Access Level</label>
              <span className="access-level">{user?.accessLevel || 'basic'}</span>
            </div>
            <div className="detail-item">
              <label>Email</label>
              <span>{user?.email}</span>
            </div>
            <div className="detail-item">
              <label>Phone</label>
              <span>{user?.phone}</span>
            </div>
            <div className="detail-item">
              <label>Specialization</label>
              <span>{user?.specialization}</span>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h3>Moderation Statistics</h3>
          <div className="moderation-stats">
            <div className="stat-item">
              <label>Assessments Reviewed</label>
              <span>{assessments.filter(v => v.moderatedBy?._id === user?.id).length}</span>
            </div>
            <div className="stat-item">
              <label>Approved</label>
              <span>{assessments.filter(v => v.moderatedBy?._id === user?.id && v.status === 'approved').length}</span>
            </div>
            <div className="stat-item">
              <label>Rejected</label>
              <span>{assessments.filter(v => v.moderatedBy?._id === user?.id && v.status === 'rejected').length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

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

  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="dashboard-layout">
          <nav className="dashboard-nav">
            <div className="nav-header">
              <h2>SAI Official Dashboard</h2>
            </div>
            <ul className="nav-menu">
              <li>
                <button
                  className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
                  onClick={() => setActiveTab('overview')}
                >
                  <i className="fas fa-tachometer-alt"></i>
                  Overview
                </button>
              </li>
              <li>
                <button
                  className={`nav-item ${activeTab === 'moderation' ? 'active' : ''}`}
                  onClick={() => setActiveTab('moderation')}
                >
                  <i className="fas fa-shield-alt"></i>
                  Assessment Moderation
                </button>
              </li>
              <li>
                <button
                  className={`nav-item ${activeTab === 'analytics' ? 'active' : ''}`}
                  onClick={() => setActiveTab('analytics')}
                >
                  <i className="fas fa-chart-bar"></i>
                  Analytics
                </button>
              </li>
              <li>
                <button
                  className={`nav-item ${activeTab === 'registry' ? 'active' : ''}`}
                  onClick={() => setActiveTab('registry')}
                >
                  <i className="fas fa-users"></i>
                  Athlete Registry
                </button>
              </li>
              <li>
                <button
                  className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
                  onClick={() => setActiveTab('profile')}
                >
                  <i className="fas fa-user"></i>
                  Profile
                </button>
              </li>
            </ul>
          </nav>

          <main className="dashboard-content">
            {activeTab === 'overview' && renderOverview()}
            {activeTab === 'moderation' && renderAssessmentModeration()}
            {activeTab === 'analytics' && renderAnalytics()}
            {activeTab === 'registry' && renderAthleteRegistry()}
            {activeTab === 'profile' && renderProfile()}
          </main>
        </div>
      </div>

      {/* Athlete Profile Modal */}
      {viewProfileModal && selectedAthlete && (
        <div className="modal-overlay">
          <div className="modal profile-modal">
            <div className="modal-header">
              <h3>{selectedAthlete.name}'s Profile</h3>
              <button className="close-btn" onClick={() => setViewProfileModal(false)}><i className="fas fa-times"></i></button>
            </div>
            <div className="modal-body">
              <p><strong>Email:</strong> {selectedAthlete.email}</p>
              <p><strong>State:</strong> {selectedAthlete.state}</p>
              <p><strong>Sport:</strong> {selectedAthlete.specialization}</p>
              <p><strong>Level:</strong> {selectedAthlete.level}</p>
              {/* Add more details as needed */}
            </div>
          </div>
        </div>
      )}

      {/* Moderation Modal */}
      {moderationModal && selectedAssessment && (
        <div className="modal-overlay">
          <div className="modal moderation-modal">
            <div className="modal-header">
              <h3>Moderate Assessment</h3>
              <button 
                className="close-btn"
                onClick={() => setModerationModal(false)}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="modal-body">
              <div className="assessment-info">
                <h4>{selectedAssessment.title}</h4>
                <p>by {selectedAssessment.athlete?.name}</p>
                <p>{selectedAssessment.sport} • {selectedAssessment.category}</p>
              </div>
              
              <div className="moderation-form">
                <div className="form-group">
                  <label>Action</label>
                  <select
                    value={moderationData.status}
                    onChange={(e) => setModerationData({...moderationData, status: e.target.value})}
                  >
                    <option value="">Select Action</option>
                    <option value="approved">Approve</option>
                    <option value="rejected">Reject</option>
                    <option value="flagged">Flag for Review</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Notes (Optional)</label>
                  <textarea
                    value={moderationData.notes}
                    onChange={(e) => setModerationData({...moderationData, notes: e.target.value})}
                    placeholder="Add moderation notes..."
                    rows="3"
                  />
                </div>
              </div>
              
              <div className="modal-actions">
                <button 
                  className="btn btn-secondary"
                  onClick={() => setModerationModal(false)}
                >
                  Cancel
                </button>
                <button 
                  className="btn btn-primary"
                  onClick={() => handleModerateAssessment(selectedAssessment._id, moderationData.status, moderationData.notes)}
                  disabled={!moderationData.status}
                >
                  Confirm Action
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SAIOfficialDashboard;