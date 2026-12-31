# Shiv Enterprises Bus Services

Production-ready, responsive single-page website for **Shiv Enterprises Bus Services** (Talegaon Dabhade, Maval, Pune). Built as a fast, static web application with React, TypeScript, Tailwind CSS, and Framer Motion (`motion`).

## Features

- **Hero & Owner Showcase**: Brand wordmark, clear call-to-action buttons (Call & WhatsApp), and owner contact card.
- **Active Bus Fleet Gallery**: Three-photo showcase with a full-screen lightbox viewer and keyboard/click-to-close support.
- **About Section**: Company overview, animated years/fleet counters, and interactive Mission / Vision tabs.
- **Services**: Four transport service offerings (College Transport, Staff and Corporate Transport, Tours and Trips, Group Bookings) with direct enquiry links.
- **Colleges We Serve**: Bilingual (English / Devanagari) accordion with embedded Google Maps, live GPS directions, and college-specific WhatsApp enquiry links.
- **FAQ Accordion**: Common booking and schedule questions.
- **Contact, Office Map & Email Us**: Embedded office map, validated WhatsApp enquiry form, and two direct `mailto:` email cards (Personal & Business) with one-click Copy-to-Clipboard support.
- **Responsive Navigation**: Sticky header with active section tracking, smooth scrolling aligned below the navbar, mobile hamburger menu, and mobile floating Call/WhatsApp actions.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Animations**: Motion (`motion/react`)

## Project Structure

```text
├── public/
│   └── images/                  # Optimized fleet and owner photos (JPEG)
├── src/
│   ├── components/
│   │   ├── AnimatedCounter.tsx  # Animated numeric stat cards
│   │   ├── CollegesSection.tsx  # Bilingual college routes accordion & maps
│   │   ├── ContactAndEnquirySection.tsx # Contact details, map, form & Email Us
│   │   ├── FloatingActions.tsx  # Mobile Call & global WhatsApp buttons
│   │   ├── Footer.tsx           # Site footer, quick links & credits
│   │   ├── Header.tsx           # Top contact bar, sticky navbar & mobile menu
│   │   ├── ResilientImage.tsx   # Image wrapper with graceful fallback card
│   │   ├── TopBusShowcase.tsx   # Fleet photo grid & full-screen modal
│   │   └── Wordmark.tsx         # Reusable brand wordmark
│   ├── config/
│   │   └── siteData.ts          # Single source of truth for all business data
│   ├── utils/
│   │   ├── clipboard.ts         # Clipboard API helper with legacy fallback
│   │   ├── siteHelpers.ts       # Pure formatting, validation & URL builders
│   │   └── siteHelpers.test.ts  # Unit tests (node:test)
│   ├── App.tsx                  # Main page composition & scroll state
│   ├── index.css                # Global theme tokens & Tailwind v4 entry
│   └── main.tsx                 # React entry point
├── index.html                   # HTML shell & SEO/OpenGraph metadata
├── package.json                 # Dependencies and npm scripts
├── tsconfig.json                # Strict TypeScript configuration
└── vite.config.ts               # Vite build configuration
```

## Getting Started

### Prerequisites

- **Node.js** 18+ (20+ recommended)
- **npm** 9+

### Installation

```bash
npm install
```

> Note: `.npmrc` includes `legacy-peer-deps=true` for seamless installation across npm versions and CI hosts (Vercel, Netlify).

### Development Server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### Type Check & Production Build

```bash
npm run lint
npm run build
```

The production static bundle is generated in `dist/`.

### Preview Production Build Locally

```bash
npm run preview
```

## Updating Business Information

All business facts, contact details, email addresses, fleet photos, services, FAQ items, navigation links, and college route entries live in **`src/config/siteData.ts`**. Optional fields (`OFFICE_TIMINGS`, `OWNER_EMAIL`, `BUS_TYPES`, `SAFETY_FEATURES`, `TESTIMONIALS`) automatically hide their corresponding UI sections when left empty.

## Deployment (Static Hosting)

No backend server or environment variables are required.

- **Vercel / Netlify Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

## License & Credits

Third-party open-source packages are used under their respective licenses (React, Vite, Tailwind CSS, Lucide React, Motion).  
Website designed by MK Website Developers.
