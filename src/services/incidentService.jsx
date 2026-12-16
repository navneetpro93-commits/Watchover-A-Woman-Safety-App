/**
 * Incident Service Layer (Mock REST API Engine)
 * Demonstrates Syllabus Topics:
 * - Lectures 25-36: JavaScript ES6+ Async/Await, Promises, and REST API Simulation
 * - Lectures 37-48: Browser Storage (localStorage persistence under 'watchover_incidents')
 * - Lectures 85-90: Async State, Loading/Error Handlers, and Full CRUD Workflows (Create, Read, Update, Delete)
 */

const STORAGE_KEY = 'watchover_incidents';
const SEED_VERSION_KEY = 'watchover_incidents_seed_version';
const CURRENT_SEED_VERSION = 'v2_12';

// Initial verified safety incident seeds
const INITIAL_INCIDENTS_SEED = [
  {
    id: 'inc-101',
    title: 'Non-Functional Streetlights on Metro Walkway',
    category: 'Poor Street Lighting',
    severity: 'Medium',
    location: 'Metro Station Exit 3 to Commercial Hub',
    latitude: 28.6328,
    longitude: 77.2195,
    description: 'Over 6 streetlights have been burnt out for the past 3 days. Commuters walking after 8:30 PM are forced into pitch darkness.',
    reportedBy: 'Ananya S.',
    reportedAt: new Date(Date.now() - 3600000 * 4).toISOString(), // 4 hours ago
    verifiedCount: 14,
    status: 'ACTIVE'
  },
  {
    id: 'inc-102',
    title: 'Persistent Stalking & Harassment near Auto Stand',
    category: 'Harassment Hotspot',
    severity: 'Critical',
    location: 'Outer Ring Road Bus Terminal',
    latitude: 28.5489,
    longitude: 77.2023,
    description: 'Group of unidentified men loitering near unlit tea stall catcalling commuters. Police PCR van requested during peak evening hours.',
    reportedBy: 'Pooja V.',
    reportedAt: new Date(Date.now() - 3600000 * 12).toISOString(), // 12 hours ago
    verifiedCount: 29,
    status: 'ACTIVE'
  },
  {
    id: 'inc-103',
    title: 'Secluded Pedestrian Subway Underpass',
    category: 'Secluded Area',
    severity: 'High',
    location: 'Subway Link 2, Sector 14 Underpass',
    latitude: 28.6415,
    longitude: 77.1235,
    description: 'CCTV camera appears non-functional and broken glass is scattered. Avoid passing alone after dusk; use ground zebra crossing instead.',
    reportedBy: 'Kavita M.',
    reportedAt: new Date(Date.now() - 3600000 * 28).toISOString(), // 28 hours ago
    verifiedCount: 19,
    status: 'ACTIVE'
  },
  {
    id: 'inc-104',
    title: 'Suspicious Vehicle Parked at Unlit Alleyway',
    category: 'Suspicious Activity',
    severity: 'High',
    location: 'Behind Central Library Street',
    latitude: 28.6821,
    longitude: 77.2210,
    description: 'Tinted white van stationed for over 4 hours with engine idling. Nearby women hostel students alerted warden.',
    reportedBy: 'Ritu K.',
    reportedAt: new Date(Date.now() - 3600000 * 48).toISOString(), // 2 days ago
    verifiedCount: 22,
    status: 'ACTIVE'
  },
  {
    id: 'inc-105',
    title: 'Dark Footpath Behind University North Campus',
    category: 'Poor Street Lighting',
    severity: 'High',
    location: 'North Campus Hostel Lane, Gate 2',
    latitude: 28.6884,
    longitude: 77.2112,
    description: 'Tree branches block the few working lamps along the 300-meter stretch. Evening library commuters report zero visibility after 7 PM.',
    reportedBy: 'Meera T.',
    reportedAt: new Date(Date.now() - 3600000 * 60).toISOString(), // 2.5 days ago
    verifiedCount: 17,
    status: 'ACTIVE'
  },
  {
    id: 'inc-106',
    title: 'Aggressive Eve-Teasing Outside Coaching Hub',
    category: 'Harassment Hotspot',
    severity: 'Critical',
    location: 'Mukherjee Nagar Main Market Crossing',
    latitude: 28.7058,
    longitude: 77.2145,
    description: 'Multiple students reported motorbikes slowing down and following pedestrians near the corner pharmacy between 6:30 PM and 9 PM.',
    reportedBy: 'Shreya D.',
    reportedAt: new Date(Date.now() - 3600000 * 72).toISOString(), // 3 days ago
    verifiedCount: 34,
    status: 'ACTIVE'
  },
  {
    id: 'inc-107',
    title: 'Isolated Shortcut Along Dry Canal Bed',
    category: 'Secluded Area',
    severity: 'High',
    location: 'East Canal Road Service Track, Sector 9',
    latitude: 28.5912,
    longitude: 77.3124,
    description: 'No shops, street vendors, or security booths for over 1 km. Avoid taking this shortcut at dawn or after sunset; use the main avenue.',
    reportedBy: 'Neha G.',
    reportedAt: new Date(Date.now() - 3600000 * 84).toISOString(), // 3.5 days ago
    verifiedCount: 16,
    status: 'ACTIVE'
  },
  {
    id: 'inc-108',
    title: 'Unauthorized Cab Drivers Soliciting Solo Riders',
    category: 'Suspicious Activity',
    severity: 'Critical',
    location: 'Railway Station Exit Gate 4 Pickup Zone',
    latitude: 28.6429,
    longitude: 77.2191,
    description: 'Unregistered private cars posing as app-based cabs are pressuring arriving solo passengers. Always verify plate numbers inside the official app.',
    reportedBy: 'Divya R.',
    reportedAt: new Date(Date.now() - 3600000 * 96).toISOString(), // 4 days ago
    verifiedCount: 41,
    status: 'ACTIVE'
  },
  {
    id: 'inc-109',
    title: 'Blackout Stretch Near IT Park Footbridge',
    category: 'Poor Street Lighting',
    severity: 'Medium',
    location: 'Cyber Corridor Footbridge, Phase 2',
    latitude: 28.4949,
    longitude: 77.0895,
    description: 'Overhead LED panels on the pedestrian overpass are flickering and off on the eastern ramp during late-shift exit hours.',
    reportedBy: 'Sanya B.',
    reportedAt: new Date(Date.now() - 3600000 * 108).toISOString(), // 4.5 days ago
    verifiedCount: 12,
    status: 'ACTIVE'
  },
  {
    id: 'inc-110',
    title: 'Loitering & Catcalling Near Evening Bus Stop',
    category: 'Harassment Hotspot',
    severity: 'High',
    location: 'Lajpat Nagar Ring Road Bus Shelter',
    latitude: 28.5677,
    longitude: 77.2433,
    description: 'Individuals gather beside the closed kiosk after 8 PM and pass remarks at commuters waiting for buses. Stay near the lit petrol pump nearby.',
    reportedBy: 'Tanya N.',
    reportedAt: new Date(Date.now() - 3600000 * 120).toISOString(), // 5 days ago
    verifiedCount: 25,
    status: 'ACTIVE'
  },
  {
    id: 'inc-111',
    title: 'Deserted Multi-Level Parking Basement Stairwell',
    category: 'Secluded Area',
    severity: 'Medium',
    location: 'District Centre Complex, West Wing B2',
    latitude: 28.6289,
    longitude: 77.0792,
    description: 'Intercom button on Level B2 stairwell is unresponsive and no guard is posted after 9 PM. Use the central elevator lobby instead.',
    reportedBy: 'Priya L.',
    reportedAt: new Date(Date.now() - 3600000 * 132).toISOString(), // 5.5 days ago
    verifiedCount: 11,
    status: 'ACTIVE'
  },
  {
    id: 'inc-112',
    title: 'Repeated Tailgating Reports Near Residential Gate',
    category: 'Suspicious Activity',
    severity: 'High',
    location: 'Green Park Extension Block C Lane',
    latitude: 28.5594,
    longitude: 77.2068,
    description: 'Two scooter riders without number plates were seen following pedestrians from the main road toward the inner lane around 9:45 PM.',
    reportedBy: 'Aditi P.',
    reportedAt: new Date(Date.now() - 3600000 * 144).toISOString(), // 6 days ago
    verifiedCount: 27,
    status: 'ACTIVE'
  }
];

