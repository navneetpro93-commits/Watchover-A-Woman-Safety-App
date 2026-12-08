import React, { useState, useEffect, useRef } from 'react';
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
  Compass, 
  RefreshCw,
  PhoneCall,
  MessageSquare,
  ShieldAlert,
  Send
} from 'lucide-react';
import { useGeolocation } from '../utils/useGeolocation';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../utils/useLanguage';
import { getRankedPoliceStations, fetchNearbyPoliceStations } from '../utils/policeDirectory';

/**
 * LiveTracker Component (Step 2 of Live GPS Tracking)
 * Demonstrates Syllabus Topics:
 * - Lectures 25-36: Web APIs & Event Handlers (Clipboard API, Geolocation API)
 * - Lectures 49-60: React Component State, Conditional Rendering, Props & Hooks
 * - Lectures 61-72: Custom Hooks Consumption (useGeolocation, useToast, useLanguage)
 * - Lectures 85-90: Async States (Pulsing Radar, Loading Spinners, Defensive Error Handling, WhatsApp Emergency Sharing)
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
    permissionStatus,
    shareableLinks,
    getImmediateLocation,
    startTracking,
    stopTracking
  } = useGeolocation();

  const toast = useToast();
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [isDispatchedToPolice, setIsDispatchedToPolice] = useState(false);
  const [nearbyStations, setNearbyStations] = useState([]);
  const [isSearchingPolice, setIsSearchingPolice] = useState(false);
  const [isLivePoliceData, setIsLivePoliceData] = useState(false);
  const lastLookupCoordsRef = useRef({ lat: null, lon: null });

  // Fetch real nearby general-purpose police stations when GPS coordinates lock or shift
  useEffect(() => {
    const lat = coordinates.latitude;
    const lon = coordinates.longitude;

    if (!lat || !lon) {
      setNearbyStations([]);
      setIsLivePoliceData(false);
      return;
    }

    // Avoid redundant lookups if user moved less than ~500m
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

  // Copy GPS Coordinates or Google Maps Link to Clipboard
  const handleCopyLink = () => {
    if (!shareableLinks.googleMaps) {
      toast.warning('No GPS fix available yet. Click "Get Current Location" first.', { title: 'Coordinates Missing' });
      return;
    }

    const textToCopy = `Emergency Live Location: ${shareableLinks.googleMaps} (Lat: ${coordinates.latitude?.toFixed(5)}, Lon: ${coordinates.longitude?.toFixed(5)})`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      toast.success('Live location link copied to clipboard!', { title: 'Copied' });
      setTimeout(() => setCopied(false), 2500);
    }).catch(() => {
      toast.error('Failed to copy to clipboard.');
    });
  };

  // Construct automated distress WhatsApp message with live GPS
  const getWhatsAppMessage = () => {
    if (!coordinates.latitude || !coordinates.longitude) {
      return "URGENT: I need help! Please contact me immediately.";
    }
    return `URGENT SOS: Here is my real-time GPS location: ${shareableLinks.googleMaps} (Accuracy: within ${Math.round(coordinates.accuracy || 15)}m). Please track me or send assistance!`;
  };

  // Dispatch emergency coordinates to nearest police control room simulation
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
    toast.error(
      `Live coordinates transmitted to ${targetName}${targetDist}. Unit alerted!`,
      {
        title: 'Police Dispatch Transmitted',
        duration: 5000
      }
    );
  };

  return (
    <div className="live-tracker-card">
      {/* 1. Header with Status Badge */}
      <div className="tracker-header">
        <div className="tracker-title-group">
          <div className="tracker-icon-badge">
            <Navigation size={22} className={isTracking ? 'tracker-compass-spin' : ''} />
          </div>
          <div>
            <h3 className="tracker-title">Live GPS Location Radar</h3>
            <p className="tracker-subtitle">Real-time satellite positioning & guardian emergency sharing</p>
          </div>
        </div>

        {/* Live Signal Indicator Pill */}
        <div className={`tracker-status-pill ${isTracking ? 'tracking' : 'idle'}`}>
          <span className="tracker-status-dot" />
          <span>{isTracking ? 'Active Live Tracking' : 'Idle / Standby'}</span>
        </div>
      </div>

      {/* 2. Error Display Banner (if GPS is denied or unavailable) */}
      {error && (
        <div className="tracker-error-banner" role="alert">
          <AlertTriangle size={18} className="tracker-error-icon" />
          <div className="tracker-error-text">
            <strong>Location Warning:</strong> {error.message}
          </div>
        </div>
      )}

      {/* 3. Coordinates & Satellite Telemetry Grid */}
      <div className="telemetry-grid">
        <div className="telemetry-box">
          <div className="telemetry-label">Latitude</div>
          <div className="telemetry-value">
            {coordinates.latitude !== null ? coordinates.latitude.toFixed(6) : '—'}
          </div>
        </div>

        <div className="telemetry-box">
          <div className="telemetry-label">Longitude</div>
          <div className="telemetry-value">
            {coordinates.longitude !== null ? coordinates.longitude.toFixed(6) : '—'}
          </div>
        </div>

        <div className="telemetry-box">
          <div className="telemetry-label">Accuracy</div>
          <div className="telemetry-value">
            {coordinates.accuracy !== null ? `±${Math.round(coordinates.accuracy)} meters` : '—'}
          </div>
        </div>

        <div className="telemetry-box">
          <div className="telemetry-label">Last Ping</div>
          <div className="telemetry-value telemetry-time">
            {coordinates.timestamp ? (
              <>
                <Clock size={13} style={{ display: 'inline', marginRight: '4px' }} />
                {coordinates.timestamp}
              </>
            ) : 'Pending Fix'}
          </div>
        </div>
      </div>

      {/* 4. Action Controls Bar */}
      <div className="tracker-controls-bar">
        {!isTracking ? (
          <button 
            type="button"
            className="btn-primary tracker-btn start-btn"
            onClick={() => {
              startTracking();
              toast.info('Starting continuous GPS hardware satellite tracking...', { title: 'Radar Activated' });
            }}
            disabled={isLoading}
          >
            <Radio size={18} className={isLoading ? 'animate-spin' : ''} />
            <span>{isLoading ? 'Acquiring Satellites...' : 'Start Live Tracking'}</span>
          </button>
        ) : (
          <button 
            type="button"
            className="btn-secondary-outline tracker-btn stop-btn"
            onClick={() => {
              stopTracking();
              toast.warning('Continuous GPS live tracking stopped.', { title: 'Radar Paused' });
            }}
          >
            <Radio size={18} />
            <span>Stop Tracking</span>
          </button>
        )}

        {/* Quick 1-Time Location Refresh */}
        <button 
          type="button" 
          className="btn-secondary-outline tracker-btn"
          onClick={() => {
            getImmediateLocation();
            toast.info('Requesting fresh GPS coordinates...');
          }}
          disabled={isLoading}
          title="Fetch instantaneous coordinates"
        >
          <RefreshCw size={16} className={isLoading ? 'animate-spin' : ''} />
          <span>One-Time Fix</span>
        </button>

        {/* Copy Link to Clipboard */}
        <button 
          type="button" 
          className="btn-secondary-outline tracker-btn copy-btn"
          onClick={handleCopyLink}
          disabled={!coordinates.latitude}
          title="Copy Google Maps link to clipboard"
        >
          {copied ? <Check size={16} className="text-emerald" /> : <Copy size={16} />}
          <span>{copied ? 'Link Copied!' : 'Copy Location Link'}</span>
        </button>

        {/* Direct Open in Google Maps */}
        {shareableLinks.googleMaps && (
          <a 
            href={shareableLinks.googleMaps} 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-secondary-outline tracker-btn ext-btn"
            title="Open in Google Maps"
          >
            <ExternalLink size={16} />
            <span>Open Maps</span>
          </a>
        )}
      </div>

      {/* 4.1 Interactive Live Map View (Step 3) */}
      <div className="tracker-map-container">
        {coordinates.latitude && coordinates.longitude ? (
          <div className="tracker-map-wrapper">
            <iframe
              title="Live OpenStreetMap GPS View"
              className="tracker-map-iframe"
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${coordinates.longitude - 0.008}%2C${coordinates.latitude - 0.005}%2C${coordinates.longitude + 0.008}%2C${coordinates.latitude + 0.005}&layer=mapnik&marker=${coordinates.latitude}%2C${coordinates.longitude}`}
              loading="lazy"
            />
            
            {/* Live GPS Pin Overlay Card */}
            <div className="map-live-overlay-card">
              <div className="map-overlay-pulse">
                <span className="pulse-ring" />
                <MapPin size={18} className="map-pin-icon" />
              </div>
              <div className="map-overlay-text">
                <strong>You Are Here</strong>
                <small>{coordinates.latitude.toFixed(4)}, {coordinates.longitude.toFixed(4)}</small>
              </div>
            </div>
          </div>
        ) : (
          <div className="tracker-map-placeholder">
            <div className="placeholder-radar-icon">
              <Compass size={38} className={isLoading ? 'animate-spin' : ''} />
            </div>
            <h4>Interactive Satellite Map Standby</h4>
            <p>
              Click <strong>"Start Live Tracking"</strong> or <strong>"One-Time Fix"</strong> to render your live street-level OpenStreetMap location.
            </p>
          </div>
        )}
      </div>

      {/* 4.2 Nearest General-Purpose Police Station Radar Card */}
      <div className="nearest-police-card">
        {nearestPolice ? (
          <>
            <div className="police-card-left">
              <div className="police-icon-badge">
                <ShieldAlert size={22} />
              </div>
              <div className="police-info">
                <div className="police-badge-row">
                  <span className="police-tag">Nearest Police Station</span>
                  <span className="police-distance-tag">
                    {isSearchingPolice ? 'Scanning nearby...' : nearestPolice.distanceFormatted}
                  </span>
                  <span className="police-general-pill">General Public &amp; 24x7 Emergency</span>
                  {isLivePoliceData && (
                    <span className="police-live-pill">Live GPS Radar</span>
                  )}
                </div>
                <h4 className="police-name">{nearestPolice.name}</h4>
                <p className="police-address">{nearestPolice.address}</p>
              </div>
            </div>

            <div className="police-card-actions">
              {/* Direct Landline / Emergency Dial */}
              <a 
                href={`tel:${nearestPolice.phone}`}
                className="police-action-btn call"
                title={`Call ${nearestPolice.name} directly`}
              >
                <PhoneCall size={14} />
                <span>Call Station ({nearestPolice.phone})</span>
              </a>

              {/* Google Maps Directions to Police Station */}
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${nearestPolice.latitude},${nearestPolice.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="police-action-btn directions"
                title={`Get walking/driving directions to ${nearestPolice.name}`}
              >
                <ExternalLink size={14} />
                <span>Directions</span>
              </a>

              {/* Location Dispatch Simulation */}
              <button
                type="button"
                className={`police-action-btn dispatch ${isDispatchedToPolice ? 'dispatched' : ''}`}
                onClick={handleDispatchToNearestPolice}
              >
                <Send size={14} />
                <span>{isDispatchedToPolice ? 'Location Shared with Station' : 'Share GPS with Police'}</span>
              </button>
            </div>

            {/* Additional Nearby General Police Stations */}
            {otherNearbyStations.length > 0 && (
              <div className="nearby-stations-sublist">
                <span className="nearby-sublist-label">Other Nearby General Police Stations:</span>
                <div className="nearby-stations-subgrid">
                  {otherNearbyStations.map((station) => (
                    <div key={station.id} className="nearby-station-mini-card">
                      <div className="mini-station-info">
                        <strong>{station.name}</strong>
                        <small>{station.distanceFormatted} • {station.address}</small>
                      </div>
                      <div className="mini-station-actions">
                        <a href={`tel:${station.phone}`} className="mini-station-btn" title={`Call ${station.phone}`}>
                          <PhoneCall size={12} /> {station.phone}
                        </a>
                        <a
                          href={`https://www.google.com/maps/dir/?api=1&destination=${station.latitude},${station.longitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mini-station-btn"
                          title="Open Directions"
                        >
                          <ExternalLink size={12} /> Map
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="police-card-left">
              <div className="police-icon-badge">
                <ShieldAlert size={22} />
              </div>
              <div className="police-info">
                <div className="police-badge-row">
                  <span className="police-tag">Nearby Police Locator</span>
                  <span className="police-general-pill">General Public &amp; 24x7 Emergency</span>
                </div>
                <h4 className="police-name">
                  {isSearchingPolice
                    ? 'Scanning for nearest police stations around your location...'
                    : coordinates.latitude
                    ? 'Find Closest Police Stations Near Your Current Location'
                    : 'Start Live Tracking or One-Time Fix to Locate Nearby Police'}
                </h4>
                <p className="police-address">
                  {coordinates.latitude
                    ? `GPS Locked (${coordinates.latitude.toFixed(4)}, ${coordinates.longitude.toFixed(4)}) — open live Google Maps police search or dial 112.`
                    : 'Only stations actually near your GPS coordinates will be shown.'}
                </p>
              </div>
            </div>

            <div className="police-card-actions">
              <a href="tel:112" className="police-action-btn call">
                <PhoneCall size={14} />
                <span>Call Emergency (112)</span>
              </a>
              {coordinates.latitude && coordinates.longitude && (
                <a
                  href={`https://www.google.com/maps/search/police+station/@${coordinates.latitude},${coordinates.longitude},14z`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="police-action-btn directions"
                >
                  <ExternalLink size={14} />
                  <span>Nearest Police on Maps</span>
                </a>
              )}
            </div>
          </>
        )}
      </div>

      {/* 5. Guardian WhatsApp Instant Dispatch Panel */}
      <div className="tracker-dispatch-section">
        <div className="dispatch-header">
          <Share2 size={16} className="text-primary" />
          <span>Broadcast Location to Registered Guardians:</span>
        </div>

        {emergencyContacts && emergencyContacts.length > 0 ? (
          <div className="guardian-quick-dispatch-list">
            {emergencyContacts.map((contact) => {
              const cleanPhone = (contact.phone || '').replace(/[^0-9]/g, '');
              const waLink = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(getWhatsAppMessage())}`;

              return (
                <div key={contact.id} className="guardian-chip">
                  <div className="guardian-chip-info">
                    <strong>{contact.name}</strong>
                    <small>{contact.phone}</small>
                  </div>
                  <div className="guardian-chip-actions">
                    <a 
                      href={`tel:${contact.phone}`} 
                      className="chip-btn call"
                      title={`Call ${contact.name}`}
                    >
                      <PhoneCall size={13} /> Call
                    </a>
                    <a 
                      href={waLink}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="chip-btn whatsapp"
                      title={`Send live GPS to ${contact.name} via WhatsApp`}
                    >
                      <MessageSquare size={13} /> WhatsApp GPS
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="guardian-empty-hint">
            <ShieldCheck size={15} />
            <span>No emergency contacts configured yet. Visit <strong>Settings</strong> to add parent & guardian phone numbers for 1-tap WhatsApp location dispatch.</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default LiveTracker;
