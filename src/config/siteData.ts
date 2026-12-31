export interface TestimonialItem {
  name: string;
  role: string;
  text: string;
}

export interface CollegeItem {
  name: string;
  mapLink: string;
}

export interface EmailContactItem {
  id: 'personal' | 'business';
  label: string;
  email: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  image: string;
}

export interface BenefitItem {
  title: string;
  description: string;
  icon: 'clock' | 'users' | 'calendar' | 'compass';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type SectionId = 'home' | 'about' | 'services' | 'colleges' | 'contact';

export interface NavLinkItem {
  id: SectionId;
  label: string;
  footerLabel: string;
  href: `#${SectionId}`;
}

export interface SiteDataConfig {
  COMPANY_NAME: string;
  COMPANY_SUBTITLE: string;
  OWNER_NAME: string;
  OWNER_PHONE: string;
  OWNER_EMAIL?: string;
  EMAIL_CONTACTS: EmailContactItem[];
  OWNER_PHOTO: string;
  OFFICE_ADDRESS: string;
  OFFICE_TIMINGS: string;
  YEARS_IN_BUSINESS: string;
  NUMBER_OF_BUSES: string;
  BUS_TYPES: string[];
  SAFETY_FEATURES: string[];
  TESTIMONIALS: TestimonialItem[];
  COLLEGES: CollegeItem[];
}

export const NAV_LINKS: readonly NavLinkItem[] = [
  { id: 'home', label: 'Home', footerLabel: 'Home', href: '#home' },
  { id: 'about', label: 'About', footerLabel: 'About Us', href: '#about' },
  { id: 'services', label: 'Services', footerLabel: 'Services', href: '#services' },
  { id: 'colleges', label: 'Colleges', footerLabel: 'Colleges We Serve', href: '#colleges' },
  { id: 'contact', label: 'Contact', footerLabel: 'Contact & Enquiry', href: '#contact' },
];

export const IMAGES = {
  ownerPhoto: '/images/owner-sagar-kakade.jpg',
  topBusPhotos: [
    {
      src: '/images/bus-route-front.jpg',
      alt: 'Shiv Enterprises Bus Services White and Yellow Tata Marcopolo Starbus on route',
      caption: 'College & University Route Bus (MH 14 KQ 9842)',
    },
    {
      src: '/images/bus-coach-orange.jpg',
      alt: 'Shiv Enterprises Bus Services Orange Coach Front View',
      caption: 'Dedicated Campus & Institutional Coach (MH 43 H 7759)',
    },
    {
      src: '/images/bus-route-side.jpg',
      alt: 'Shiv Enterprises Bus Services Tata Marcopolo Starbus Side Profile',
      caption: 'Daily Student & Staff Commute Fleet',
    },
  ],
  heroBus: '/images/bus-route-front.jpg',
  aboutBus: '/images/bus-route-side.jpg',
  services: {
    collegeTransport: '/images/bus-route-front.jpg',
    staffTransport: '/images/bus-route-side.jpg',
    toursAndTrips: '/images/bus-coach-orange.jpg',
    groupBookings: '/images/bus-route-side.jpg',
  },
  busTypesDefault: '/images/bus-route-front.jpg',
};

export const SERVICES_LIST: readonly ServiceItem[] = [
  {
    title: 'College Transport',
    description:
      'Daily punctual pickup and drop bus service for university and engineering college students across Maval and Pune.',
    image: IMAGES.services.collegeTransport,
  },
  {
    title: 'Staff and Corporate Transport',
    description:
      'Dedicated daily shift and office commute buses for industrial plants, corporate teams, and manufacturing units.',
    image: IMAGES.services.staffTransport,
  },
  {
    title: 'Tours and Trips',
    description:
      'Comfortable outstation buses for family excursions, pilgrimage tours, educational visits, and weekend getaways.',
    image: IMAGES.services.toursAndTrips,
  },
  {
    title: 'Group Bookings',
    description:
      'Flexible private bus charter solutions tailored to the schedule and group size of your organization or family.',
    image: IMAGES.services.groupBookings,
  },
];

export const DEFAULT_BENEFITS: readonly BenefitItem[] = [
  {
    title: 'On-Time Service',
    description:
      'Disciplined route schedules designed around college lectures, exam timings, and corporate shift hours.',
    icon: 'clock',
  },
  {
    title: 'Comfortable Seating',
    description:
      'Clean, well-maintained interiors with spacious seating for a relaxed daily commute or long-distance trip.',
    icon: 'users',
  },
  {
    title: 'Direct Owner Coordination',
    description:
      'Speak directly with us for route queries, monthly seat registration, or custom group travel planning.',
    icon: 'calendar',
  },
  {
    title: 'Dedicated Route Coverage',
    description:
      'Connecting Talegaon Dabhade, Maval, and surrounding corridors directly to major campuses and industrial hubs.',
    icon: 'compass',
  },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: 'How do I book a monthly college bus seat?',
    answer:
      'Call or WhatsApp us directly with your college name and pickup area. We will confirm seat availability on your route and guide you through the registration process.',
  },
  {
    question: 'How can I confirm exact pickup points and bus timings?',
    answer:
      'Bus timings follow the respective college and company shift schedules. Please call or message us on WhatsApp with your stop location to get the exact arrival and departure schedule.',
  },
  {
    question: 'Do you take private bookings for tours and outstation charters?',
    answer:
      'Yes, we provide buses for outstation tours, picnics, pilgrimages, and institutional excursions. Contact us on phone or WhatsApp with your travel dates and destination.',
  },
  {
    question: 'How do I arrange a group bus booking?',
    answer:
      'For institutional, corporate, or private group bookings, please call or WhatsApp us in advance with your travel date, pickup location, and passenger count so we can reserve the right buses for you.',
  },
  {
    question: 'What is the fastest way to contact Shiv Enterprises Bus Services?',
    answer:
      'You can tap the Call Now or WhatsApp Us buttons anywhere on this page to connect directly with Mr. Sagar Kakade, or visit our office at Shaniwar Peth, Talegaon Dabhade.',
  },
];

