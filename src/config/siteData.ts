export interface TestimonialItem {
  name: string;
  role: string;
  text: string;
}

export interface CollegeItem {
  name: string;
  mapLink: string;
}

export interface SiteDataConfig {
  COMPANY_NAME: string;
  COMPANY_SUBTITLE: string;
  OWNER_NAME: string;
  OWNER_PHONE: string;
  OWNER_EMAIL?: string;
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

export const IMAGES = {
  ownerPhoto: '/assets/aistudio/Screenshot_2026-12-06_205650_fa780030.png',
  topBusPhotos: [
    {
      src: '/assets/aistudio/image_b2de9bfe.png',
      alt: 'Shiv Enterprise White and Yellow Tata Marcopolo Starbus on route',
      caption: 'College & University Route Bus (MH 14 KQ 9842)',
    },
    {
      src: '/assets/aistudio/image_6774a4db.png',
      alt: 'Shiv Enterprise Orange Coach Front View',
      caption: 'Dedicated Campus & Institutional Coach (MH 43 H 7759)',
    },
    {
      src: '/assets/aistudio/image_d80691a0.png',
      alt: 'Shiv Enterprise Tata Marcopolo Starbus Side Profile',
      caption: 'Daily Student & Staff Commute Fleet',
    },
  ],
  heroBus: '/assets/aistudio/image_b2de9bfe.png',
  aboutBus: '/assets/aistudio/image_d80691a0.png',
  services: {
    collegeTransport: '/assets/aistudio/image_b2de9bfe.png',
    staffTransport: '/assets/aistudio/image_d80691a0.png',
    toursAndTrips: '/assets/aistudio/image_6774a4db.png',
    groupBookings: '/assets/aistudio/image_d80691a0.png',
  },
  busTypesDefault: '/assets/aistudio/image_b2de9bfe.png',
};

export const DATA: SiteDataConfig = {
  COMPANY_NAME: 'SHIV ENTERPRISE',
  COMPANY_SUBTITLE: 'Tours and Travels',
  OWNER_NAME: 'Mr. Sagar Kakade',
  OWNER_PHONE: '+91 99704 56805',
  OWNER_EMAIL: '',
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
