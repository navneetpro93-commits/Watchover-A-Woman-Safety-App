
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, User, Mail, Lock } from 'lucide-react';

/**
 * Signup Page Component
 * Demonstrates:
 * 1. Controlled form inputs with useState
 * 2. Basic form validation (password matching)
 * 3. Navigation redirection to Login
 */
function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedName || !trimmedEmail || !password || !confirmPassword) {
      setMessage('Please fill in all fields.');
      setIsSuccess(false);
      return;
    }

    if (password.length < 6) {
      setMessage('Password must be at least 6 characters long.');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedName || !trimmedEmail || !password || !confirmPassword) {
      setMessage('Please fill in all fields.');
      setIsSuccess(false);
      return;
    }

    if (password !== confirmPassword) {
      setMessage('Passwords do not match. Please try again.');
    if (password.length < 6) {
      setMessage('Password must be at least 6 characters long.');
      setIsSuccess(false);
      return;
    }

    // Get existing registered users
    let existingUsers = [];

    try {
      const stored = localStorage.getItem('watchover_users');
      existingUsers = stored ? JSON.parse(stored) : [];

      if (!Array.isArray(existingUsers)) {
        existingUsers = [];
      }
    } catch {
      existingUsers = [];
    }

    // Check if email already exists
    const alreadyExists = existingUsers.some(
      (u) => u.email && u.email.toLowerCase() === trimmedEmail
    );

    if (alreadyExists) {
      setMessage('An account with this email already exists. Please log in.');
    if (password !== confirmPassword) {
      setMessage('Passwords do not match. Please try again.');
      setIsSuccess(false);
      return;
    }

    // Create new user
    // Load existing registered users from localStorage
    let existingUsers = [];
    try {
      const stored = localStorage.getItem('watchover_users');
      existingUsers = stored ? JSON.parse(stored) : [];
      if (!Array.isArray(existingUsers)) existingUsers = [];
    } catch {
      existingUsers = [];
    }

    // Prevent duplicate registration with the same email
    const alreadyExists = existingUsers.some(
      (u) => u.email && u.email.toLowerCase() === trimmedEmail
    );

    if (alreadyExists) {
      setMessage('An account with this email already exists. Please log in.');
      setIsSuccess(false);
      return;
    }

    const newUser = {
      id: `user_${Date.now()}`,
      name: trimmedName,
      email: trimmedEmail,
      password: password,
      phone: '',
      altPhone: '',
      emergencyContacts: [],
      notifications: true,
      locationPermission: true,
      discreetNotifications: false,
      createdAt: new Date().toISOString()
    };

    const updatedUsers = [...existingUsers, newUser];

    localStorage.setItem('watchover_users', JSON.stringify(updatedUsers));

    localStorage.setItem('watchover_users', JSON.stringify(updatedUsers));

    setMessage('Account created and saved! Redirecting to Login...');
    setIsSuccess(true);

    setTimeout(() => {
      navigate('/login');
    }, 1200);
  };

  return (
    <div className="auth-page page-section">
      <div className="container">
        <div className="auth-card">

          <div className="auth-header text-center">
            <div className="auth-icon">
              <UserPlus size={26} />
            </div>
            <h2>Create an Account</h2>
            <p>Join WatchOver to access safety services</p>
          </div>

          {message && (
            <div className={`auth-alert ${isSuccess ? 'alert-success' : 'alert-error'}`}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">

            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <div className="input-wrapper">
                <User size={18} className="input-icon" />
                <input
                  type="text"
                  id="name"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-wrapper">
                <Mail size={18} className="input-icon" />
                <input
                  type="email"
                  id="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <Lock size={18} className="input-icon" />
                <input
                  type="password"
                  id="password"
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <div className="input-wrapper">
                <Lock size={18} className="input-icon" />
                <input
                  type="password"
                  id="confirmPassword"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-primary auth-submit-btn">
              Sign Up
            </button>

          </form>

          <div className="auth-footer text-center">
            <p>
              Already have an account?{' '}
              <Link to="/login" className="auth-link">
                Log In
              </Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Signup;