// Helper to load incidents with localStorage hydration
function getLocalStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const seedVersion = localStorage.getItem(SEED_VERSION_KEY);

    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_INCIDENTS_SEED));
      localStorage.setItem(SEED_VERSION_KEY, CURRENT_SEED_VERSION);
      return INITIAL_INCIDENTS_SEED;
    }

    const parsed = JSON.parse(raw);
    if (seedVersion !== CURRENT_SEED_VERSION && Array.isArray(parsed)) {
      const existingIds = new Set(parsed.map((inc) => inc.id));
      const missingSeeds = INITIAL_INCIDENTS_SEED.filter((seed) => !existingIds.has(seed.id));
      const merged = [...parsed, ...missingSeeds];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      localStorage.setItem(SEED_VERSION_KEY, CURRENT_SEED_VERSION);
      return merged;
    }

    return parsed;
  } catch (err) {
    console.error('Failed to parse incidents from localStorage:', err);
    return INITIAL_INCIDENTS_SEED;
  }
}

// Helper to save incidents to localStorage
function saveLocalStore(incidents) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(incidents));
  } catch (err) {
    console.error('Failed to save incidents to localStorage:', err);
  }
}

// Simulated network latency helper (Promises + Async)
function simulateNetworkDelay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Incident API Service Methods
 */
