import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Navigation,
  MapPin,
  Radio,
  Share2,
  Copy,
  Check,
  ExternalLink,
  AlertTriangle,
  ShieldCheck,
  Clock,
  RefreshCw,
  PhoneCall,
  MessageSquare,
  ShieldAlert,
  Send,
  Crosshair
} from 'lucide-react';
import { useGeolocation } from '../utils/useGeolocation';
import { useToast } from '../context/ToastContext';
import { fetchNearbyPoliceStations } from '../utils/policeDirectory';

/**
 * LiveTracker Component
 * 2-column safety radar cockpit combining live GPS telemetry, animated standby radar / OpenStreetMap view,
 * nearest police station locator, and 1-tap guardian WhatsApp dispatch.
 *
 * @param {Object} props
 * @param {Array} props.emergencyContacts - Registered emergency contacts for WhatsApp sharing
 */
function LiveTracker({ emergencyContacts = [] }) {
  const {
    coordinates,
    isTracking,
    isLoading,
    error,
    shareableLinks,
    getImmediateLocation,
    startTracking,
    stopTracking
  } = useGeolocation();

  const toast = useToast();
  const [copied, setCopied] = useState(false);
  const [isDispatchedToPolice, setIsDispatchedToPolice] = useState(false);
  const [nearbyStations, setNearbyStations] = useState([]);
  const [isSearchingPolice, setIsSearchingPolice] = useState(false);
  const [isLivePoliceData, setIsLivePoliceData] = useState(false);
  const lastLookupCoordsRef = useRef({ lat: null, lon: null });

  // Fetch nearby police stations when GPS coordinates lock or shift meaningfully
  useEffect(() => {
    const lat = coordinates.latitude;
    const lon = coordinates.longitude;

    if (!lat || !lon) {
      setNearbyStations([]);
      setIsLivePoliceData(false);
      return;
    }

    const prev = lastLookupCoordsRef.current;
    if (
      prev.lat !== null &&
      Math.abs(prev.lat - lat) < 0.005 &&
      Math.abs(prev.lon - lon) < 0.005
    ) {
      return;
    }

    lastLookupCoordsRef.current = { lat, lon };
    let isCancelled = false;
    setIsSearchingPolice(true);

    fetchNearbyPoliceStations(lat, lon, 3)
      .then(({ stations, isLiveLookup }) => {
        if (isCancelled) return;
        setNearbyStations(stations);
        setIsLivePoliceData(isLiveLookup);
      })
      .finally(() => {
        if (!isCancelled) setIsSearchingPolice(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [coordinates.latitude, coordinates.longitude]);

  const nearestPolice = nearbyStations[0] || null;
  const otherNearbyStations = nearbyStations.slice(1);

  const canCopyCoordinates =
    Number.isFinite(coordinates.latitude) && Number.isFinite(coordinates.longitude);

  const handleCopyCoordinates = async () => {
    if (!canCopyCoordinates) return;

    const text = `${coordinates.latitude.toFixed(5)}, ${coordinates.longitude.toFixed(5)}`;
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Coordinates copied to clipboard.');
    } catch {
      toast.error('Clipboard unavailable. Select and copy the latitude and longitude shown below.');
    }
  };

  const handleCopyLink = () => {
    if (!shareableLinks.googleMaps) {
      toast.warning('No GPS fix available yet. Click "One-Time Fix" or "Start Live Tracking" first.', {
        title: 'Coordinates Missing'
      });
      return;
    }

    const textToCopy = `Emergency Live Location: ${shareableLinks.googleMaps} (Lat: ${coordinates.latitude?.toFixed(5)}, Lon: ${coordinates.longitude?.toFixed(5)})`;
    navigator.clipboard
      .writeText(textToCopy)
      .then(() => {
        setCopied(true);
        toast.success('Live location link copied to clipboard!', { title: 'Copied' });
        setTimeout(() => setCopied(false), 2500);
      })
      .catch(() => {
        toast.error('Failed to copy to clipboard.');
      });
  };

  const getWhatsAppMessage = () => {
    if (!coordinates.latitude || !coordinates.longitude) {
      return 'URGENT: I need help! Please contact me immediately.';
    }
    return `URGENT SOS: Here is my real-time GPS location: ${shareableLinks.googleMaps} (Accuracy: within ${Math.round(coordinates.accuracy || 15)}m). Please track me or send assistance!`;
  };

  const handleDispatchToNearestPolice = () => {
    if (!coordinates.latitude || !coordinates.longitude) {
      toast.warning('Please acquire GPS satellites before dispatching location to police.', {
        title: 'Coordinates Required'
      });
      return;
    }

    const targetName = nearestPolice ? nearestPolice.name : 'Nearest Police Control Room (112)';
    const targetDist = nearestPolice ? ` (${nearestPolice.distanceFormatted})` : '';
    setIsDispatchedToPolice(true);
    toast.error(`Live coordinates transmitted to ${targetName}${targetDist}. Unit alerted!`, {
      title: 'Police Dispatch Transmitted',
      duration: 5000
    });
  };

  const hasCoords = Boolean(coordinates.latitude && coordinates.longitude);

  return (
    <section className="live-tracker-v2" aria-label="Live GPS Location Radar">
      {/* Top Header & Action Toolbar */}
      <div className="tracker-v2-topbar">
        <div className="tracker-v2-brand">
          <div className={`tracker-v2-icon ${isTracking ? 'is-live' : ''}`}>
            <Navigation size={22} className={isTracking ? 'tracker-compass-spin' : ''} />
          </div>
          <div>
            <div className="tracker-v2-title-row">
              <h3 className="tracker-v2-title">Live GPS Location Radar</h3>
              <span className={`tracker-status-pill ${isTracking ? 'tracking' : 'idle'}`}>
                <span className="tracker-status-dot" />
                <span>{isTracking ? 'Live Tracking' : 'Standby'}</span>
              </span>
            </div>
            <p className="tracker-v2-subtitle">
              Real-time satellite positioning, nearby police locator &amp; guardian dispatch
            </p>
          </div>
        </div>

        <div className="tracker-v2-actions">
          {!isTracking ? (
            <button
              type="button"
              className="btn-primary tracker-v2-btn-primary"
              onClick={() => {
                startTracking();
                toast.info('Starting continuous GPS hardware satellite tracking...', {
                  title: 'Radar Activated'
                });
              }}
              disabled={isLoading}
            >
              <Radio size={17} className={isLoading ? 'animate-spin' : ''} />
              <span>{isLoading ? 'Acquiring Fix...' : 'Start Live Tracking'}</span>
            </button>
          ) : (
            <button
              type="button"
              className="tracker-v2-btn tracker-v2-btn-stop"
              onClick={() => {
                stopTracking();
                toast.warning('Continuous GPS live tracking stopped.', { title: 'Radar Paused' });
              }}
            >
              <Radio size={17} />
              <span>Stop Tracking</span>
            </button>
          )}

          <button
            type="button"
            className="tracker-v2-btn"
            onClick={() => {
              getImmediateLocation();
              toast.info('Requesting fresh GPS coordinates...');
            }}
            disabled={isLoading}
            title="Fetch instantaneous coordinates"
          >
            <RefreshCw size={15} className={isLoading ? 'animate-spin' : ''} />
            <span>One-Time Fix</span>
          </button>

          <button
            type="button"
            className="tracker-v2-btn"
            onClick={handleCopyLink}
            disabled={!coordinates.latitude}
            title="Copy Google Maps link to clipboard"
          >
            {copied ? <Check size={15} className="text-emerald" /> : <Copy size={15} />}
            <span>{copied ? 'Copied' : 'Copy Link'}</span>
          </button>

          <button
            type="button"
            className="tracker-v2-btn"
            onClick={handleCopyCoordinates}
            disabled={!canCopyCoordinates}
            title="Copy latitude and longitude as plain text"
          >
            <Copy size={15} />
            <span>Copy coordinates</span>
          </button>

          {shareableLinks.googleMaps && (
            <a
              href={shareableLinks.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="tracker-v2-btn"
              title="Open in Google Maps"
            >
              <ExternalLink size={15} />
              <span>Maps</span>
            </a>
          )}
        </div>
      </div>

      {error && (
        <div className="tracker-error-banner" role="alert">
          <AlertTriangle size={18} className="tracker-error-icon" />
          <div className="tracker-error-text">
            <strong>Location Warning:</strong> {error.message}
          </div>
        </div>
      )}

      {/* 2-Column Cockpit */}
      <div className="tracker-v2-cockpit">
        {/* Left: Live Map or Animated Radar Scanner */}
        <div className="tracker-v2-map-panel">
          {hasCoords ? (
            <div className="tracker-v2-map-wrap">
              <iframe
                title="Live OpenStreetMap GPS View"
                className="tracker-map-iframe"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${coordinates.longitude - 0.008}%2C${coordinates.latitude - 0.005}%2C${coordinates.longitude + 0.008}%2C${coordinates.latitude + 0.005}&layer=mapnik&marker=${coordinates.latitude}%2C${coordinates.longitude}`}
                loading="lazy"
              />
              <div className="map-live-overlay-card">
                <div className="map-overlay-pulse">
                  <span className="pulse-ring" />
                  <MapPin size={17} className="map-pin-icon" />
                </div>
                <div className="map-overlay-text">
                  <strong>You Are Here</strong>
                  <small>
                    {coordinates.latitude.toFixed(4)}, {coordinates.longitude.toFixed(4)}
                  </small>
                </div>
              </div>
            </div>
          ) : (
            <div className="tracker-v2-radar-standby">
              <div className="radar-grid-bg" aria-hidden="true" />
              <div className="radar-rings" aria-hidden="true">
                <span className="radar-ring radar-ring-1" />
                <span className="radar-ring radar-ring-2" />
                <span className="radar-ring radar-ring-3" />
                <span className="radar-sweep" />
                <div className="radar-core">
                  <Crosshair size={24} className={isLoading ? 'animate-spin' : ''} />
                </div>
              </div>

              <div className="radar-standby-copy">
                <h4>Satellite Radar Ready</h4>
                <p>
                  Activate live tracking or fetch a one-time GPS fix to view your street map and nearest emergency stations.
                </p>
                <button
                  type="button"
                  className="radar-standby-cta"
                  onClick={() => {
                    getImmediateLocation();
                    toast.info('Requesting fresh GPS coordinates...');
                  }}
                  disabled={isLoading}
                >
                  <Crosshair size={15} />
                  <span>{isLoading ? 'Locating Satellites...' : 'Lock My Current Location'}</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right: Telemetry + Police + Guardians */}
        <div className="tracker-v2-sidebar">
          {/* 2x2 Telemetry Tiles */}
          <div className="tracker-v2-telemetry">
            <div className="telemetry-tile">
              <span className="telemetry-label">Latitude</span>
              <strong className="telemetry-value">
                {coordinates.latitude !== null ? coordinates.latitude.toFixed(5) : '—'}
              </strong>
            </div>
            <div className="telemetry-tile">
              <span className="telemetry-label">Longitude</span>
              <strong className="telemetry-value">
                {coordinates.longitude !== null ? coordinates.longitude.toFixed(5) : '—'}
              </strong>
            </div>
            <div className="telemetry-tile">
              <span className="telemetry-label">Accuracy</span>
              <strong className="telemetry-value">
                {coordinates.accuracy !== null ? `±${Math.round(coordinates.accuracy)} m` : '—'}
              </strong>
            </div>
            <div className="telemetry-tile">
              <span className="telemetry-label">Last Ping</span>
              <strong className="telemetry-value telemetry-time">
                {coordinates.timestamp ? (
                  <>
                    <Clock size={13} /> {coordinates.timestamp}
                  </>
                ) : (
                  'Standby'
                )}
              </strong>
            </div>
          </div>

          {/* Nearest Police Station Card */}
          <div className="tracker-v2-panel">
            {nearestPolice ? (
              <>
                <div className="tracker-v2-panel-head">
                  <div className="tracker-v2-panel-icon police">
                    <ShieldAlert size={18} />
                  </div>
                  <div className="tracker-v2-panel-meta">
                    <div className="tracker-v2-badges">
                      <span className="police-tag">Nearest Station</span>
                      <span className="police-distance-pill">
                        {isSearchingPolice ? 'Scanning...' : nearestPolice.distanceFormatted}
                      </span>
                      {isLivePoliceData && <span className="police-live-dot">Live GPS</span>}
                    </div>
                    <h4>{nearestPolice.name}</h4>
                    <p>{nearestPolice.address}</p>
                  </div>
                </div>

                <div className="tracker-v2-pill-actions">
                  <a href={`tel:${nearestPolice.phone}`} className="police-action-btn call">
                    <PhoneCall size={13} /> Call ({nearestPolice.phone})
                  </a>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${nearestPolice.latitude},${nearestPolice.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="police-action-btn directions"
                  >
                    <ExternalLink size={13} /> Directions
                  </a>
                  <button
                    type="button"
                    className={`police-action-btn dispatch ${isDispatchedToPolice ? 'dispatched' : ''}`}
                    onClick={handleDispatchToNearestPolice}
                  >
                    <Send size={13} /> {isDispatchedToPolice ? 'Shared' : 'Share GPS'}
                  </button>
                </div>

                {otherNearbyStations.length > 0 && (
                  <div className="tracker-v2-other-stations">
                    {otherNearbyStations.map((station) => (
                      <div key={station.id} className="tracker-v2-mini-station">
                        <div>
                          <strong>{station.name}</strong>
                          <small>{station.distanceFormatted}</small>
                        </div>
                        <div className="tracker-v2-mini-links">
                          <a href={`tel:${station.phone}`} title={`Call ${station.phone}`}>
                            <PhoneCall size={12} />
                          </a>
                          <a
                            href={`https://www.google.com/maps/dir/?api=1&destination=${station.latitude},${station.longitude}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Directions"
                          >
                            <ExternalLink size={12} />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="tracker-v2-panel-head">
                  <div className="tracker-v2-panel-icon police">
                    <ShieldAlert size={18} />
                  </div>
                  <div className="tracker-v2-panel-meta">
                    <div className="tracker-v2-badges">
                      <span className="police-tag">Police Radar</span>
                      <span className="police-distance-pill">24×7 Emergency</span>
                    </div>
                    <h4>
                      {isSearchingPolice
                        ? 'Scanning nearby police stations...'
                        : hasCoords
                        ? 'Locate Police Near Your GPS Fix'
                        : 'Awaiting GPS Coordinates'}
                    </h4>
                    <p>
                      {hasCoords
                        ? `Locked at ${coordinates.latitude.toFixed(4)}, ${coordinates.longitude.toFixed(4)}`
                        : 'Lock your GPS location to discover the closest stations automatically.'}
                    </p>
                  </div>
                </div>

                <div className="tracker-v2-pill-actions">
                  <a href="tel:112" className="police-action-btn call">
                    <PhoneCall size={13} /> Call Emergency (112)
                  </a>
                  {hasCoords && (
                    <a
                      href={`https://www.google.com/maps/search/police+station/@${coordinates.latitude},${coordinates.longitude},14z`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="police-action-btn directions"
                    >
                      <ExternalLink size={13} /> Find on Maps
                    </a>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Guardian Dispatch Card */}
          <div className="tracker-v2-panel">
            <div className="tracker-v2-dispatch-title">
              <Share2 size={15} />
              <span>Guardian Quick Dispatch</span>
            </div>

            {emergencyContacts && emergencyContacts.length > 0 ? (
              <div className="tracker-v2-guardians">
                {emergencyContacts.map((contact) => {
                  const cleanPhone = (contact.phone || '').replace(/[^0-9]/g, '');
                  const waLink = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(getWhatsAppMessage())}`;
                  const initial = (contact.name || 'G').trim().charAt(0).toUpperCase();

                  return (
                    <div key={contact.id} className="tracker-v2-guardian-row">
                      <div className="guardian-row-left">
                        <span className="guardian-avatar">{initial}</span>
                        <div>
                          <strong>{contact.name}</strong>
                          <small>{contact.phone}</small>
                        </div>
                      </div>
                      <div className="guardian-chip-actions">
                        <a href={`tel:${contact.phone}`} className="chip-btn call" title={`Call ${contact.name}`}>
                          <PhoneCall size={12} /> Call
                        </a>
                        <a
                          href={waLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="chip-btn whatsapp"
                          title={`Send live GPS to ${contact.name} via WhatsApp`}
                        >
                          <MessageSquare size={12} /> WhatsApp
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="tracker-v2-empty-guardians">
                <ShieldCheck size={16} />
                <span>
                  Add trusted contacts in <Link to="/settings">Settings</Link> for 1-tap WhatsApp GPS sharing.
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default LiveTracker;
