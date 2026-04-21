import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import './NotFound.css'

const NotFound = () => {
  const location = useLocation()
  
  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <div className="error-code">404</div>
        <h1>Page Not Found</h1>
        <p>Oops! The page you're looking for doesn't exist.</p>
        <div className="error-details">
          <p>The requested URL <code>{location.pathname}</code> was not found on this server.</p>
          <p>Possible reasons:</p>
          <ul>
            <li>The page may have been moved or deleted</li>
            <li>You may have typed the address incorrectly</li>
            <li>The link you followed might be broken</li>
          </ul>
        </div>
        <div className="not-found-actions">
          <Link to="/" className="home-link">
            🏠 Return to Home
          </Link>
          <button onClick={() => window.history.back()} className="back-link">
            ← Go Back
          </button>
        </div>
      </div>
    </div>
  )
}

export default NotFound