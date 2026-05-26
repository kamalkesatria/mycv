export type Project = {
  slug: string
  name: string
  shortName: string
  category: string
  tagline: string
  client: string
  location: string
  period: string
  summary: string
  description: string
  responsibilities: string[]
  features?: string[]
  techStack: string[]
  screenshots: { src: string; caption: string; orientation?: 'portrait' | 'landscape' }[]
  accentColor: string
}

export const projects: Project[] = [
  {
    slug: '5dcc',
    name: '5DCC — Airport Operations Platform',
    shortName: '5DCC',
    category: 'Enterprise Web Platform',
    tagline: 'Centralized airport operations management',
    client: 'Hong Kong International Airport',
    location: 'Hong Kong',
    period: 'Jan 2021 – Present',
    summary:
      '5DCC is an enterprise operational management platform used to support airport operations at Hong Kong International Airport. The system manages operational workflows, coordination, data monitoring, reporting, and communication between multiple airport teams and services.',
    description:
      'A centralized business operations platform built on backend integrations, middleware services, scheduled notifications, and database-driven processing — ensuring smooth and efficient airport operations across multiple operational teams.',
    responsibilities: [
      'Developed and built web application features from the ground up',
      'Architected and optimized MySQL stored procedures and backend logic',
      'Implemented bug fixes, troubleshooting, and production support',
      'Designed and integrated APIs and middleware services',
      'Established deployment pipelines and environment management (SIT / UAT / PREPROD)',
      'Led cross-functional collaboration for feature development and issue resolution',
    ],
    techStack: ['Node.js', 'AngularJS', 'TypeScript', 'MySQL', 'Stored Procedures', 'Jenkins', 'AWS', 'Linux'],
    screenshots: [
      { src: '/projects/5dcc-dashboard.png', caption: 'Operations Dashboard — Real-time staff clocking, task summary & notifications', orientation: 'landscape' },
      { src: '/projects/5dcc-locations.png', caption: 'Airport Locations View — Interactive map of operational zones across HKIA', orientation: 'landscape' },
    ],
    accentColor: '#06B6D4',
  },
  {
    slug: 'istaff',
    name: 'iStaff — Mobile Workforce Management',
    shortName: 'iStaff',
    category: 'Mobile Application',
    tagline: 'Mobile workforce management for airport staff',
    client: 'Hong Kong International Airport',
    location: 'Hong Kong',
    period: 'Jan 2021 – Present',
    summary:
      'iStaff is a mobile workforce management application supporting operational staff activities within Hong Kong International Airport. Staff can access operational information, receive notifications, submit and retrieve real-time data, and coordinate daily airport-related activities through mobile devices.',
    description:
      'Cross-platform mobile app (iOS & Android) that integrates with backend systems and APIs to improve operational efficiency, communication, and workforce mobility across airport operations.',
    responsibilities: [
      'Supported and maintained mobile application ecosystem',
      'Handled backend API integration and middleware connectivity',
      'Troubleshot mobile-related issues and service interruptions',
      'Improved application stability and operational performance',
      'Coordinated with frontend/mobile developers and stakeholders for enhancements',
    ],
    techStack: ['Ionic', 'Angular', 'TypeScript', 'Capacitor', 'Node.js APIs', 'iOS', 'Android'],
    screenshots: [
      { src: '/projects/istaff-login.png', caption: 'Login Screen — Secure authentication with airport account & PICS consent', orientation: 'portrait' },
      { src: '/projects/istaff-tasks.png', caption: 'Task Queue — Urgent, High, Normal task triage for operational staff', orientation: 'portrait' },
    ],
    accentColor: '#10B981',
  },
  {
    slug: 'iwatch',
    name: 'iWatch — Smartwatch Companion',
    shortName: 'iWatch',
    category: 'Wearable Application',
    tagline: 'Real-time operational alerts on the wrist',
    client: 'Hong Kong International Airport',
    location: 'Hong Kong',
    period: 'Jan 2021 – Present',
    summary:
      'iWatch is a smartwatch extension of the iStaff ecosystem developed to support real-time airport operational activities at Hong Kong International Airport. Designed for operational staff to receive instant notifications, task updates, and operational messages directly from wearable devices.',
    description:
      'A native Android Wear OS application that delivers real-time notifications, task synchronization, and operational workflow interactions to frontline staff — improving mobility, responsiveness, and communication efficiency during daily airport operations.',
    responsibilities: [
      'Developed and maintained smartwatch application using Java, Android Studio, and Wear OS technologies',
      'Integrated the smartwatch application with backend operational systems and APIs',
      'Implemented real-time notifications, task synchronization, message alerts, and operational workflow interactions',
      'Supported communication between mobile apps, middleware services, and wearable devices',
      'Worked on bug fixing, performance improvements, and deployment support',
      'Ensured smooth synchronization between airport operational systems and wearable devices',
    ],
    features: [
      'Real-time operational notifications',
      'Task monitoring and updates',
      'Staff communication alerts',
      'Lightweight wearable UI for operational efficiency',
      'Backend-driven synchronization with airport operational systems',
    ],
    techStack: ['Java', 'Android Studio', 'Wear OS', 'Android SDK', 'REST APIs', 'Push Notifications'],
    screenshots: [
      { src: '/projects/iwatch-home.jpeg', caption: 'Home Screen — Quick access to Notifications, Messages & Tasks on wearable', orientation: 'portrait' },
    ],
    accentColor: '#F59E0B',
  },
  {
    slug: 'bujishu',
    name: 'Bujishu — Furniture E-Commerce',
    shortName: 'Bujishu',
    category: 'Mobile E-Commerce',
    tagline: 'Cross-platform furniture & home living shopping',
    client: 'Bujishu',
    location: 'Malaysia',
    period: 'Mar 2020 – Dec 2020',
    summary:
      'A cross-platform e-commerce mobile application focused on furniture and home living products. Users can browse products, manage shopping carts, place orders, and enjoy a modern mobile shopping experience.',
    description:
      'Built with Flutter & Dart and designed with responsive UI/UX, Bujishu integrates with backend services to support product management, customer interactions, and complete order workflows — all wrapped in an elegant dark gold-accented brand experience.',
    responsibilities: [
      'Developed mobile application using Flutter and Dart',
      'Built responsive and modern mobile UI components',
      'Integrated RESTful APIs for product listing, user authentication, cart management, and order processing',
      'Implemented state management and mobile navigation flow',
      'Supported backend integration and real-time data synchronization',
      'Performed testing, bug fixing, and performance optimization',
    ],
    features: [
      'Product catalog browsing',
      'Shopping cart and checkout flow',
      'User account management',
      'Order management',
      'Mobile-responsive UI/UX',
      'API-driven dynamic content integration',
    ],
    techStack: ['Flutter', 'Dart', 'REST APIs', 'State Management', 'Mobile UI/UX', 'Android', 'iOS'],
    screenshots: [
      { src: '/projects/bujishu-login.png', caption: 'Login Screen — Branded sign-in with elegant dark gold aesthetic', orientation: 'portrait' },
      { src: '/projects/bujishu-home.png', caption: 'Home & Categories — Browse Bedsheet, Curtain, Lighting, Renovation, Carpet & Paint', orientation: 'portrait' },
      { src: '/projects/bujishu-catalog.png', caption: 'Product Catalog — Multi Needs section featuring LED, Ceiling lights, Wall lights & Table Lamps', orientation: 'portrait' },
    ],
    accentColor: '#E8B65C',
  },
  {
    slug: 'linehaul',
    name: 'Linehaul — GDEX Logistics App',
    shortName: 'Linehaul',
    category: 'Mobile Logistics',
    tagline: 'Hub-to-hub logistics operations on Android',
    client: 'GD Express Sdn Bhd (GDEX)',
    location: 'Malaysia',
    period: 'Jan 2019 – Feb 2020',
    summary:
      'A native Android logistics application for GDEX that supports linehaul operations between logistics hubs. It manages loading and unloading of parcels and cargo during hub-to-hub transportation — helping operational staff track and process shipments efficiently in real-time.',
    description:
      'Built with offline-first architecture so warehouse and operational staff can keep working even without internet connectivity. The app captures all activity locally, then synchronizes with backend systems the moment the network is back — essential for fast-moving logistics environments.',
    responsibilities: [
      'Developed the application using Native Android, Java, and Android Studio',
      'Built offline-first functionality to allow operations without internet connectivity',
      'Implemented local data storage and synchronization mechanisms',
      'Developed barcode/parcel scanning workflows for operational efficiency',
      'Integrated backend APIs and synchronization services when connection becomes available',
      'Optimized application performance for operational and warehouse environments',
      'Performed troubleshooting, maintenance, and enhancement support',
    ],
    features: [
      'Load and unload parcel management',
      'Hub-to-hub shipment tracking',
      'Offline operation support without internet connection',
      'Data synchronization when network reconnects',
      'Real-time operational workflow handling',
      'Barcode/parcel scanning support',
    ],
    techStack: ['Native Android', 'Java', 'Android Studio', 'SQLite', 'REST APIs', 'Barcode Scanning', 'Offline Sync'],
    screenshots: [
      { src: '/projects/linehaul-login.png', caption: 'Login Screen — Staff authentication into the GDEX linehaul system', orientation: 'portrait' },
      { src: '/projects/linehaul-dashboard.png', caption: 'Operations Dashboard — Live load / unload / on-hand totals with Depart, Arrive & Report actions', orientation: 'portrait' },
      { src: '/projects/linehaul-load.png', caption: 'Load Workflow — Route group selection, vehicle assignment & manifest scanning', orientation: 'portrait' },
    ],
    accentColor: '#DC2626',
  },
  {
    slug: 'kita',
    name: 'KITA — GDEX Courier App',
    shortName: 'KITA',
    category: 'Mobile Courier',
    tagline: 'Last-mile parcel delivery for couriers',
    client: 'GD Express Sdn Bhd (GDEX)',
    location: 'Malaysia',
    period: 'Jan 2019 – Feb 2020',
    summary:
      'A native Android mobile application for GDEX that supports courier delivery operations from logistics hubs to end receivers. KITA empowers couriers to manage parcel delivery workflows, shipment tracking, and delivery status updates efficiently throughout their daily operations.',
    description:
      'Designed for field couriers operating across Malaysia, KITA captures every delivery action — scan, handover, claim — and works seamlessly even when network coverage drops. The moment a courier is back online, all activity is silently synchronized with the backend, ensuring no shipment goes unaccounted for.',
    responsibilities: [
      'Developed the application using Native Android, Java, and Android Studio',
      'Implemented offline-first functionality to support delivery operations without stable internet connection',
      'Developed local storage and background synchronization mechanisms',
      'Integrated barcode/parcel scanning features for shipment handling',
      'Integrated backend APIs for delivery status synchronization and operational tracking',
      'Optimized application performance for field courier usage',
      'Performed maintenance, troubleshooting, and feature enhancements',
    ],
    features: [
      'Parcel delivery management',
      'Delivery status updates',
      'Hub-to-receiver shipment handling',
      'Offline operation support',
      'Data synchronization when internet reconnects',
      'Barcode/parcel scanning support',
      'Real-time operational tracking',
    ],
    techStack: ['Native Android', 'Java', 'Android Studio', 'SQLite', 'REST APIs', 'Barcode Scanning', 'Background Sync'],
    screenshots: [
      { src: '/projects/kita-login.png', caption: 'Login Screen — Courier sign-in with the iconic KITA running-courier logo', orientation: 'portrait' },
      { src: '/projects/kita-dashboard.png', caption: 'Dashboard — Available Jobs, Pending Jobs, Handover Jobs & Claim summary at a glance', orientation: 'portrait' },
      { src: '/projects/kita-scan.png', caption: 'Scan Runsheet — Bulk consignment scanning with offline support for field operations', orientation: 'portrait' },
    ],
    accentColor: '#8BC34A',
  },
  {
    slug: 'stratagem',
    name: 'Stratagem — Strategic War Simulation',
    shortName: 'Stratagem',
    category: 'Browser Game · Side Project',
    tagline: 'Browser-based multiplayer strategic war simulation',
    client: 'Side Project',
    location: 'Independent',
    period: 'Jun 2025 – Dec 2025',
    summary:
      'A browser-based multiplayer strategic war simulation game designed for training and simulation purposes. The platform features turn-based gameplay mechanics, strategic decision-making systems, operational planning modules, and real-time player interactions — simulating mission execution, operational coordination, and foreign influence scenarios within a competitive strategic environment.',
    description:
      'Built around a tactical command-center aesthetic, Stratagem lets players take on roles like Strategist or Ambassador, coordinate factions, deploy units across regions, and engage in multi-phase warfare. The system simulates real strategic dynamics — alliance status, threat levels, region control, and operational funds — all wrapped in a real-time multiplayer environment hosted on AWS.',
    responsibilities: [
      'Developed frontend and system workflows for browser-based gameplay',
      'Worked on multiplayer game logic and turn-based mechanics',
      'Supported mission, operation, battle, and foreign influence phases',
      'Developed responsive UI/UX for strategic simulation interfaces',
      'Integrated backend APIs and real-time game data synchronization',
      'Participated in system architecture, feature enhancement, and debugging',
      'Supported deployment and cloud hosting environment on AWS',
    ],
    features: [
      'Multiplayer strategic simulation gameplay',
      'Turn-based mission and operation phases',
      'Real-time player interaction and synchronization',
      'Strategic planning and battle simulation',
      'Role-based gameplay (e.g. Strategist, Ambassador)',
      'Browser-based responsive interface',
      'Cloud-hosted infrastructure support',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Real-time Sync', 'AWS', 'Game Logic', 'Responsive UI'],
    screenshots: [
      { src: '/projects/stratagem-intel.png', caption: 'Intel Briefing — Tactical command center: Operation Ghillean Conquest with active factions, threat level & deployment controls', orientation: 'landscape' },
      { src: '/projects/stratagem-map.png', caption: 'Trial Map — Multi-region tactical map with faction territories (Alpha, Sigma, Beta, Omega, Rho, Theta, Gamma, Delta) and battle controls', orientation: 'landscape' },
    ],
    accentColor: '#22D3A8',
  },
  {
    slug: 'backend-services',
    name: 'Backend & Middleware Services — Multi-Platform Integration',
    shortName: 'Backend Services',
    category: 'Enterprise Backend',
    tagline: 'Unified API infrastructure powering three platforms',
    client: 'Hong Kong International Airport',
    location: 'Hong Kong',
    period: 'Jan 2021 – Present',
    summary:
      'Core backend and middleware services architected to support 5DCC (web operations platform), iStaff (mobile workforce app), and iWatch (smartwatch companion). A unified API layer providing real-time data synchronization, task management, authentication, and operational coordination across all three client applications.',
    description:
      'Designed as a scalable, multi-tenant backend infrastructure using Node.js and MySQL, with advanced middleware services for API gateway, authentication, message queuing, and data synchronization. This backbone ensures seamless communication between web, mobile, and wearable platforms while maintaining data consistency and real-time updates across all operational systems.',
    responsibilities: [
      'Architected and built RESTful APIs serving web, mobile, and wearable platforms simultaneously',
      'Designed and implemented MySQL database schema with complex stored procedures for operational workflows',
      'Developed middleware services for authentication, authorization, and role-based access control',
      'Implemented real-time data synchronization mechanisms for cross-platform updates',
      'Built message queuing and notification systems for task distribution and alerts',
      'Optimized API performance and database queries for high-concurrency operations',
      'Integrated third-party services and legacy systems with modern API patterns',
      'Established CI/CD pipelines and deployment automation across multiple environments',
    ],
    features: [
      'Unified REST API for web, mobile, and wearable clients',
      'Real-time data synchronization and event streaming',
      'Role-based access control and multi-tenant support',
      'Advanced MySQL stored procedures for complex business logic',
      'Message queuing for asynchronous task processing',
      'Push notification system for real-time alerts',
      'Comprehensive logging and monitoring infrastructure',
      'Automated deployment and scaling capabilities',
    ],
    techStack: ['Node.js', 'Express.js', 'MySQL', 'Stored Procedures', 'REST APIs', 'Message Queue', 'Authentication', 'Jenkins', 'AWS', 'Linux'],
    screenshots: [],
    accentColor: '#3B82F6',
  },
]

export function getProject(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug)
}
