/**
 * Police Stations Directory & Geodesic Distance Calculation Engine
 * Demonstrates Syllabus Topics:
 * - Lectures 25-36: Mathematical Algorithms, ES6+ Array transformations & Computations
 * - Lectures 61-72: Reusable utility modules and data structures
 * - Lectures 85-90: Third-Party Geolocation Integration & Emergency Dispatch Algorithms
 */

/**
 * Haversine Formula: Calculates the great-circle distance between two GPS coordinates in kilometers.
 * d = 2 * R * asin(sqrt(sin²(Δlat/2) + cos(lat1) * cos(lat2) * sin²(Δlon/2)))
 * 
 * @param {number} lat1 - Latitude of point 1
 * @param {number} lon1 - Longitude of point 1
 * @param {number} lat2 - Latitude of point 2
 * @param {number} lon2 - Longitude of point 2
 * @returns {number} Distance in kilometers (rounded to 2 decimal places)
 */
export function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  if (!lat1 || !lon1 || !lat2 || !lon2) return null;

  const toRad = (value) => (value * Math.PI) / 180;
  const R = 6371; // Earth's mean radius in km

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const rLat1 = toRad(lat1);
  const rLat2 = toRad(lat2);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(rLat1) * Math.cos(rLat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return Math.round(distance * 100) / 100; // Round to 2 decimal places
}

/**
 * Regional General-Purpose Police Stations & 24x7 Emergency Desks Registry (Fallback)
 * Each facility serves the general public (traffic, crime, theft, medical/emergency, and women safety).
 */
export const POLICE_STATIONS_DIRECTORY = [
  {
    id: 'ps-central',
    name: 'Central District Police Station (General & Emergency)',
    type: 'General Public Police Station',
    phone: '011-23261377',
    altPhone: '112',
    latitude: 28.6431,
    longitude: 77.2197,
    address: 'Daryaganj, Central Zone, New Delhi',
    isGeneralPublic: true,
    hasWomenHelpDesk: true,
    avgResponseMinutes: 6
  },
  {
    id: 'ps-connaught',
    name: 'Connaught Place Police Station',
    type: 'General Public Police Station',
    phone: '011-23745100',
    altPhone: '112',
    latitude: 28.6315,
    longitude: 77.2167,
    address: 'Outer Circle, Connaught Place, New Delhi',
    isGeneralPublic: true,
    hasWomenHelpDesk: true,
    avgResponseMinutes: 5
  },
  {
    id: 'ps-south',
    name: 'Hauz Khas Police Station',
    type: 'General & Rapid Action Station',
    phone: '011-26568100',
    altPhone: '112',
    latitude: 28.5494,
    longitude: 77.2001,
    address: 'Aurobindo Marg, Hauz Khas, New Delhi',
    isGeneralPublic: true,
    hasWomenHelpDesk: true,
    avgResponseMinutes: 7
  },
  {
    id: 'ps-north',
    name: 'Civil Lines Police Station',
    type: 'General Sub-Divisional Station',
    phone: '011-23812100',
    altPhone: '112',
    latitude: 28.6814,
    longitude: 77.2227,
    address: 'Rajpur Road, Civil Lines, North Zone',
    isGeneralPublic: true,
    hasWomenHelpDesk: true,
    avgResponseMinutes: 8
  },
  {
    id: 'ps-cyber',
    name: 'Cyber Crime & General Assistance Police Station',
    type: 'General & Cyber Crime Station',
    phone: '1930',
    altPhone: '112',
    latitude: 28.5708,
    longitude: 77.2285,
    address: 'Police Complex, Sector 7, South Central Zone',
    isGeneralPublic: true,
    hasWomenHelpDesk: true,
    avgResponseMinutes: 5
  },
  {
    id: 'ps-west',
    name: 'Rajouri Garden Police Station',
    type: 'General Sub-Divisional Station',
    phone: '011-25442100',
    altPhone: '112',
    latitude: 28.6415,
    longitude: 77.1218,
    address: 'Major Sudesh Kumar Marg, Rajouri Garden',
    isGeneralPublic: true,
    hasWomenHelpDesk: true,
    avgResponseMinutes: 8
  },
  {
    id: 'ps-east',
    name: 'Preet Vihar Police Station',
    type: 'General Sub-Divisional Station',
    phone: '011-22522100',
    altPhone: '112',
    latitude: 28.6418,
    longitude: 77.2946,
    address: 'Vikas Marg, Preet Vihar, East Zone',
    isGeneralPublic: true,
    hasWomenHelpDesk: true,
    avgResponseMinutes: 7
  }
];

/**
 * Finds and ranks nearest police stations based on user's live coordinates.
 * If user coordinates are outside coverage or not yet locked, computes relative to active or fallback station.
 * 
 * @param {number} userLat - User current latitude
 * @param {number} userLon - User current longitude
 * @param {number} limit - Number of nearest stations to return (default: 3)
 * @returns {Array} List of stations sorted by ascending distance (km)
 */
export function getRankedPoliceStations(userLat, userLon, limit = 3) {
  if (!userLat || !userLon) {
    // Fallback when GPS fix is still acquiring
    return POLICE_STATIONS_DIRECTORY.slice(0, limit).map((station) => ({
      ...station,
      distanceKm: null,
      distanceFormatted: 'Location pending'
    }));
  }

  // Calculate geodesic distance to every registered station and sort ascending
  const ranked = POLICE_STATIONS_DIRECTORY.map((station) => {
    const dist = calculateDistanceKm(userLat, userLon, station.latitude, station.longitude);
    return {
      ...station,
      distanceKm: dist,
      distanceFormatted: dist !== null ? `${dist} km away` : 'Estimating...'
    };
  }).sort((a, b) => (a.distanceKm || 999999) - (b.distanceKm || 999999));

  return ranked.slice(0, limit);
}

