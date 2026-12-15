import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

/**
 * ServiceCard Component
 * Reusable card for displaying safety modules and connecting to dynamic route /services/:serviceId.
 *
 * @param {Object} props
 * @param {number|string} props.id - Unique ID of the service for dynamic route matching
 * @param {string} props.title - Title of the service
 * @param {string} props.description - Short summary of the service
 * @param {React.ReactNode} props.icon - Icon element for visual representation
 * @param {string} [props.category] - Optional category label
 * @param {string} [props.code] - Optional 2-digit module number (e.g., "01")
 * @param {string} [props.badgeColor] - Optional accent class (e.g., "bg-blue", "bg-rose")
 * @param {number} [props.guidelinesCount] - Optional guideline count for module summary
 */
function ServiceCard({
  id,
  title,
  description,
  icon,
  category,
  code,
  badgeColor,
  guidelinesCount
}) {
  const serviceId = id || 1;

  return (
    <article className="service-card">
      <div className="service-card-top">
        {icon && (
          <div className={`service-card-icon ${badgeColor || ''}`}>
            {icon}
          </div>
        )}
        {(category || code) && (
          <div className="service-card-meta">
            {code && <span className="service-code-pill">#{code}</span>}
            {category && <span className="service-category-pill">{category}</span>}
          </div>
        )}
      </div>

      <h3 className="service-card-title">{title}</h3>
      <p className="service-card-desc">{description}</p>

      <div className="service-card-footer">
        {guidelinesCount ? (
          <span className="service-card-count">
            <CheckCircle2 size={14} /> {guidelinesCount} guidelines
          </span>
        ) : null}
        <Link
          to={`/services/${serviceId}`}
          className="btn-primary service-card-cta"
        >
          Explore Module <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  );
}

export default ServiceCard;
