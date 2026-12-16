
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import About from './pages/About';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import SafetyTips from './pages/SafetyTips';
import SafetyKit from './pages/SafetyKit';
import Incidents from './pages/Incidents';
import FakeCall from './pages/FakeCall';
import AudioVault from './pages/AudioVault';
import EmergencyNumbers from './pages/EmergencyNumbers';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';

import SosModal from './components/SosModal';
import { useToast } from './context/ToastContext';

function App() {
  const toast = useToast();

  // Logged-in user
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('watchover_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // SOS modal
  const [isSosOpen, setIsSosOpen] = useState(false);

  // Theme

/**
 * Main Application Component
 * Demonstrates:
 * 1. Global state management for user profile, emergency contacts array & theme preferences
 * 2. Light / Dark mode theme persistence using useEffect & document data-theme
 * 3. Protected Routes for Home, Services, SafetyTips, Profile, and Settings
 */
function App() {
  const toast = useToast();

  // Store logged-in user details in localStorage
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('watchover_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Emergency SOS distress modal state
  const [isSosOpen, setIsSosOpen] = useState(false);

  // Dark mode theme state
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('watchover_theme') === 'dark';
  });

  // Apply theme
  // Apply dark mode theme to root document HTML element whenever state changes
  useEffect(() => {
    if (darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('watchover_theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('watchover_theme', 'light');
    }
  }, [darkMode]);

  const handleToggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  const isAuthenticated = !!user;

  // Login
  // Derived authentication status
  const isAuthenticated = !!user;

  // Handle successful user login
  const handleLogin = (userData) => {
    const activeUser = {
      id: userData.id || `user_${Date.now()}`,
      name: userData.name || 'WatchOver Member',
      email: userData.email || 'user@watchover.org',
      phone: userData.phone || '',
      altPhone: userData.altPhone || '',
      emergencyContacts: Array.isArray(userData.emergencyContacts)
        ? userData.emergencyContacts
        : [],
      notifications: userData.notifications !== undefined
        ? userData.notifications
        : true,
      locationPermission: userData.locationPermission !== undefined
        ? userData.locationPermission
        : true,
      discreetNotifications: userData.discreetNotifications !== undefined
        ? userData.discreetNotifications
        : false,
      avatarImage: userData.avatarImage || '',
      createdAt: userData.createdAt || new Date().toISOString()
    };

    setUser(activeUser);
    localStorage.setItem('watchover_user', JSON.stringify(activeUser));

    toast.success(`Welcome back, ${activeUser.name}! Session authenticated.`, {
      title: 'Login Successful'
    });
  };

  // Update user and save settings
      emergencyContacts: Array.isArray(userData.emergencyContacts) ? userData.emergencyContacts : [],
      notifications: userData.notifications !== undefined ? userData.notifications : true,
      locationPermission: userData.locationPermission !== undefined ? userData.locationPermission : true,
      avatarImage: userData.avatarImage || '',
      createdAt: userData.createdAt || new Date().toISOString()
    };
    setUser(activeUser);
    localStorage.setItem('watchover_user', JSON.stringify(activeUser));
    toast.success(`Welcome back, ${activeUser.name}! Session authenticated.`, { title: 'Login Successful' });
  };

  // Handle profile / settings update (sync both active session and registered user record)
  const handleUpdateUser = (updatedUserData) => {
    setUser(updatedUserData);
    localStorage.setItem('watchover_user', JSON.stringify(updatedUserData));

    try {
      const stored = localStorage.getItem('watchover_users');
      const users = stored ? JSON.parse(stored) : [];

      if (Array.isArray(users)) {
        const updatedList = users.map((u) =>
          u.email &&
          updatedUserData.email &&
          u.email.toLowerCase() === updatedUserData.email.toLowerCase()
            ? { ...u, ...updatedUserData, password: u.password }
            : u
        );

        localStorage.setItem('watchover_users', JSON.stringify(updatedList));
      }
    } catch (err) {
      console.error('Failed to sync updated user:', err);
    }

    toast.info('Personal safety profile and guardian details saved.', {
      title: 'Settings Updated'
    });
  };

  // Logout
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('watchover_user');

    toast.warning('You have signed out of your WatchOver account.', {
      title: 'Logged Out'
    });
      if (Array.isArray(users)) {
        const updatedList = users.map((u) =>
          u.email && updatedUserData.email && u.email.toLowerCase() === updatedUserData.email.toLowerCase()
            ? { ...u, ...updatedUserData, password: u.password }
            : u
        );
        localStorage.setItem('watchover_users', JSON.stringify(updatedList));
      }
    } catch (err) {
      console.error('Failed to sync updated user in localStorage:', err);
    }

    toast.info('Personal safety profile and guardian details saved.', { title: 'Settings Updated' });
  };

  // Handle user logout
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('watchover_user');
    toast.warning('You have signed out of your WatchOver account.', { title: 'Logged Out' });
  };

  return (
    <Router>
      <Navbar
        isAuthenticated={isAuthenticated}
        onLogout={handleLogout}
      <Navbar 
        isAuthenticated={isAuthenticated} 
        onLogout={handleLogout} 
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        onOpenSos={() => setIsSosOpen(true)}
      />

      <main>
        <Routes>

          {/* Public Pages */}
          <Route
            path="/about"
            element={<About isAuthenticated={isAuthenticated} />}
          />

          <Route
            path="/login"
            element={
              isAuthenticated
                ? <Navigate to="/home" replace />
                : <Login onLogin={handleLogin} />
            }
          />

          <Route
            path="/signup"
            element={
              isAuthenticated
                ? <Navigate to="/home" replace />
                : <Signup />
            }
              isAuthenticated ? <Navigate to="/home" replace /> : <Login onLogin={handleLogin} />
            } 
          />

          {/* Protected Pages */}
          <Route
            path="/helpline"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <EmergencyNumbers />
              </ProtectedRoute>
            }
          />

          <Route
            path="/helplines"
            element={<Navigate to="/helpline" replace />}
          />

          <Route
            path="/emergency-numbers"
            element={<Navigate to="/helpline" replace />}
          />

          <Route
            path="/home"
              isAuthenticated ? <Navigate to="/home" replace /> : <Signup />
            } 
          />

          {/* Protected Routes (Require Login to Access Further) */}
          <Route 
            path="/helpline" 
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <EmergencyNumbers />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/helplines" 
            element={<Navigate to="/helpline" replace />} 
          />
          <Route 
            path="/emergency-numbers" 
            element={<Navigate to="/helpline" replace />} 
          />
          <Route 
            path="/home" 
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <Home user={user} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/services"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <Services />
              </ProtectedRoute>
            }
          />

          <Route
            path="/services/:serviceId"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <ServiceDetail />
              </ProtectedRoute>
            }
          />

          <Route
            path="/safety-tips"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <SafetyTips />
              </ProtectedRoute>
            }
          />

          <Route
            path="/safety-kit"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <SafetyKit />
              </ProtectedRoute>
            }
          />

          <Route
            path="/incidents"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <Incidents user={user} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/fake-call"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <FakeCall />
              </ProtectedRoute>
            }
          />

          <Route
            path="/audio-vault"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <AudioVault />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <Profile
                  user={user}
                  onUpdateUser={handleUpdateUser}
                  onLogout={handleLogout}
                />
          <Route 
            path="/safety-kit" 
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <SafetyKit />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/incidents" 
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <Incidents user={user} />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/fake-call" 
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <FakeCall />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/audio-vault" 
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <AudioVault />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <Profile user={user} onUpdateUser={handleUpdateUser} onLogout={handleLogout} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/settings"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <Settings
                  user={user}
                  onUpdateUser={handleUpdateUser}
                <Settings 
                  user={user} 
                  onUpdateUser={handleUpdateUser} 
                  darkMode={darkMode}
                  onToggleDarkMode={handleToggleDarkMode}
                />
              </ProtectedRoute>
            }
          />

          {/* Default Page */}
          <Route
            path="/"
            element={
              <Navigate
                to={isAuthenticated ? '/home' : '/about'}
                replace
              />
            }
          />

          {/* 404 Page */}
          <Route
            path="*"
            element={<NotFound isAuthenticated={isAuthenticated} />}
          {/* Catch-all 404 Fallback Route */}
          <Route 
            path="*" 
            element={<NotFound isAuthenticated={isAuthenticated} />} 
          />

        </Routes>
      </main>

      <Footer />

      <SosModal
        isOpen={isSosOpen}
        onClose={() => setIsSosOpen(false)}
      <SosModal 
        isOpen={isSosOpen} 
        onClose={() => setIsSosOpen(false)} 
        user={user}
      />
    </Router>
  );
}

export default App;