export const incidentService = {
  /**
   * READ: Fetch all reported incidents with optional category & keyword filtering
   * @param {Object} filters
   * @param {string} filters.category - Filter by specific category or 'All'
   * @param {string} filters.searchQuery - Keyword search in title/location/description
   * @param {string} filters.severity - Filter by severity level
   */
  async getIncidents(filters = {}) {
    await simulateNetworkDelay(450); // Simulate asynchronous server trip

    let list = getLocalStore();

    if (filters.category && filters.category !== 'All') {
      list = list.filter((inc) => inc.category === filters.category);
    }

    if (filters.severity && filters.severity !== 'All') {
      list = list.filter((inc) => inc.severity === filters.severity);
    }

    if (filters.searchQuery && filters.searchQuery.trim()) {
      const q = filters.searchQuery.toLowerCase().trim();
      list = list.filter(
        (inc) =>
          inc.title.toLowerCase().includes(q) ||
          inc.location.toLowerCase().includes(q) ||
          inc.description.toLowerCase().includes(q)
      );
    }

    // Sort newest reports first
    return list.sort((a, b) => new Date(b.reportedAt) - new Date(a.reportedAt));
  },

  /**
   * READ: Fetch single incident details by ID
   * @param {string} id
   */
  async getIncidentById(id) {
    await simulateNetworkDelay(250);
    const list = getLocalStore();
    const found = list.find((inc) => inc.id === id);
    if (!found) {
      throw new Error(`Incident #${id} not found.`);
    }
    return found;
  },

  /**
   * CREATE: Post a new community safety report
   * @param {Object} data - Incident payload
   */
  async createIncident(data) {
    await simulateNetworkDelay(500);

    // Defensive validation
    if (!data.title || !data.title.trim()) {
      throw new Error('Incident title is required.');
    }
    if (!data.location || !data.location.trim()) {
      throw new Error('Location is required.');
    }
    if (!data.description || !data.description.trim()) {
      throw new Error('Description is required.');
    }

    const newIncident = {
      id: `inc-${Date.now()}`,
      title: data.title.trim(),
      category: data.category || 'Suspicious Activity',
      severity: data.severity || 'Medium',
      location: data.location.trim(),
      latitude: data.latitude ? parseFloat(data.latitude) : 28.6139,
      longitude: data.longitude ? parseFloat(data.longitude) : 77.2090,
      description: data.description.trim(),
      reportedBy: data.reportedBy || 'WatchOver Member',
      reportedAt: new Date().toISOString(),
      verifiedCount: 1,
      status: 'ACTIVE'
    };

    const currentList = getLocalStore();
    const updatedList = [newIncident, ...currentList];
    saveLocalStore(updatedList);

    return newIncident;
  },

  /**
   * UPDATE: Increment verification count ("I also noticed this")
   * @param {string} id
   */
  async verifyIncident(id) {
    await simulateNetworkDelay(300);
    const list = getLocalStore();
    let updated = null;

    const newList = list.map((inc) => {
      if (inc.id === id) {
        updated = { ...inc, verifiedCount: (inc.verifiedCount || 1) + 1 };
        return updated;
      }
      return inc;
    });

    if (!updated) {
      throw new Error(`Cannot verify incident #${id}: Not found.`);
    }

    saveLocalStore(newList);
    return updated;
  },

  /**
   * DELETE: Remove an incident report
   * @param {string} id
   */
  async deleteIncident(id) {
    await simulateNetworkDelay(400);
    const list = getLocalStore();
    const exists = list.some((inc) => inc.id === id);

    if (!exists) {
      throw new Error(`Cannot delete incident #${id}: Record does not exist.`);
    }

    const filtered = list.filter((inc) => inc.id !== id);
    saveLocalStore(filtered);
    return { success: true, id };
  }
};

export default incidentService;
