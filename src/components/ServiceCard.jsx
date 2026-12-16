import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

/**
 * ServiceCard Component
 * Sleek horizontal module card linking to dynamic route /services/:serviceId.
 *
 * @param {Object} props
 * @param {number|string} props.id - Unique ID of the service for dynamic route matching
 * @param {string} props.title - Title of the service
 * @param {string} props.description - Short summary of the service
 * @param {React.ReactNode} props.icon - Icon element for visual representation
 * @param {string} [props.category] - Optional category label
 * @param {string} [props.code] - Optional module number (e.g. "01")
 * @param {string} [props.badgeColor] - Optional accent class (e.g. "bg-blue", "bg-rose")
 */
function ServiceCard({
  id,
  title,
  description,
  icon,
  category,
  code,
  badgeColor
}) {
  const serviceId = id || 1;

  return (
    <Link to={`/services/${serviceId}`} className="service-card-link-wrapper">
      <article className="service-card-v2">
        <div className="service-card-v2-left">
          {icon && (
            <div className={`service-card-v2-icon ${badgeColor || 'bg-rose'}`}>
              {icon}
            </div>
          )}
          {code && <span className="service-card-v2-num">{code}</span>}
        </div>

        <div className="service-card-v2-body">
          <div className="service-card-v2-header">
            {category && <span className="service-card-v2-cat">{category}</span>}
            <span className="service-card-v2-arrow" aria-hidden="true">
              <ArrowUpRight size={18} />
            </span>
          </div>

          <h3 className="service-card-v2-title">{title}</h3>
          <p className="service-card-v2-desc">{description}</p>

          <span className="service-card-v2-cta">
            Explore Module
          </span>
        </div>
      </article>
    </Link>
  );
}

export default ServiceCard;
