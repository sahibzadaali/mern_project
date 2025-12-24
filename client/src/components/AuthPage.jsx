import React, { useState } from 'react';
import Login from './Login';
import Register from './Register';

const AuthPage = ({ onLogin }) => {
  const [activeTab, setActiveTab] = useState('login');

  const handleRegisterSuccess = () => {
    setActiveTab('login');
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-tabs">
          <button 
            className={`tab-btn ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => setActiveTab('login')}
          >
            Login
          </button>
          <button 
            className={`tab-btn ${activeTab === 'register' ? 'active' : ''}`}
            onClick={() => setActiveTab('register')}
          >
            Register
          </button>
        </div>

        <div className="auth-content">
          {activeTab === 'login' ? (
            <Login onLogin={onLogin} />
          ) : (
            <Register onSuccess={handleRegisterSuccess} />
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
