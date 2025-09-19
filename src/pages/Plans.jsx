// src/pages/Plans.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Plans.css';

export default function Plans() {
  return (
    <div className="plans-container">
      <div className="plans-content">
        <h1 className="plans-title">Choose Your Plan</h1>
        <p className="plans-subtitle">
          Select the perfect plan for your needs. Upgrade or downgrade at any time.
        </p>
        
        <div className="plans-cards-container">
          {/* Free Plan */}
          <div className="plan-card">
            <h2 className="plan-title">Free</h2>
            <div className="plan-price">
              <span className="currency">$</span>0
              <span className="period">/month</span>
            </div>
            <p className="plan-description">
              Perfect for getting started with basic features and limited themes.
            </p>
            <ul className="plan-features">
              <li>Create unlimited posts</li>
              <li>Basic theme selection</li>
              <li>Community support</li>
              <li>Mobile responsive design</li>
            </ul>
            <Link to="/" className="plan-button-link">
              <button className="plan-button free">Continue with Free</button>
            </Link>
          </div>

          {/* Premium Plan */}
          <div className="plan-card premium">
            <div className="premium-badge">Most Popular</div>
            <h2 className="plan-title">Premium</h2>
            <div className="plan-price">
              <span className="currency">$</span>9
              <span className="period">/month</span>
            </div>
            <p className="plan-description">
              Unlock advanced features with custom messages, banners, and detailed analytics.
            </p>
            <ul className="plan-features">
              <li>Everything in Free</li>
              <li>Custom banners & messages</li>
              <li>Premium theme collection</li>
              <li>Advanced analytics dashboard</li>
              <li>Priority customer support</li>
              <li>Custom branding options</li>
            </ul>
            <a href="/payment?plan=premium" className="plan-button-link">
              <button className="plan-button premium">Choose Premium</button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}