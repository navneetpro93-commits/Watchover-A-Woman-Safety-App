import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import LiveTracker from '../components/LiveTracker';
import { useLanguage } from '../utils/useLanguage';
import watchoverLogo from '../assets/watchover_logo_edited.jpg';

/**
 * Home Page Component
 * Multilingual supported via useLanguage hook
 * @param {Object} props
 * @param {Object} props.user - Current authenticated user
 */
function Home({ user }) {
  const { t } = useLanguage();
  const emergencyContacts = user?.emergencyContacts || [];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section text-center">
        <div className="container hero-content">
          <div className="hero-brand-logo-wrapper">
            <img 
              src={watchoverLogo} 
              alt="WatchOver Logo" 
              className="hero-brand-logo" 
              onError={(e) => { e.currentTarget.src = '/watchover_logo_edited.jpg'; }}
            />
          </div>

          <span className="hero-tag">{t.home.heroTag}</span>
          
          <h1 className="hero-title">{t.home.heroTitle}</h1>
          <h2 className="hero-subtitle-text">{t.home.heroSubtitle}</h2>
          
          <p className="hero-description">
            {t.home.heroDescription}
          </p>

          <Link to="/services" className="btn-primary">
            {t.home.exploreServices} <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Live GPS Tracking Section */}
      <section className="page-section home-tracker-section">
        <div className="container">
          <LiveTracker emergencyContacts={emergencyContacts} />
        </div>
      </section>
    </div>
  );
}

export default Home;
