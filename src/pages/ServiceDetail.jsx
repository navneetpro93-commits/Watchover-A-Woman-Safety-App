import React, { useState, useEffect } from 'react';
import { useParams, Link, Navigate, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  Check
} from 'lucide-react';
import { SERVICES_CATALOG, getServiceById } from '../utils/servicesData';
import { useLanguage } from '../utils/useLanguage';

/**
 * ServiceDetail Component
 * Handles React Router Dynamic Routing via useParams() for all 8 services (/services/1 - /services/8).
 */
function ServiceDetail() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [checkedItems, setCheckedItems] = useState({});

  const service = getServiceById(serviceId);

  // Reset interactive checklist state whenever the dynamic route changes
  useEffect(() => {
    setCheckedItems({});
  }, [serviceId]);

  const highestServiceId = Math.max(...SERVICES_CATALOG.map((item) => Number(item.id)));
  if (Number(serviceId) > highestServiceId) {
    return <Navigate to={`/services/${SERVICES_CATALOG[0].id}`} replace />;
  }

  if (!service) {
    return (
      <div className="service-detail-page page-section">
        <div className="container">
          <div className="about-feature-card service-not-found-card">
            <div className="feature-icon bg-rose" style={{ margin: '0 auto 16px auto' }}>
              <AlertCircle size={26} />
            </div>
            <h2>Safety Module Not Found</h2>
            <p style={{ margin: '10px auto 22px auto', maxWidth: '500px' }}>
              No safety module exists for route parameter <code>/services/{serviceId}</code>. Choose one of the 8 active WatchOver modules below.
            </p>
            <div className="service-switcher-pills" style={{ justifyContent: 'center', marginBottom: '22px' }}>
              {SERVICES_CATALOG.map((item) => (
                <Link key={item.id} to={`/services/${item.id}`} className="service-switcher-pill">
                  <span>#{item.code}</span> {t.services[item.titleKey] || item.defaultTitle}
                </Link>
              ))}
            </div>
            <Link to="/services" className="btn-primary">
              <ArrowLeft size={16} /> Back to All Services
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const currentIndex = SERVICES_CATALOG.findIndex((item) => item.id === service.id);
  const prevService = currentIndex > 0 ? SERVICES_CATALOG[currentIndex - 1] : null;
  const nextService =
    currentIndex < SERVICES_CATALOG.length - 1 ? SERVICES_CATALOG[currentIndex + 1] : null;

  const localizedTitle = t.services[service.titleKey] || service.defaultTitle;
  const completedCount = service.checklist.filter((_, idx) => checkedItems[idx]).length;

  const toggleChecklistItem = (index) => {
    setCheckedItems((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <div className="service-detail-page page-section">
      <div className="container">
        {/* Top Navigation & Prev/Next Module Controls */}
        <div className="detail-top-bar">
          <button
            type="button"
            onClick={() => navigate('/services')}
            className="btn-secondary-outline detail-back-btn"
          >
            <ArrowLeft size={16} /> Back to All Services
          </button>

          <div className="detail-pager-group">
            {prevService && (
              <Link to={`/services/${prevService.id}`} className="detail-pager-btn">
                <ChevronLeft size={16} /> #{prevService.code}
              </Link>
            )}
            <span className="detail-route-badge">
              Module {service.code} / 0{SERVICES_CATALOG.length}
            </span>
            {nextService && (
              <Link to={`/services/${nextService.id}`} className="detail-pager-btn">
                #{nextService.code} <ChevronRight size={16} />
              </Link>
            )}
          </div>
        </div>

        {/* Hero Header Card */}
        <div className="about-feature-card service-detail-hero">
          <div className="service-detail-hero-top">
            <div className={`feature-icon ${service.badgeColor} service-detail-hero-icon`}>
              {service.getIcon(30)}
            </div>
            <div>
              <div className="service-detail-badges">
                <span className="card-tag">{service.category}</span>
                <span className="service-route-chip">/services/{serviceId}</span>
              </div>
              <h1 className="service-detail-title">{localizedTitle}</h1>
            </div>
          </div>
          <p className="service-detail-tagline">{service.tagline}</p>
        </div>

        {/* Dynamic Details Content Grid */}
        <div className="about-grid-two service-detail-grid">
          {/* Core Safety Guidelines */}
          <div className="about-section-box service-detail-panel">
            <div className="section-box-header" style={{ marginBottom: '20px' }}>
              <div className="feature-icon bg-rose" style={{ width: '42px', height: '42px' }}>
                <ShieldCheck size={22} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.18rem' }}>Core Safety Guidelines</h3>
                <p style={{ fontSize: '0.85rem' }}>Actionable steps for maximum awareness</p>
              </div>
            </div>

            <ul className="service-guidelines-list">
              {service.details.map((item, index) => (
                <li key={index} className="service-guideline-item">
                  <span className="service-guideline-icon">
                    <CheckCircle2 size={18} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Readiness Checklist */}
          <div className="about-section-box service-detail-panel">
            <div className="service-checklist-header">
              <div className="section-box-header">
                <div className="feature-icon bg-blue" style={{ width: '42px', height: '42px' }}>
                  <Sparkles size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.18rem' }}>Readiness Checklist</h3>
                  <p style={{ fontSize: '0.85rem' }}>Tap items to verify before heading out</p>
                </div>
              </div>
              <span className="service-checklist-progress">
                {completedCount}/{service.checklist.length} Ready
              </span>
            </div>

            <div className="service-checklist-items">
              {service.checklist.map((check, index) => {
                const isChecked = !!checkedItems[index];
                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => toggleChecklistItem(index)}
                    className={`service-checklist-btn ${isChecked ? 'checked' : ''}`}
                    aria-pressed={isChecked}
                  >
                    <span className="service-check-box">
                      {isChecked ? <Check size={14} /> : index + 1}
                    </span>
                    <span className="service-check-label">{check}</span>
                  </button>
                );
              })}
            </div>

            {/* Recommended WatchOver Tool */}
            {service.recommendedTool && (
              <div className="service-recommended-tool">
                <div>
                  <span className="card-tag">Recommended Tool</span>
                  <p>{service.recommendedTool.hint}</p>
                </div>
                <Link to={service.recommendedTool.to} className="btn-primary service-tool-link">
                  {service.recommendedTool.label} <ArrowRight size={15} />
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* All 8 Modules Dynamic Route Switcher */}
        <div className="service-switcher-card">
          <div className="service-switcher-header">
            <h3>Explore All 8 Safety Modules</h3>
            <span>Dynamic Routes: /services/1 – /services/8</span>
          </div>
          <div className="service-switcher-pills">
            {SERVICES_CATALOG.map((item) => {
              const isActive = item.id === service.id;
              return (
                <Link
                  key={item.id}
                  to={`/services/${item.id}`}
                  className={`service-switcher-pill ${isActive ? 'active' : ''}`}
                >
                  <span>#{item.code}</span>
                  {t.services[item.titleKey] || item.defaultTitle}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServiceDetail;