export const DATA: SiteDataConfig = {
  COMPANY_NAME: 'Shiv Enterprises Bus Services',
  COMPANY_SUBTITLE: '',
  OWNER_NAME: 'Mr. Sagar Kakade',
  OWNER_PHONE: '+91 99704 56805',
  OWNER_EMAIL: '',
  EMAIL_CONTACTS: [
    {
      id: 'personal',
      label: 'Personal Email',
      email: 'sagarkakade1212@gmail.com',
    },
    {
      id: 'business',
      label: 'Shiv Enterprises Bus Services (Business Email)',
      email: 'shiventerprises12012@gmail.com',
    },
  ],
  OWNER_PHOTO: IMAGES.ownerPhoto,
  OFFICE_ADDRESS: '216 SHANIWAR PETH TALEGAON DABHADE TEL MAVAL PUNE',
  OFFICE_TIMINGS: '',
  YEARS_IN_BUSINESS: '12',
  NUMBER_OF_BUSES: '21+ Buses',
  BUS_TYPES: [],
  SAFETY_FEATURES: [],
  TESTIMONIALS: [],
  COLLEGES: [
    {
      name: 'Pimpri Chinchwad University\nपिंपरी चिंचवाड़ यूनिवर्सिटी',
      mapLink: 'https://maps.app.goo.gl/SnxnZgVEiDrnRgbX8?g_st=aw',
    },
    {
      name: "Indrayani Vidya Mandir's Yashoda Mahadeo Kakade College of Engineering\nइंद्रायणी विद्या मंदिर'स यशोदा महादेव काकडे कॉलेज ऑफ इंजीनियरिंग",
      mapLink: 'https://maps.app.goo.gl/gtF7GntvJxiaTCUr9?g_st=aw',
    },
    {
      name: 'Maharashtra Institute of Medical Education and Research\nमहाराष्ट्र वैद्यकीय शिक्षण व संशोधन संस्था',
      mapLink: 'https://maps.app.goo.gl/DC87mtaB7LV6mKoE7?g_st=aw',
    },
    {
      name: 'KINETIC ELECTRIC MOTOR CO. PVT. LTD.\nकायनेटिक इलेक्ट्रिक मोटर को. पर्वत. लि.',
      mapLink: 'https://maps.app.goo.gl/oVCvnT6y9GiTFpau5?g_st=aw',
    },
    {
      name: 'Poona Shims Private Limited\nपुणे शिम्स प्राइवेट लिमिटेड',
      mapLink: 'https://maps.app.goo.gl/yH86CR6e1bT3kgYKA?g_st=aw',
    },
    {
      name: "PCET's Nutan Maharashtra Institute of Engineering and Technology, Pune\nनूतन महाराष्ट्र इंस्टीट्यूट ऑफ इंजीनियरिंग एंड टेक्नोलॉजी, पुणे",
      mapLink: 'https://maps.app.goo.gl/DiQsm1BkhzMhGTde8?g_st=aw',
    },
  ],
};