/**
 * Returns the single nearest police station.
 * 
 * @param {number} userLat - User current latitude
 * @param {number} userLon - User current longitude
 * @returns {Object} Nearest police station object with distanceKm
 */
export function getNearestPoliceStation(userLat, userLon) {
  const ranked = getRankedPoliceStations(userLat, userLon, 1);
  return ranked[0] || POLICE_STATIONS_DIRECTORY[0];
}

/**
 * Queries OpenStreetMap Overpass API & Nominatim for real-world general-purpose
 * police stations close to the user's live GPS coordinates (within 15 km).
 * Never returns far-away hardcoded stations from another city.
 *
 * @param {number} userLat
 * @param {number} userLon
 * @param {number} limit
 * @returns {Promise<{ stations: Array, isLiveLookup: boolean }>}
 */
export async function fetchNearbyPoliceStations(userLat, userLon, limit = 3) {
  if (!userLat || !userLon) {
    return {
      stations: [],
      isLiveLookup: false
    };
  }

  const maxDistanceKm = 25;

  // 1. Try Overpass API (within 12km radius)
  try {
    const query = `[out:json][timeout:10];(node["amenity"="police"](around:12000,${userLat},${userLon});way["amenity"="police"](around:12000,${userLat},${userLon});relation["amenity"="police"](around:12000,${userLat},${userLon}););out center;`;
    const response = await fetch('https://overpass-api.de/api/interpreter', {
      method: 'POST',
      body: query
    });

    if (response.ok) {
      const data = await response.json();
      const elements = Array.isArray(data?.elements) ? data.elements : [];

      const mapped = elements
        .map((el) => {
          const lat = el.lat ?? el.center?.lat;
          const lon = el.lon ?? el.center?.lon;
          if (!lat || !lon) return null;

          const tags = el.tags || {};
          const name = tags.name || tags['name:en'] || 'Local Police Station';
          const addressParts = [
            tags['addr:street'],
            tags['addr:suburb'] || tags['addr:neighbourhood'],
            tags['addr:city'] || tags['addr:district']
          ].filter(Boolean);

          const dist = calculateDistanceKm(userLat, userLon, lat, lon);

          return {
            id: `osm-${el.type}-${el.id}`,
            name,
            type: 'General Public Police Station',
            phone: tags.phone || tags['contact:phone'] || '112',
            altPhone: '112',
            latitude: lat,
            longitude: lon,
            address: addressParts.length > 0 ? addressParts.join(', ') : `GPS: ${lat.toFixed(4)}, ${lon.toFixed(4)}`,
            isGeneralPublic: true,
            distanceKm: dist,
            distanceFormatted: dist !== null ? `${dist} km away` : 'Nearby'
          };
        })
        .filter((s) => s && (s.distanceKm === null || s.distanceKm <= maxDistanceKm))
        .sort((a, b) => (a.distanceKm ?? 999999) - (b.distanceKm ?? 999999));

      if (mapped.length > 0) {
        return {
          stations: mapped.slice(0, limit),
          isLiveLookup: true
        };
      }
    }
  } catch (err) {
    console.warn('Overpass police lookup failed, trying Nominatim:', err);
  }

  // 2. Try OpenStreetMap Nominatim bounded search around user's exact coordinates (~15km box)
  try {
    const delta = 0.14;
    const viewbox = `${userLon - delta},${userLat + delta},${userLon + delta},${userLat - delta}`;
    const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&q=police+station&bounded=1&viewbox=${viewbox}&limit=10`;
    const res = await fetch(url, {
      headers: { Accept: 'application/json' }
    });

    if (res.ok) {
      const results = await res.json();
      if (Array.isArray(results) && results.length > 0) {
        const mapped = results
          .map((item) => {
            const lat = parseFloat(item.lat);
            const lon = parseFloat(item.lon);
            if (isNaN(lat) || isNaN(lon)) return null;
            const dist = calculateDistanceKm(userLat, userLon, lat, lon);
            const parts = (item.display_name || '').split(',').map((p) => p.trim());
            const name = parts[0] || 'Local Police Station';
            const address = parts.slice(1, 4).join(', ') || `GPS: ${lat.toFixed(4)}, ${lon.toFixed(4)}`;

            return {
              id: `nom-${item.place_id}`,
              name,
              type: 'General Public Police Station',
              phone: '112',
              altPhone: '112',
              latitude: lat,
              longitude: lon,
              address,
              isGeneralPublic: true,
              distanceKm: dist,
              distanceFormatted: dist !== null ? `${dist} km away` : 'Nearby'
            };
          })
          .filter((s) => s && s.distanceKm !== null && s.distanceKm <= maxDistanceKm)
          .sort((a, b) => a.distanceKm - b.distanceKm);

        if (mapped.length > 0) {
          return {
            stations: mapped.slice(0, limit),
            isLiveLookup: true
          };
        }
      }
    }
  } catch (err) {
    console.warn('Nominatim police lookup failed:', err);
  }

  // 3. Only use local directory fallback if a station is actually within 25km of user
  const nearbyFallback = getRankedPoliceStations(userLat, userLon, limit).filter(
    (s) => s.distanceKm !== null && s.distanceKm <= maxDistanceKm
  );

  return {
    stations: nearbyFallback,
    isLiveLookup: false
  };
}
