import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">Sports Management Platform</div>
          <h1 className="hero-title">
            Streamline Your Sports Activities
          </h1>
          <p className="hero-subtitle">
            A comprehensive solution for managing training schedules, matches, equipment, and nutrition. 
            Built as a Progressive Web App with offline capabilities for seamless access anywhere.
          </p>
          {user ? (
            <div className="hero-actions">
              <Link to="/tasks" className="btn btn-primary btn-large">
                Manage Tasks
              </Link>
              <Link to="/profile" className="btn btn-secondary btn-large">
                View Profile
              </Link>
            </div>
          ) : (
            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary btn-large">
                Get Started Free
              </Link>
              <Link to="/login" className="btn btn-secondary btn-large">
                Sign In
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Powerful Features</h2>
            <p className="section-subtitle">Everything you need to manage your sports activities efficiently</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-number">01</div>
              <h3>Progressive Web App</h3>
              <p>Install directly on your device and experience native app performance with full offline functionality.</p>
            </div>
            <div className="feature-card">
              <div className="feature-number">02</div>
              <h3>Secure Authentication</h3>
              <p>Enterprise-grade security with local credentials or seamless Google OAuth integration.</p>
            </div>
            <div className="feature-card">
              <div className="feature-number">03</div>
              <h3>Task Management</h3>
              <p>Organize tasks by category, set priorities, track status, and manage deadlines effectively.</p>
            </div>
            <div className="feature-card">
              <div className="feature-number">04</div>
              <h3>Offline Support</h3>
              <p>Access your data and continue working even without an internet connection.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

