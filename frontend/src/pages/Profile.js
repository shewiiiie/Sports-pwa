import React from 'react';
import { useAuth } from '../context/AuthContext';
import './Profile.css';

const Profile = () => {
  const { user } = useAuth();

  if (!user) {
    return <div className="loading">Loading profile...</div>;
  }

  return (
    <div className="page-container">
      <div className="profile-container">
        <div className="card profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              {user.avatar ? (
                <img src={user.avatar} alt={user.displayName} />
              ) : (
                <div className="avatar-placeholder">
                  {user.displayName.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <h1>{user.displayName}</h1>
            <p className="profile-email">{user.email}</p>
          </div>

          <div className="profile-stats">
            <div className="stat-card">
              <div className="stat-info">
                <h3>Sports PWA</h3>
                <p>Active User</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-info">
                <h3>PWA Ready</h3>
                <p>Installable App</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-info">
                <h3>Offline Mode</h3>
                <p>Available</p>
              </div>
            </div>
          </div>

          <div className="profile-info">
            <h2>Account Information</h2>
            <div className="info-item">
              <span className="info-label">User ID:</span>
              <span className="info-value">{user.id}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Email:</span>
              <span className="info-value">{user.email}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Display Name:</span>
              <span className="info-value">{user.displayName}</span>
            </div>
          </div>

          <div className="profile-features">
            <h2>Features Available</h2>
            <ul className="features-list">
              <li>Create and manage sports tasks</li>
              <li>Categorize tasks by type</li>
              <li>Set priorities and due dates</li>
              <li>Track task status</li>
              <li>Offline access to cached content</li>
              <li>Install as Progressive Web App</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

