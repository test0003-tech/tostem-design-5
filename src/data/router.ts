'use client';

import { create } from 'zustand';

export type Route = {
  path: string;
  title: string;
  description?: string;
};

// Navigation structure
export const NAV_STRUCTURE = {
  about: {
    label: 'ABOUT TOSTEM',
    children: [
      { path: '/about-tostem', label: 'About Tostem' },
      { path: '/directors-message', label: "Leader's Message" },
      { path: '/our-purpose-and-behaviour', label: 'Our Purpose And Behaviour' },
      { path: '/lixil-window-system', label: 'LIXIL Window System' },
      { path: '/awards', label: 'Awards' },
      { path: '/total-housing-solutions', label: 'Total Housing Solutions' },
    ],
  },
  why: {
    label: 'WHY TOSTEM',
    children: [
      { path: '/japanese-innovation', label: 'Japanese Innovation' },
      { path: '/pre-engineered-system-windows', label: 'Pre Engineered System Windows' },
      { path: '/quality-assurance-and-services', label: 'Quality Assurance and Testing' },
      { path: '/soundproof-window-door-performance', label: 'TOSTEM Product Performance' },
      { path: '/anodized-aluminum-windows-surface-colour-protection', label: 'Surface & Colour Protection' },
      { path: '/anodised-aluminium-windows-doors-colour', label: 'Anodised Aluminium Window' },
      { path: '/soundproof-insulated-doors-and-windows', label: 'Sound Insulated Doors and Windows' },
    ],
  },
  product: {
    label: 'OUR PRODUCT',
    children: [
      {
        path: '/categories/aluminium-doors-design-prices',
        label: 'Aluminium Doors',
        subChildren: [
          { path: '/designs/aluminium-sliding-doors', label: 'Sliding Doors' },
          { path: '/designs/aluminium-casement-doors', label: 'Casement Doors' },
          { path: '/designs/aluminium-french-doors', label: 'French Doors' },
          { path: '/designs/aluminium-bi-folding-doors', label: 'Folding (Bi Fold) Doors' },
          { path: '/designs/aluminium-corner-slider-door', label: 'Corner Slider Door' },
          { path: '/designs/aluminium-slide-fold-doors', label: 'Slide and Fold Doors' },
          { path: '/designs/ventilation-doors', label: 'Ventilation Doors' },
        ],
        series: [
          { path: '/series/grants-windows-doors-series', label: 'Grants' },
          { path: '/series/atis-windows-doors-series', label: 'ATIS' },
          { path: '/series/we-plus-windows-doors-series', label: 'We Plus' },
          { path: '/series/we-70-windows-doors-series', label: 'We 70' },
        ],
      },
      {
        path: '/categories/aluminium-windows-design-prices',
        label: 'Aluminium Windows',
        subChildren: [
          { path: '/designs/aluminium-sliding-windows', label: 'Sliding Windows' },
          { path: '/designs/aluminium-casement-windows', label: 'Casement Windows' },
          { path: '/designs/aluminium-hung-awning-windows', label: 'Awning Windows' },
          { path: '/designs/aluminium-fixed-window', label: 'Fixed Windows' },
          { path: '/designs/aluminium-glass-to-glass-corner-window', label: 'Glass To Glass Corner Windows' },
          { path: '/designs/aluminium-french-windows', label: 'French Windows' },
          { path: '/designs/aluminium-tilt-slide-windows', label: 'Tilt and Slide Windows' },
          { path: '/designs/aluminium-slit-windows', label: 'Slit Windows' },
          { path: '/designs/aluminium-vertical-sliding-windows', label: 'Vertical Sliding Windows' },
        ],
        series: [
          { path: '/series/grants-windows-doors-series', label: 'Grants' },
          { path: '/series/atis-windows-doors-series', label: 'ATIS' },
          { path: '/series/we-plus-windows-doors-series', label: 'We Plus' },
          { path: '/series/we-70-windows-doors-series', label: 'We 70' },
        ],
      },
      {
        path: '/categories/steel-entrance-doors',
        label: 'Steel Entrance Doors',
        subChildren: [
          { path: '/designs/giesta-doors', label: 'Giesta Doors' },
          { path: '/designs/giesta-ventilation-doors', label: 'Giesta with Ventilation' },
        ],
      },
      {
        path: '/categories/airflow-system',
        label: 'Airflow System',
        subChildren: [
          { path: '/designs/giesta-ventilation-doors', label: 'GIESTA Airflow' },
          { path: '/designs/ventilation-doors', label: 'Ventilation Doors' },
          { path: '/designs/ventilation-slots', label: 'Ventilation Slot' },
          { path: '/products/aluminum-louver', label: 'Aluminium Louvers' },
          { path: '/products/glass-louver', label: 'Glass Louvers' },
        ],
        series: [
          { path: '/series/we-70-windows-doors-series', label: 'We 70' },
        ],
      },
      {
        path: '/categories/aluminium-building-architectural-facades',
        label: 'Façades',
        subChildren: [
          { path: '/products/facade-curtain-wall', label: 'Curtain Wall Facades' },
          { path: '/products/facade-store-front', label: 'Store Front Facades' },
        ],
      },
      {
        path: '/categories/aluminium-interior-door',
        label: 'Interior',
        subChildren: [
          { path: '/designs/hanging-door', label: 'Hanging Doors' },
          { path: '/designs/swing-door', label: 'Swing Doors' },
          { path: '/designs/fixed-divider', label: 'Fixed Divider' },
        ],
      },
    ],
  },
  experience: {
    label: 'DRIVING EXPERIENCE',
    children: [
      { path: '/e-catalogue', label: 'E-Catalogue' },
      { path: '/modern-window-door-design', label: 'Modern Window & Door Design' },
      { path: '/gallery', label: 'Gallery' },
    ],
  },
  tada: {
    label: 'TADA',
    children: [
      { path: '/tada/tada-2025', label: 'TADA 2025' },
      { path: '/tada/tada-2024', label: 'TADA 2024' },
      { path: '/tada/tada-2023', label: 'TADA 2023' },
    ],
  },
  knowledge: {
    label: 'KNOWLEDGE EXPERIENCE',
    children: [
      { path: '/what-is-pre-engineered-system-window', label: 'Pre Engineered System Windows' },
      { path: '/planning-a-system-window', label: 'Planning a System Window' },
      { path: '/system-aluminum-windows', label: 'System Aluminum Windows' },
      { path: '/blog', label: 'Blog' },
      { path: '/glossary', label: 'Glossary' },
    ],
  },
  reach: {
    label: 'REACH US',
    children: [
      { path: '/contact', label: 'TOSTEM Offices' },
      { path: '/get-quotation', label: 'Get Quotation' },
    ],
  },
} as const;

// Footer links
export const FOOTER_LINKS = {
  quickLinks: [
    { path: '/get-quotation', label: 'Get Quotation' },
    { path: '/testimonials', label: 'Testimonials' },
    { path: '/career', label: 'Career' },
    { path: '/blog', label: 'Knowledge Centre' },
    { path: '/awards', label: 'Awards' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/glossary', label: 'Glossary' },
  ],
  legal: [
    { path: '/privacy-policy', label: 'Privacy Policy' },
    { path: '/csr-policy', label: 'CSR Policy' },
  ],
};

// Router store
interface RouterState {
  currentPath: string;
  navigate: (path: string) => void;
}

export const useRouter = create<RouterState>((set) => ({
  currentPath: typeof window !== 'undefined'
    ? window.location.hash.slice(1) || '/'
    : '/',
  navigate: (path: string) => {
    window.location.hash = path;
    set({ currentPath: path });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },
}));

// Listen for hash changes
if (typeof window !== 'undefined') {
  window.addEventListener('hashchange', () => {
    const path = window.location.hash.slice(1) || '/';
    useRouter.setState({ currentPath: path });
  });
}
