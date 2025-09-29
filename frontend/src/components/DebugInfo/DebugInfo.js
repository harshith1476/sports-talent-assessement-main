import React from 'react';
import axios from 'axios';

const DebugInfo = () => {
  const checkBackendConnection = async () => {
    try {
      console.log('Testing backend connection...');
      const response = await axios.get('/api/health');
      console.log('Backend connection successful:', response.data);
      alert('Backend connection successful!');
    } catch (error) {
      console.error('Backend connection failed:', error);
      alert(`Backend connection failed: ${error.message}`);
    }
  };

  return (
    <div style={{ 
      position: 'fixed', 
      bottom: '20px', 
      right: '20px', 
      background: '#f8f9fa', 
      padding: '1rem', 
      borderRadius: '8px', 
      border: '1px solid #ddd',
      fontSize: '0.8rem',
      maxWidth: '300px',
      zIndex: 1000
    }}>
      <h4 style={{ margin: '0 0 0.5rem 0', color: '#333' }}>Debug Info</h4>
      <div style={{ marginBottom: '0.5rem' }}>
        <strong>API URL:</strong> {process.env.REACT_APP_API_URL || 'Not set'}
      </div>
      <div style={{ marginBottom: '0.5rem' }}>
        <strong>Axios Base:</strong> {axios.defaults.baseURL || 'Not set'}
      </div>
      <div style={{ marginBottom: '0.5rem' }}>
        <strong>Token:</strong> {localStorage.getItem('token') ? 'Present' : 'Not found'}
      </div>
      <div style={{ marginBottom: '0.5rem' }}>
        <strong>Current URL:</strong> {window.location.pathname}
      </div>
      <button 
        onClick={checkBackendConnection}
        style={{
          padding: '4px 8px',
          fontSize: '0.7rem',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Test Backend
      </button>
    </div>
  );
};

export default DebugInfo;
