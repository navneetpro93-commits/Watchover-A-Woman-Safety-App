import React from 'react';
import {
  Navigation,
  Users,
  Smartphone,
  ShieldAlert,
  Building2,
  Home,
  Shield,
  Scale
} from 'lucide-react';

/**
 * Centralized Safety Services Catalog (8 Modules)
 * Powers both the Services overview grid and /services/:serviceId dynamic routes.
 */
export const SERVICES_CATALOG = [
  {
    id: '1',
    code: '01',
    filterGroup: 'transit',
    category: 'Transport & Navigation',
    titleKey: 'travelTitle',
    descKey: 'travelDesc',
    defaultTitle: 'Travel & Commute Safety',
    badgeColor: 'bg-blue',
    accentHex: '#0284c7',
    getIcon: (size = 26) => <Navigation size={size} />,
    tagline:
      'Essential guidelines for staying safe during daily travel, late-night transit, and rideshares.',
    details: [
      'Share your live location with trusted emergency contacts before entering cabs or auto-rickshaws.',
      'Always verify driver details, license plate numbers, and vehicle model against ride-hailing apps.',
      'Sit directly behind the driver or near exits when using public buses or metro trains.',
      'Avoid using headphones on max volume so you remain alert to your surrounding environment.',
      'Keep your phone battery charged above 30% and save offline emergency speed-dial numbers.'
    ],
    checklist: [
      'Live GPS active',
      'Battery > 30%',
      'Emergency contacts ready',
      'Cab plate verified'
    ],
    recommendedTool: {
      label: 'Launch Fake Call Simulator',
      to: '/fake-call',
      hint: 'Use a realistic incoming call to exit an uncomfortable ride.'
    }
  },
  {
    id: '2',
    code: '02',
    filterGroup: 'transit',
    category: 'Environmental Awareness',
    titleKey: 'publicTitle',
    descKey: 'publicDesc',
    defaultTitle: 'Public Space Vigilance',
    badgeColor: 'bg-rose',
    accentHex: '#f43f5e',
    getIcon: (size = 26) => <Users size={size} />,
    tagline:
      'Practical steps to stay safe in crowded markets, public gatherings, and unfamiliar areas.',
    details: [
      'Identify well-lit streets and high-activity zones when walking in commercial areas at night.',
      'Locate emergency exits, security booths, and staff counters upon entering large venues.',
      'Trust your instincts—if a situation or individual feels suspicious, move toward populated stores.',
      'Keep your hands free and personal belongings zipped in front-facing cross-body bags.',
      'Know the location of nearby police stations, hospitals, and safe public spots in your area.'
    ],
    checklist: [
      'Stay in well-lit areas',
      'Locate safe exits',
      'Keep belongings secure',
      'Trust your intuition'
    ],
    recommendedTool: {
      label: 'Check Live Incident Feed',
      to: '/incidents',
      hint: 'Review recent safety alerts reported around public areas.'
    }
  },
  {
    id: '3',
    code: '03',
    filterGroup: 'digital',
    category: 'Online Protection',
    titleKey: 'onlineTitle',
    descKey: 'onlineDesc',
    defaultTitle: 'Digital Privacy & Cyber Safety',
    badgeColor: 'bg-purple',
    accentHex: '#9333ea',
    getIcon: (size = 26) => <Smartphone size={size} />,
    tagline:
      'Protecting your online digital footprint, social media location tags, and personal data.',
    details: [
      'Never post real-time location check-ins on social media while you are still present at the venue.',
      'Enable Two-Factor Authentication (2FA) on all personal email accounts and social profiles.',
      'Regularly review app permissions to restrict camera, microphone, and background location access.',
      'Avoid using public unencrypted Wi-Fi networks without a virtual private network (VPN).',
      'Keep passwords strong (> 6 characters + 1 special symbol) and update them periodically.'
    ],
    checklist: [
      '2FA Enabled',
      'Background GPS restricted',
      'No live geotagging',
      'Strong unique passwords'
    ],
    recommendedTool: {
      label: 'Open Helpline Directory (1930)',
      to: '/helpline',
      hint: 'Access National Cyber Crime Reporting Helpline & support.'
    }
  },
  {
    id: '4',
    code: '04',
    filterGroup: 'crisis',
    category: 'Crisis Readiness',
    titleKey: 'emergencyTitle',
    descKey: 'emergencyDesc',
    defaultTitle: 'Emergency Preparedness',
    badgeColor: 'bg-slate',
    accentHex: '#475569',
    getIcon: (size = 26) => <ShieldAlert size={size} />,
    tagline:
      'Building rapid emergency response habits and maintaining dedicated family contact networks.',
    details: [
      'Configure speed dial triggers for National Emergency Helpline (112) and Women Helpline (1091).',
      'Keep your primary Parent contact and Guardian contacts updated in your WatchOver Settings.',
      'Practice emergency quick-gesture shortcuts (e.g. triple pressing power button for SOS).',
      'Maintain a physical emergency medical card with blood group and allergy details in your wallet.',
      'Discuss a predetermined meeting point with family members in case of network outages.'
    ],
    checklist: [
      '112 & 1091 on Speed Dial',
      'Parent details verified',
      'SOS shortcut setup',
      'Medical card carried'
    ],
    recommendedTool: {
      label: 'Build Your Safety Kit',
      to: '/safety-kit',
      hint: 'Verify essential gear and emergency items before stepping out.'
    }
  },
  {
    id: '5',
    code: '05',
    filterGroup: 'transit',
    category: 'Institutional Protection',
    titleKey: 'workplaceTitle',
    descKey: 'workplaceDesc',
    defaultTitle: 'Workplace & Campus Safety',
    badgeColor: 'bg-indigo',
    accentHex: '#4f46e5',
    getIcon: (size = 26) => <Building2 size={size} />,
    tagline:
      'Structured protocols for safe campus transitions, late office shifts, buddy check-ins, and POSH rights.',
    details: [
      'Use official campus security escorts or company-verified late-night transport whenever working past dusk.',
      'Pair up with a trusted colleague or classmate for evening exits to parking lots and transit stops.',
      'Save your organization Internal Complaints Committee (ICC) and campus security desk numbers in speed dial.',
      'Park in well-lit, CCTV-monitored bays close to staffed building entrances whenever possible.',
      'Document any uncomfortable workplace incident immediately with dates, times, and witnesses.'
    ],
    checklist: [
      'Campus/ICC contact saved',
      'Buddy check-in arranged',
      'Verified late-shift cab',
      'Well-lit parking chosen'
    ],
    recommendedTool: {
      label: 'Open Stealth Audio Vault',
      to: '/audio-vault',
      hint: 'Discreetly record verbal threats or harassment on-device.'
    }
  },
  {
    id: '6',
    code: '06',
    filterGroup: 'crisis',
    category: 'Residential Protection',
    titleKey: 'homeTitle',
    descKey: 'homeDesc',
    defaultTitle: 'Home & Residential Security',
    badgeColor: 'bg-emerald',
    accentHex: '#10b981',
    getIcon: (size = 26) => <Home size={size} />,
    tagline:
      'Essential habits for door verification, solo living, safe delivery handoffs, and indoor crisis planning.',
    details: [
      'Always verify visitors and delivery personnel via peephole, intercom, or door chain before unlatching.',
      'Request contactless lobby drop-offs for late-night food or parcel deliveries when living alone.',
      'Avoid sharing full residential unit numbers or solo-living schedules openly with strangers or online.',
      'Ensure balcony doors, window latches, and main deadbolts are double-checked every night before sleep.',
      'Keep a charged flashlight, loud whistle, and primary phone within arm’s reach near your bed.'
    ],
    checklist: [
      'Deadbolt & chain secured',
      'Contactless night delivery',
      'Peephole verification habit',
      'Bedside phone & alarm ready'
    ],
    recommendedTool: {
      label: 'Update Guardian Settings',
      to: '/settings',
      hint: 'Keep home address & trusted guardian contacts up to date.'
    }
  },
  {
    id: '7',
    code: '07',
    filterGroup: 'crisis',
    category: 'Personal Defense',
    titleKey: 'defenseTitle',
    descKey: 'defenseDesc',
    defaultTitle: 'Self-Defense & Vigilance',
    badgeColor: 'bg-amber',
    accentHex: '#d97706',
    getIcon: (size = 26) => <Shield size={size} />,
    tagline:
      'De-escalation tactics, assertive spatial boundaries, and practical personal safety tool readiness.',
    details: [
      'Project confident posture, steady eye awareness, and purposeful stride to deter opportunistic targeting.',
      'Use firm, loud verbal boundaries ("Step back!") to draw immediate attention from nearby bystanders.',
      'Carry an accessible personal safety alarm or authorized pepper spray in an outer pocket, never buried in a bag.',
      'Maintain at least an arm-and-a-half safety buffer when interacting with strangers in isolated corridors.',
      'If cornered, prioritize creating distance and escaping toward crowded, illuminated areas over prolonged engagement.'
    ],
    checklist: [
      'Alarm in outer pocket',
      'Spatial buffer maintained',
      'Clear verbal boundary',
      'Exit path identified'
    ],
    recommendedTool: {
      label: 'Browse Safety Tips',
      to: '/safety-tips',
      hint: 'Explore 12 practical everyday vigilance and awareness tips.'
    }
  },
  {
    id: '8',
    code: '08',
    filterGroup: 'digital',
    category: 'Rights & Documentation',
    titleKey: 'legalTitle',
    descKey: 'legalDesc',
    defaultTitle: 'Legal Rights & Evidence',
    badgeColor: 'bg-teal',
    accentHex: '#0d9488',
    getIcon: (size = 26) => <Scale size={size} />,
    tagline:
      'Know your Zero FIR rights, digital evidence preservation best practices, and rapid legal support channels.',
    details: [
      'Remember your right to file a Zero FIR at any police station regardless of where the incident occurred.',
      'Preserve original timestamps, screenshots, call logs, and unedited audio/video recordings safely.',
      'Use WatchOver Stealth Audio Vault to capture verbatim ambient recordings stored strictly on-device.',
      'Contact NALSA Free Legal Aid (15100) or Universal Women Helpline (181) for immediate legal guidance.',
      'Write down objective incident details—location, physical description, vehicle number—as soon as you are safe.'
    ],
    checklist: [
      'Timestamps & logs saved',
      'Original media backed up',
      'Zero FIR right known',
      'Helplines 181 / 15100 ready'
    ],
    recommendedTool: {
      label: 'Open Evidence Vault & Helplines',
      to: '/audio-vault',
      hint: 'Capture and export .webm evidence clips locally.'
    }
  }
];

export const getServiceById = (serviceId) => {
  return SERVICES_CATALOG.find((item) => item.id === String(serviceId)) || null;
};
