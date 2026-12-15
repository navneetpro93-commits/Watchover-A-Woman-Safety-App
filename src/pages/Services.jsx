import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle,
  PhoneCall,
  ArrowRight,
  Mic,
  Search,
  ShieldCheck,
  Phone,
  BriefcaseMedical,
  X
} from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import { useLanguage } from '../utils/useLanguage';
import { SERVICES_CATALOG } from '../utils/servicesData';

/**
 * Services Page Component
 * Clean editorial header, filter/search bar, spacious 2-column horizontal module cards,
 * rapid-response safety tools, and awareness summary.
 */
function Services() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filterTabs = [
    { id: 'all', label: `All Modules (${SERVICES_CATALOG.length})` },
    {
      id: 'transit',
      label: `Transit & Public (${SERVICES_CATALOG.filter((s) => s.filterGroup === 'transit').length})`
    },
    {
      id: 'digital',
      label: `Digital & Legal (${SERVICES_CATALOG.filter((s) => s.filterGroup === 'digital').length})`
    },
    {
      id: 'crisis',
      label: `Crisis & Home (${SERVICES_CATALOG.filter((s) => s.filterGroup === 'crisis').length})`
    }
  ];

  const localizedServices = useMemo(() => {
    return SERVICES_CATALOG.map((service) => ({
      ...service,
      title: t.services[service.titleKey] || service.defaultTitle,
      description: t.services[service.descKey] || service.tagline,
      icon: service.getIcon(24)
    }));
  }, [t]);

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return localizedServices.filter((service) => {
      const matchesFilter = activeFilter === 'all' || service.filterGroup === activeFilter;
      const matchesQuery =
        !query ||
        service.title.toLowerCase().includes(query) ||
        service.description.toLowerCase().includes(query) ||
        service.category.toLowerCase().includes(query);
      return matchesFilter && matchesQuery;
    });
  }, [localizedServices, activeFilter, searchQuery]);

  return (
    <div className="services-page">
      {/* Sleek Editorial Header */}
      <section className="services-hero-v2">
        <div className="container services-container">
          <div className="services-hero-v2-inner">
            <div className="services-hero-v2-copy">
              <span className="services-eyebrow">
                <ShieldCheck size={14} /> Safety Awareness Suite
              </span>
              <h1 className="services-hero-title">{t.services.title}</h1>
              <p className="services-hero-subtitle">{t.services.subtitle}</p>
            </div>

            <div className="services-hero-quickbar">
              <div className="services-quick-chip">
                <span className="quick-chip-dot" />
                <span><strong>8</strong> Interactive Modules</span>
              </div>
              <Link to="/helpline" className="services-quick-chip services-quick-chip-link">
                <Phone size={14} />
                <span>Helplines: <strong>112 • 1091</strong></span>
                <ArrowRight size={13} />
              </Link>
              <Link to="/safety-kit" className="services-quick-chip services-quick-chip-link">
                <BriefcaseMedical size={14} />
                <span>Safety Kit</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="container services-container services-main-content">
        {/* Filter & Search Bar */}
        <div className="services-toolbar">
          <div className="services-filter-pills" role="tablist" aria-label="Filter safety modules">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === tab.id}
                className={`services-filter-pill ${activeFilter === tab.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="services-search-wrap">
            <Search size={16} className="services-search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search safety modules..."
              className="services-search-input"
              aria-label="Search safety services"
            />
            {searchQuery && (
              <button
                type="button"
                className="services-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* 8-Service Spacious 2-Column Horizontal Cards Grid */}
        {filteredServices.length > 0 ? (
          <div className="services-grid-v2">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                id={service.id}
                code={service.code}
                category={service.category}
                badgeColor={service.badgeColor}
                title={service.title}
                description={service.description}
                icon={service.icon}
              />
            ))}
          </div>
        ) : (
          <div className="services-empty-state">
            <p>No safety modules match &ldquo;{searchQuery}&rdquo;.</p>
            <button
              type="button"
              className="btn-secondary-outline"
              onClick={() => {
                setActiveFilter('all');
                setSearchQuery('');
              }}
            >
              Show All 8 Modules
            </button>
          </div>
        )}

        {/* Rapid-Response Tools Section */}
        <div className="services-section-heading">
          <h2>Rapid Response Tools</h2>
          <p>Instant interactive tools designed for real-world emergencies and discreet documentation.</p>
        </div>

        <div className="services-tools-grid">
          <div className="fake-call-banner-card">
            <div className="fake-call-banner-left">
              <div className="fake-call-banner-icon">
                <PhoneCall size={24} />
              </div>
              <div>
                <span className="card-tag">Escape &amp; De-escalation Simulator</span>
                <h3 className="fake-call-banner-title">Fake Incoming Call</h3>
                <p className="fake-call-banner-desc">
                  Trigger a realistic incoming call from &ldquo;Dad&rdquo;, &ldquo;Mom&rdquo;, or &ldquo;Inspector Sharma&rdquo; with native audio to exit uncomfortable situations safely.
                </p>
              </div>
            </div>
            <Link to="/fake-call" className="btn-primary fake-call-launch-btn">
              Launch Simulator <ArrowRight size={16} />
            </Link>
          </div>

          <div className="fake-call-banner-card audio-vault-banner-card">
            <div className="fake-call-banner-left">
              <div className="fake-call-banner-icon audio-vault-banner-icon">
                <Mic size={24} />
              </div>
              <div>
                <span className="card-tag">Legal &amp; Evidence Recording</span>
                <h3 className="fake-call-banner-title">Stealth Audio Evidence Vault</h3>
                <p className="fake-call-banner-desc">
                  Discreetly record ambient audio evidence with live waveform visualizer and blacked-out stealth mode. Saved locally with instant .webm export.
                </p>
              </div>
            </div>
            <Link to="/audio-vault" className="btn-primary fake-call-launch-btn">
              Open Audio Vault <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Why Awareness Matters Informational Card */}
        <div className="services-awareness-card">
          <div className="services-awareness-top">
            <div className="services-awareness-header">
              <div className="services-awareness-icon-box">
                <CheckCircle size={22} />
              </div>
              <h2 className="services-awareness-title">{t.services.whyMattersTitle}</h2>
            </div>
            <div className="services-awareness-links">
              <Link to="/safety-tips" className="btn-secondary-outline services-awareness-btn">
                Personal Safety Tips <ArrowRight size={15} />
              </Link>
            </div>
          </div>
          <p className="services-awareness-text">{t.services.whyMattersText}</p>
        </div>
      </div>
    </div>
  );
}

export default Services;
