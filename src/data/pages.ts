// All page content data for the Tostem India website
// Content sourced from https://www.tostemindia.com/

export interface PageData {
  path: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  hero?: {
    title: string;
    subtitle?: string;
    description?: string;
    image?: string;
    cta?: { label: string; path: string };
  };
  sections: Section[];
  breadcrumb: { label: string; path: string }[];
}

export interface Section {
  type: 'text' | 'features' | 'image-text' | 'cards' | 'gallery' | 'stats' | 'cta' | 'accordion' | 'timeline' | 'testimonials' | 'video';
  title?: string;
  subtitle?: string;
  content?: string;
  items?: Array<{
    title?: string;
    description?: string;
    image?: string;
    icon?: string;
    link?: string;
    items?: Array<{ title: string; description: string }>;
  }>;
  image?: string;
  imageAlt?: string;
  reverse?: boolean;
}

export const PAGES: Record<string, PageData> = {
  // ==================== ABOUT TOSTEM ====================
  '/about-tostem': {
    path: '/about-tostem',
    title: 'About Tostem',
    metaTitle: 'Tostem System Windows - Tostem India | Leading Aluminium Windows, Doors Manufacturer',
    metaDescription: 'TOSTEM is a globally trusted Japanese brand known for its high-quality aluminium windows and doors. Part of LIXIL Group, we blend thoughtful design with practical functionality.',
    hero: {
      title: 'About Tostem',
      subtitle: 'World\'s Leading Aluminium Windows & Doors Brand',
      description: 'TOSTEM is a globally trusted Japanese brand known for its high-quality aluminium windows and doors. With a legacy of over 100 years, we blend thoughtful design with practical functionality, setting global benchmarks in the building materials industry.',
      image: 'https://www.tostemindia.com/wp-content/uploads/2021/03/av-bg-1.jpg',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'About Tostem', path: '/about-tostem' }],
    sections: [
      {
        type: 'image-text',
        title: 'A Legacy of Excellence',
        description: 'TOSTEM, a proud member of the LIXIL Group, has been at the forefront of the building materials industry for over a century. Our commitment to innovation, quality, and design excellence has made us a trusted name in aluminium windows and doors across the globe.\n\nOur products are developed to withstand the harshest weather conditions, setting new quality benchmarks and yardsticks in the industry. Each product is built to meet international testing standards and features our patented TEXGUARD coating, offering long-lasting protection and scratch resistance for up to 40 years.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/japanese-technology-a.jpg',
        imageAlt: 'Tostem Legacy',
      },
      {
        type: 'stats',
        title: 'TOSTEM by the Numbers',
        items: [
          { title: '100+', description: 'Years of Legacy' },
          { title: '50+', description: 'Countries Worldwide' },
          { title: '40', description: 'Years of TEXGUARD Protection' },
          { title: '4', description: 'International Design Awards' },
        ],
      },
      {
        type: 'features',
        title: 'What Sets Us Apart',
        items: [
          { title: 'Japanese Innovation', description: 'Born from Japanese engineering excellence, our products combine cutting-edge technology with timeless design principles.', icon: 'innovation' },
          { title: 'Pre-Engineered System', description: 'Our pre-engineered system windows are manufactured with precision in controlled factory environments, ensuring consistent quality.', icon: 'engineering' },
          { title: 'TEXGUARD Technology', description: 'Our patented TEXGUARD coating provides superior surface protection with scratch resistance lasting up to 40 years.', icon: 'shield' },
          { title: 'Award-Winning Design', description: 'Recognized with prestigious international awards including Red Dot, iF, Best100, and German Design Awards.', icon: 'award' },
        ],
      },
      {
        type: 'cta',
        title: 'Discover Our Products',
        content: 'Explore our range of premium aluminium windows and doors crafted with Japanese precision.',
        items: [{ title: 'View Products', link: '/categories/aluminium-doors-design-prices' }],
      },
    ],
  },

  '/directors-message': {
    path: '/directors-message',
    title: "Leader's Message",
    metaTitle: "Leader's Message - Tostem India",
    metaDescription: "Read the leader's message from Tostem India. Discover our vision for transforming India's window and door industry with Japanese innovation and technology.",
    hero: {
      title: "Leader's Message",
      subtitle: 'Vision for Excellence',
      image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/pre-engineered-a.jpg',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'About Tostem', path: '/about-tostem' }, { label: "Leader's Message", path: '/directors-message' }],
    sections: [
      {
        type: 'image-text',
        title: 'A Message from Our Leadership',
        description: 'At TOSTEM India, we believe that every window and door we create is more than just a product — it is a promise of quality, innovation, and enduring value.\n\nAs part of the LIXIL Group, we bring over a century of Japanese engineering excellence to India. Our mission is to transform the way India experiences windows and doors, by offering products that are not just functional, but are crafted to enhance the living experience.\n\nWe are committed to making homes and commercial spaces more comfortable, secure, and beautiful. Our pre-engineered system windows are a testament to this commitment — combining world-class technology with designs that are tailored for Indian conditions.\n\nWe invite you to experience the TOSTEM difference — where Japanese innovation meets Indian aspirations.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/window1.jpg',
        imageAlt: 'Tostem India Leader',
      },
      {
        type: 'features',
        title: 'Our Guiding Principles',
        items: [
          { title: 'Customer First', description: 'Every decision we make is guided by our commitment to delivering the best experience for our customers.', icon: 'heart' },
          { title: 'Innovation', description: 'We continuously push the boundaries of what is possible in window and door technology.', icon: 'innovation' },
          { title: 'Quality', description: 'We maintain the highest standards of quality in every product we create.', icon: 'shield' },
          { title: 'Sustainability', description: 'We are committed to sustainable practices that protect our environment for future generations.', icon: 'leaf' },
        ],
      },
    ],
  },

  '/our-purpose-and-behaviour': {
    path: '/our-purpose-and-behaviour',
    title: 'Our Purpose And Behaviour',
    metaTitle: 'Our Purpose And Behaviour - Tostem India',
    metaDescription: 'Learn about TOSTEM India\'s purpose and behavioural principles that guide our commitment to delivering world-class aluminium windows and doors.',
    hero: {
      title: 'Our Purpose & Behaviour',
      subtitle: 'Guided by Values, Driven by Excellence',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'About Tostem', path: '/about-tostem' }, { label: 'Our Purpose And Behaviour', path: '/our-purpose-and-behaviour' }],
    sections: [
      {
        type: 'text',
        title: 'Our Purpose',
        content: 'At TOSTEM, our purpose is to create better living spaces through innovative window and door solutions. We believe that the spaces we inhabit shape our lives, and the products we create are fundamental to enhancing the quality of those spaces.\n\nWe are driven by a simple yet powerful vision: to make every home and building in India benefit from world-class windows and doors that offer superior performance, aesthetics, and durability.',
      },
      {
        type: 'features',
        title: 'Our Core Behaviours',
        items: [
          { title: 'Integrity', description: 'We act with honesty and transparency in everything we do. Our relationships with customers, partners, and colleagues are built on trust and mutual respect.', icon: 'shield' },
          { title: 'Excellence', description: 'We strive for excellence in every aspect of our business. From product design to customer service, we set the highest standards and work relentlessly to exceed them.', icon: 'star' },
          { title: 'Collaboration', description: 'We believe in the power of teamwork. By working together across functions and geographies, we achieve outcomes that are greater than the sum of their parts.', icon: 'users' },
          { title: 'Innovation', description: 'We embrace change and continuously seek new and better ways to serve our customers. Our Japanese heritage of continuous improvement (Kaizen) is at the heart of our culture.', icon: 'innovation' },
          { title: 'Respect', description: 'We treat everyone with dignity and respect. We value diversity and create an inclusive environment where every voice is heard and valued.', icon: 'heart' },
          { title: 'Responsibility', description: 'We take ownership of our actions and their impact. We are committed to sustainable practices and making a positive contribution to the communities we serve.', icon: 'globe' },
        ],
      },
    ],
  },

  '/lixil-window-system': {
    path: '/lixil-window-system',
    title: 'LIXIL Window System',
    metaTitle: 'LIXIL Window System - Tostem India',
    metaDescription: 'TOSTEM is part of LIXIL Group, a global leader in housing and building materials. Learn about LIXIL Window System and our commitment to quality.',
    hero: {
      title: 'LIXIL Window System',
      subtitle: 'Part of a Global Leader',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'About Tostem', path: '/about-tostem' }, { label: 'LIXIL Window System', path: '/lixil-window-system' }],
    sections: [
      {
        type: 'image-text',
        title: 'LIXIL: A Global Powerhouse',
        description: 'LIXIL is a global leader in housing and building materials, with operations in over 150 countries. As part of the LIXIL Group, TOSTEM benefits from world-class research and development, cutting-edge manufacturing technology, and a global network of expertise.\n\nLIXIL Window Systems Private Limited is the Indian arm of LIXIL\'s window business, bringing the renowned TOSTEM brand of aluminium windows and doors to the Indian market. Our state-of-the-art manufacturing facility in Gurgaon, Haryana, produces world-class products that meet the highest international standards.\n\nWith LIXIL\'s backing, we are able to invest in the latest technology and innovation, ensuring that our customers always receive the best products and services.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/test-global-standard.png',
        imageAlt: 'LIXIL Window System Facility',
      },
      {
        type: 'stats',
        title: 'LIXIL at a Glance',
        items: [
          { title: '150+', description: 'Countries' },
          { title: '70,000+', description: 'Employees Worldwide' },
          { title: '₹1.5T+', description: 'Annual Revenue' },
          { title: '100+', description: 'Years of Heritage' },
        ],
      },
    ],
  },

  '/awards': {
    path: '/awards',
    title: 'Awards',
    metaTitle: 'Awards - Tostem India',
    metaDescription: 'Although TOSTEM Grandel 2 Type 152 is an industrially manufactured product made entirely of metal, it conveys warmth through its refined surface and ergonomic design.',
    hero: {
      title: 'Awards & Recognition',
      subtitle: 'Internationally Acclaimed Design Excellence',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'About Tostem', path: '/about-tostem' }, { label: 'Awards', path: '/awards' }],
    sections: [
      {
        type: 'text',
        title: 'Award-Winning Products',
        content: 'Our products have been recognized with some of the most prestigious international design awards. These accolades are a testament to our unwavering commitment to design excellence, innovation, and quality. Each award reinforces our position as a global leader in aluminium windows and doors.',
      },
      {
        type: 'cards',
        title: 'Our Prestigious Awards',
        items: [
          { title: 'Red Dot Design Award', description: 'The Red Dot Design Award is one of the world\'s largest and most distinguished design competitions. TOSTEM products have been recognized for their exceptional design quality and innovation.', image: 'https://www.tostemindia.com/wp-content/uploads/2024/05/redot_img.jpg' },
          { title: 'iF Design Award', description: 'The iF Design Award is a globally recognized symbol of outstanding design achievement. TOSTEM products have earned this prestigious recognition for their innovative approach and aesthetic excellence.', image: 'https://www.tostemindia.com/wp-content/uploads/2024/05/if_designed.jpg' },
          { title: 'Best100 Award', description: 'The Best100 award recognizes the top 100 products across all categories. TOSTEM\'s inclusion in this elite group highlights the exceptional quality and design of our products.', image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/japanese-technology-a.jpg' },
          { title: 'German Design Award', description: 'The German Design Award is one of the most respected design competitions worldwide. TOSTEM products have been honored for their forward-thinking design and superior functionality.', image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/pre-engineered-a.jpg' },
        ],
      },
    ],
  },

  '/total-housing-solutions': {
    path: '/total-housing-solutions',
    title: 'Total Housing Solutions',
    metaTitle: 'Total Housing Solutions - Tostem India',
    metaDescription: 'TOSTEM provides total housing solutions with comprehensive aluminium windows, doors, and building products for complete home and building projects.',
    hero: {
      title: 'Total Housing Solutions',
      subtitle: 'Complete Solutions for Modern Living',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'About Tostem', path: '/about-tostem' }, { label: 'Total Housing Solutions', path: '/total-housing-solutions' }],
    sections: [
      {
        type: 'text',
        title: 'Comprehensive Housing Solutions',
        content: 'At TOSTEM, we offer more than just windows and doors. We provide total housing solutions that encompass every aspect of building envelope and interior systems. Our comprehensive approach ensures that every element works together seamlessly, delivering superior performance, aesthetics, and value.\n\nFrom aluminium windows and doors to facades, interior systems, and airflow solutions, our product range is designed to meet the diverse needs of modern construction. Each product is engineered to integrate perfectly with others, creating a cohesive system that enhances the overall building performance.',
      },
      {
        type: 'features',
        title: 'Our Solution Categories',
        items: [
          { title: 'Windows & Doors', description: 'Premium aluminium windows and doors with Japanese engineering and design excellence.', icon: 'window' },
          { title: 'Facades', description: 'Architectural facades that combine stunning aesthetics with superior weather performance.', icon: 'building' },
          { title: 'Interior Systems', description: 'Elegant interior solutions including hanging doors, swing doors, and fixed dividers.', icon: 'home' },
          { title: 'Airflow Systems', description: 'Advanced ventilation solutions for optimal air circulation and comfort.', icon: 'wind' },
          { title: 'Steel Entrance Doors', description: 'Premium steel entrance doors with the GIESTA range for security and style.', icon: 'shield' },
          { title: 'Louvers', description: 'Aluminium and glass louvers for aesthetic and functional ventilation solutions.', icon: 'grid' },
        ],
      },
    ],
  },

  // ==================== WHY TOSTEM ====================
  '/japanese-innovation': {
    path: '/japanese-innovation',
    title: 'Japanese Innovation',
    metaTitle: 'Japanese Innovation - Tostem India',
    metaDescription: 'Discover how TOSTEM brings Japanese innovation to India with cutting-edge aluminium window and door technology, precision engineering, and world-class design.',
    hero: {
      title: 'Japanese Innovation',
      subtitle: 'Precision Engineering Meets Timeless Design',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Why Tostem', path: '/japanese-innovation' }],
    sections: [
      {
        type: 'image-text',
        title: 'The Spirit of Japanese Craftsmanship',
        description: 'Japan has long been revered for its dedication to craftsmanship, precision, and continuous improvement. At TOSTEM, these principles are not just aspirations — they are the foundation of everything we create.\n\nOur Japanese heritage influences every aspect of our product development, from the initial design concept to the final quality inspection. The result is a range of aluminium windows and doors that are engineered to the highest standards of performance, durability, and aesthetics.\n\nWe bring this same commitment to excellence to India, where our products are designed to meet the unique challenges of the Indian climate while maintaining the quality and precision that Japanese engineering is known for worldwide.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/japanese-technology-a.jpg',
        imageAlt: 'Japanese Innovation',
      },
      {
        type: 'features',
        title: 'Japanese Innovation in Every Detail',
        items: [
          { title: 'Precision Engineering', description: 'Every component is manufactured to exacting tolerances, ensuring perfect fit and operation.', icon: 'settings' },
          { title: 'Kaizen Philosophy', description: 'Continuous improvement is embedded in our DNA, driving us to constantly enhance our products and processes.', icon: 'trending-up' },
          { title: 'Weather Adaptation', description: 'Our products are specifically adapted for Indian weather conditions while maintaining Japanese quality standards.', icon: 'cloud' },
          { title: 'Smart Design', description: 'Intelligent design features that enhance functionality while maintaining elegant aesthetics.', icon: 'lightbulb' },
        ],
      },
    ],
  },

  '/pre-engineered-system-windows': {
    path: '/pre-engineered-system-windows',
    title: 'Pre Engineered System Windows',
    metaTitle: 'Pre Engineered System Windows - Tostem India',
    metaDescription: 'A leader in Pre-Engineered Windows. We have re-imagined the way a window is manufactured, packed and delivered.',
    hero: {
      title: 'Pre-Engineered System Windows',
      subtitle: 'Revolutionizing Window Manufacturing',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Why Tostem', path: '/pre-engineered-system-windows' }],
    sections: [
      {
        type: 'image-text',
        title: 'What are Pre-Engineered System Windows?',
        description: 'Pre-engineered system windows are a revolutionary approach to window manufacturing. Unlike conventional windows that are assembled on-site, pre-engineered windows are completely manufactured, glazed, and tested in a controlled factory environment before being delivered to the construction site.\n\nThis approach ensures consistent quality, precise dimensions, and superior performance. Every window that leaves our factory has been subjected to rigorous quality checks and performance tests, guaranteeing that it meets the highest international standards.\n\nThe result is a window that fits perfectly, performs flawlessly, and lasts for decades — all backed by the reliability that comes from Japanese engineering.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/pre-engineered-a.jpg',
        imageAlt: 'Pre-Engineered System Windows',
      },
      {
        type: 'features',
        title: 'Advantages of Pre-Engineered System',
        items: [
          { title: 'Factory Quality Control', description: 'Every window is manufactured and tested in a controlled environment, ensuring consistent quality across all products.', icon: 'check-circle' },
          { title: 'Precision Fit', description: 'Computer-aided manufacturing ensures exact dimensions for a perfect fit every time.', icon: 'target' },
          { title: 'Faster Installation', description: 'Pre-glazed and pre-assembled windows reduce on-site installation time significantly.', icon: 'clock' },
          { title: 'Weather Tested', description: 'Each window is tested for air, water, and wind resistance before leaving the factory.', icon: 'wind' },
          { title: 'Reduced Waste', description: 'Factory-controlled manufacturing minimizes material waste and environmental impact.', icon: 'leaf' },
          { title: 'Guaranteed Performance', description: 'Pre-tested performance ensures that every window delivers on its promise.', icon: 'shield' },
        ],
      },
    ],
  },

  '/quality-assurance-and-services': {
    path: '/quality-assurance-and-services',
    title: 'Quality Assurance and Testing',
    metaTitle: 'Quality Assurance and Testing - Tostem India',
    metaDescription: 'Learn about TOSTEM\'s rigorous quality assurance and testing processes that ensure every aluminium window and door meets international standards.',
    hero: {
      title: 'Quality Assurance & Testing',
      subtitle: 'Uncompromising Standards of Excellence',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Why Tostem', path: '/quality-assurance-and-services' }],
    sections: [
      {
        type: 'text',
        title: 'Our Commitment to Quality',
        content: 'Quality is not just a department at TOSTEM — it is a culture that permeates every aspect of our operations. From the selection of raw materials to the final inspection of finished products, we maintain the highest standards of quality at every stage of the manufacturing process.\n\nOur state-of-the-art testing facilities are equipped with advanced instruments that can simulate decades of weather exposure, ensuring that our products will perform reliably for years to come. Every product undergoes rigorous testing for air permeability, water tightness, wind resistance, and mechanical endurance before it is approved for delivery.',
      },
      {
        type: 'features',
        title: 'Our Testing Standards',
        items: [
          { title: 'Air Permeability Test', description: 'Ensures minimal air leakage for better thermal insulation and energy efficiency.', icon: 'wind' },
          { title: 'Water Tightness Test', description: 'Verifies that windows and doors can withstand heavy rainfall without water ingress.', icon: 'droplets' },
          { title: 'Wind Resistance Test', description: 'Confirms structural integrity under high wind pressures typical of Indian conditions.', icon: 'cloud' },
          { title: 'Mechanical Endurance Test', description: 'Tests the durability of moving parts through thousands of open-close cycles.', icon: 'settings' },
          { title: 'Salt Spray Test', description: 'Evaluates corrosion resistance for coastal and high-humidity environments.', icon: 'shield' },
          { title: 'UV Resistance Test', description: 'Ensures that surface finishes maintain their appearance under prolonged sun exposure.', icon: 'sun' },
        ],
      },
    ],
  },

  '/soundproof-window-door-performance': {
    path: '/soundproof-window-door-performance',
    title: 'TOSTEM Product Performance',
    metaTitle: 'TOSTEM Product Performance - Tostem India',
    metaDescription: 'Discover the superior performance of TOSTEM aluminium windows and doors including sound insulation, thermal performance, and weather resistance.',
    hero: {
      title: 'Product Performance',
      subtitle: 'Engineered for Exceptional Performance',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Why Tostem', path: '/soundproof-window-door-performance' }],
    sections: [
      {
        type: 'text',
        title: 'Performance That Speaks for Itself',
        content: 'TOSTEM products are engineered to deliver exceptional performance across multiple parameters. Whether it is sound insulation, thermal efficiency, weather resistance, or security, our products are designed to exceed expectations.\n\nEvery TOSTEM product undergoes comprehensive performance testing in our state-of-the-art facilities. The results consistently demonstrate that our products meet or exceed the most demanding international standards, providing our customers with the confidence that comes from proven performance.',
      },
      {
        type: 'features',
        title: 'Performance Parameters',
        items: [
          { title: 'Sound Insulation', description: 'Up to 40dB sound reduction, creating peaceful indoor environments even in noisy urban settings.', icon: 'volume-x' },
          { title: 'Thermal Insulation', description: 'Superior thermal performance that reduces energy costs and enhances comfort year-round.', icon: 'thermometer' },
          { title: 'Water Resistance', description: 'Tested to withstand heavy rainfall and water ingress, ensuring protection in all weather conditions.', icon: 'droplets' },
          { title: 'Wind Load Resistance', description: 'Engineered to withstand high wind pressures, making them suitable for high-rise buildings.', icon: 'wind' },
          { title: 'Security', description: 'Multi-point locking systems and robust construction provide enhanced security for your home.', icon: 'lock' },
          { title: 'Durability', description: 'TEXGUARD coating ensures surface protection for up to 40 years, maintaining beauty and performance.', icon: 'shield' },
        ],
      },
    ],
  },

  '/anodized-aluminum-windows-surface-colour-protection': {
    path: '/anodized-aluminum-windows-surface-colour-protection',
    title: 'Surface & Colour Protection',
    metaTitle: 'Surface & Colour Protection - Tostem India',
    metaDescription: 'Learn about TOSTEM\'s patented TEXGUARD technology that provides superior surface and colour protection for aluminium windows and doors.',
    hero: {
      title: 'Surface & Colour Protection',
      subtitle: 'TEXGUARD: Our Patented Protection Technology',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Why Tostem', path: '/anodized-aluminum-windows-surface-colour-protection' }],
    sections: [
      {
        type: 'image-text',
        title: 'TEXGUARD Technology',
        description: 'TEXGUARD is TOSTEM\'s proprietary surface treatment technology that provides superior protection for aluminium windows and doors. This innovative coating system offers exceptional resistance to scratches, UV radiation, and environmental pollutants, ensuring that your windows and doors maintain their beautiful appearance for decades.\n\nUnlike conventional surface treatments that may fade or deteriorate over time, TEXGUARD forms a durable protective layer that preserves the colour and finish of the aluminium surface. The result is a product that looks as good as new even after years of exposure to harsh weather conditions.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2025/05/TostemTexguard-416x647.jpg',
        imageAlt: 'TEXGUARD Technology',
      },
      {
        type: 'features',
        title: 'TEXGUARD Benefits',
        items: [
          { title: '40-Year Protection', description: 'TEXGUARD coating provides long-lasting surface protection for up to 40 years.', icon: 'clock' },
          { title: 'Scratch Resistance', description: 'Superior resistance to scratches and abrasions that can damage conventional finishes.', icon: 'shield' },
          { title: 'UV Protection', description: 'Advanced UV inhibitors prevent colour fading even under intense sunlight exposure.', icon: 'sun' },
          { title: 'Corrosion Resistance', description: 'Protects against corrosion from salt, pollution, and other environmental factors.', icon: 'droplets' },
          { title: 'Easy Maintenance', description: 'Smooth surface resists dirt and stains, making cleaning quick and effortless.', icon: 'sparkles' },
          { title: 'Eco-Friendly', description: 'TEXGUARD is an environmentally responsible coating that meets international environmental standards.', icon: 'leaf' },
        ],
      },
    ],
  },

  '/anodised-aluminium-windows-doors-colour': {
    path: '/anodised-aluminium-windows-doors-colour',
    title: 'Anodised Aluminium Window Colours',
    metaTitle: 'Anodised Aluminium Windows & Doors Colour - Tostem India',
    metaDescription: 'Explore the range of anodised aluminium window and door colours available from TOSTEM. Premium finishes for modern homes and buildings.',
    hero: {
      title: 'Anodised Aluminium Colours',
      subtitle: 'Premium Finishes for Every Style',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Why Tostem', path: '/anodised-aluminium-windows-doors-colour' }],
    sections: [
      {
        type: 'text',
        title: 'A Spectrum of Possibilities',
        content: 'TOSTEM offers an exquisite range of anodised aluminium finishes that combine the natural beauty of metal with superior protection. Our anodising process creates a hard, durable surface that is integral to the metal itself — not just a coating that can chip or peel.\n\nChoose from our carefully curated palette of colours, each designed to complement a wide range of architectural styles and personal preferences. From classic silver to rich bronze, every finish is protected by our TEXGUARD technology for long-lasting beauty.',
      },
      {
        type: 'cards',
        title: 'Our Colour Range',
        items: [
          { title: 'Natural Silver', description: 'The classic anodised finish that showcases the natural beauty of aluminium with a subtle metallic sheen.' },
          { title: 'Light Bronze', description: 'A warm, elegant tone that adds sophistication to any architectural style.' },
          { title: 'Medium Bronze', description: 'A deeper bronze tone that pairs beautifully with both contemporary and traditional designs.' },
          { title: 'Dark Bronze', description: 'A rich, deep bronze that creates a striking statement and complements natural materials.' },
          { title: 'Black', description: 'A bold, modern finish that makes a powerful architectural statement.' },
          { title: 'Custom Colours', description: 'We also offer custom colour options to match specific project requirements and design visions.' },
        ],
      },
    ],
  },

  '/soundproof-insulated-doors-and-windows': {
    path: '/soundproof-insulated-doors-and-windows',
    title: 'Sound Insulated Doors and Windows',
    metaTitle: 'Soundproof Insulated Doors and Windows - Tostem India',
    metaDescription: 'TOSTEM sound insulated doors and windows provide superior acoustic performance, reducing noise by up to 40dB for peaceful indoor environments.',
    hero: {
      title: 'Sound Insulated Doors & Windows',
      subtitle: 'Peace and Quiet, Engineered to Perfection',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Why Tostem', path: '/soundproof-insulated-doors-and-windows' }],
    sections: [
      {
        type: 'text',
        title: 'Superior Acoustic Performance',
        content: 'In today\'s urban environments, noise pollution is a significant concern that affects our health, well-being, and quality of life. TOSTEM\'s sound insulated doors and windows are specifically engineered to create peaceful indoor environments by significantly reducing external noise.\n\nOur products achieve sound reduction of up to 40dB, effectively blocking out traffic noise, construction sounds, and other urban disturbances. This level of acoustic performance is achieved through a combination of advanced frame design, high-quality sealing systems, and specialized glazing options.',
      },
      {
        type: 'features',
        title: 'Sound Insulation Features',
        items: [
          { title: 'Multi-Chamber Profiles', description: 'Advanced frame profiles with multiple chambers that disrupt sound transmission paths.', icon: 'layers' },
          { title: 'Premium Sealing', description: 'High-performance gaskets and seals that prevent sound leakage at all contact points.', icon: 'shield' },
          { title: 'Acoustic Glazing', description: 'Specialized glass options including laminated and double-glazed units for maximum sound reduction.', icon: 'volume-x' },
          { title: 'Up to 40dB Reduction', description: 'Proven sound reduction performance tested to international standards.', icon: 'bar-chart' },
        ],
      },
    ],
  },

  // ==================== CATEGORIES ====================
  '/categories/aluminium-doors-design-prices': {
    path: '/categories/aluminium-doors-design-prices',
    title: 'Aluminium Doors',
    metaTitle: 'Aluminium Doors - Latest Designs & Price | Tostem India',
    metaDescription: 'Explore TOSTEM\'s range of premium aluminium doors including sliding, casement, French, bi-fold, and corner slider doors. Japanese engineering meets elegant design.',
    hero: {
      title: 'Aluminium Doors',
      subtitle: 'Precision-Crafted Doors for Every Space',
      description: 'TOSTEM brings you the finest-designed aluminium doors for your home and office spaces. From aluminium bi-fold doors to sliding doors, folding doors, casement doors, and French doors — each product is crafted with Japanese precision and built to last.',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Aluminium Doors', path: '/categories/aluminium-doors-design-prices' }],
    sections: [
      {
        type: 'cards',
        title: 'Our Door Designs',
        items: [
          { title: 'Sliding Doors', description: 'Smooth-gliding aluminium sliding doors that maximize space and natural light.', image: 'https://www.tostemindia.com/wp-content/uploads/2020/08/1_ProductLineUp_DoubleSlidngDoor_Natural_White.png', link: '/designs/aluminium-sliding-doors' },
          { title: 'Casement Doors', description: 'Elegant aluminium casement doors with excellent weather performance and security.', image: 'https://www.tostemindia.com/wp-content/uploads/2020/08/In-Swing-door-single.png', link: '/designs/aluminium-casement-doors' },
          { title: 'French Doors', description: 'Classic French door styling with modern aluminium performance and durability.', image: 'https://www.tostemindia.com/wp-content/uploads/2021/02/French-Doors-627x317.jpg', link: '/designs/aluminium-french-doors' },
          { title: 'Bi-Fold Doors', description: 'Stunning bi-fold doors that create seamless indoor-outdoor connections.', image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-door-a.jpg', link: '/designs/aluminium-bi-folding-doors' },
          { title: 'Corner Slider Door', description: 'Innovative corner slider doors for dramatic architectural statements.', image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-door-c.jpg', link: '/designs/aluminium-corner-slider-door' },
          { title: 'Slide and Fold Doors', description: 'Versatile slide and fold doors combining the best of sliding and folding operations.', image: 'https://www.tostemindia.com/wp-content/uploads/2020/08/Sliding-door-3-panels-on-3-tracks.png', link: '/designs/aluminium-slide-fold-doors' },
          { title: 'Ventilation Doors', description: 'Doors with integrated ventilation for airflow without compromising security.', image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-door-d.jpg', link: '/designs/ventilation-doors' },
        ],
      },
      {
        type: 'cards',
        title: 'Our Series',
        items: [
          { title: 'Grants Series', description: 'Break the norm with fine line of design & function.', link: '/series/grants-windows-doors-series' },
          { title: 'ATIS Series', description: 'Framing the beauty of living with elegant design.', link: '/series/atis-windows-doors-series' },
          { title: 'We Plus Series', description: 'Performance oriented design for demanding applications.', link: '/series/we-plus-windows-doors-series' },
          { title: 'We 70 Series', description: 'Design meets performance & reliability.', link: '/series/we-70-windows-doors-series' },
        ],
      },
    ],
  },

  '/categories/aluminium-windows-design-prices': {
    path: '/categories/aluminium-windows-design-prices',
    title: 'Aluminium Windows',
    metaTitle: 'Aluminium Windows - Latest Designs & Price | Tostem India',
    metaDescription: 'Explore TOSTEM\'s range of premium aluminium windows including sliding, casement, awning, fixed, and French windows. Japanese engineering for modern India.',
    hero: {
      title: 'Aluminium Windows',
      subtitle: 'Windows That Transform Spaces',
      description: 'TOSTEM offers a comprehensive range of aluminium windows designed to enhance every space. From sleek sliding windows to classic casement windows, each product combines Japanese engineering with elegant design.',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Aluminium Windows', path: '/categories/aluminium-windows-design-prices' }],
    sections: [
      {
        type: 'cards',
        title: 'Our Window Designs',
        items: [
          { title: 'Sliding Windows', description: 'Effortless operation and sleek profiles for modern spaces.', image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-window-a.jpg', link: '/designs/aluminium-sliding-windows' },
          { title: 'Casement Windows', description: 'Classic design with superior weather performance.', image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-window-b-1.jpg', link: '/designs/aluminium-casement-windows' },
          { title: 'Awning Windows', description: 'Top-hinged windows that provide ventilation even in rain.', image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/window1.jpg', link: '/designs/aluminium-hung-awning-windows' },
          { title: 'Fixed Windows', description: 'Fixed windows for maximum light and unobstructed views.', image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/wide-glass-panel-1.png', link: '/designs/aluminium-fixed-window' },
          { title: 'Glass to Glass Corner', description: 'Stunning corner windows for panoramic views.', image: 'https://www.tostemindia.com/wp-content/uploads/2020/07/home-gallery-img-3.jpg', link: '/designs/aluminium-glass-to-glass-corner-window' },
          { title: 'French Windows', description: 'Elegant French windows that combine style with functionality.', image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-window-a.jpg', link: '/designs/aluminium-french-windows' },
          { title: 'Tilt & Slide Windows', description: 'Versatile windows with dual opening modes for ventilation and access.', image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-window-b-1.jpg', link: '/designs/aluminium-tilt-slide-windows' },
          { title: 'Slit Windows', description: 'Narrow profile windows for focused light and architectural interest.', image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/window1.jpg', link: '/designs/aluminium-slit-windows' },
          { title: 'Vertical Sliding Windows', description: 'Traditional vertical sliding with modern performance.', image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-window-a.jpg', link: '/designs/aluminium-vertical-sliding-windows' },
        ],
      },
      {
        type: 'cards',
        title: 'Our Series',
        items: [
          { title: 'Grants Series', description: 'Break the norm with fine line of design & function.', link: '/series/grants-windows-doors-series' },
          { title: 'ATIS Series', description: 'Framing the beauty of living with elegant design.', link: '/series/atis-windows-doors-series' },
          { title: 'We Plus Series', description: 'Performance oriented design for demanding applications.', link: '/series/we-plus-windows-doors-series' },
          { title: 'We 70 Series', description: 'Design meets performance & reliability.', link: '/series/we-70-windows-doors-series' },
        ],
      },
    ],
  },

  '/categories/steel-entrance-doors': {
    path: '/categories/steel-entrance-doors',
    title: 'Steel Entrance Doors',
    metaTitle: 'Steel Entrance Doors - Tostem India',
    metaDescription: 'Explore TOSTEM\'s premium steel entrance doors including the GIESTA range. Japanese engineering for security, style, and durability.',
    hero: {
      title: 'Steel Entrance Doors',
      subtitle: 'The GIESTA Collection',
      description: 'TOSTEM\'s GIESTA range of steel entrance doors combines the strength and security of steel with elegant Japanese design. These premium entrance doors are designed to make a lasting impression while providing unmatched security and weather performance.',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Steel Entrance Doors', path: '/categories/steel-entrance-doors' }],
    sections: [
      {
        type: 'cards',
        title: 'GIESTA Door Range',
        items: [
          { title: 'Giesta Doors', description: 'Premium steel entrance doors with stunning design options and superior security features.', image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-door-b.jpg', link: '/designs/giesta-doors' },
          { title: 'Giesta with Ventilation', description: 'Steel entrance doors with integrated ventilation for airflow without compromising security.', image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-door-d.jpg', link: '/designs/giesta-ventilation-doors' },
        ],
      },
    ],
  },

  '/categories/airflow-system': {
    path: '/categories/airflow-system',
    title: 'Airflow System',
    metaTitle: 'Airflow System - Tostem India',
    metaDescription: 'Explore TOSTEM\'s airflow system products including ventilation doors, ventilation slots, aluminium louvers, and glass louvers for optimal air circulation.',
    hero: {
      title: 'Airflow System',
      subtitle: 'Intelligent Ventilation Solutions',
      description: 'TOSTEM\'s airflow system products are designed to provide optimal ventilation while maintaining security, weather performance, and aesthetic appeal. From ventilation doors to louvers, our range offers solutions for every need.',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Airflow System', path: '/categories/airflow-system' }],
    sections: [
      {
        type: 'cards',
        title: 'Our Airflow Products',
        items: [
          { title: 'GIESTA Airflow', description: 'Advanced ventilation system integrated into our GIESTA door range.', link: '/designs/giesta-ventilation-doors' },
          { title: 'Ventilation Doors', description: 'Doors with built-in ventilation for continuous airflow.', link: '/designs/ventilation-doors' },
          { title: 'Ventilation Slots', description: 'Slim ventilation slots that can be integrated into windows and doors.', link: '/designs/ventilation-slots' },
          { title: 'Aluminium Louvers', description: 'Aesthetic and functional aluminium louvers for architectural applications.', link: '/products/aluminum-louver' },
          { title: 'Glass Louvers', description: 'Elegant glass louver windows for natural light and ventilation.', link: '/products/glass-louver' },
        ],
      },
    ],
  },

  '/categories/aluminium-building-architectural-facades': {
    path: '/categories/aluminium-building-architectural-facades',
    title: 'Façades',
    metaTitle: 'Aluminium Building & Architectural Facades - Tostem India',
    metaDescription: 'Explore TOSTEM\'s aluminium facade solutions including curtain walls and store fronts for commercial and residential buildings.',
    hero: {
      title: 'Architectural Façades',
      subtitle: 'Transform Building Exteriors',
      description: 'TOSTEM\'s aluminium facade systems combine stunning aesthetics with superior weather performance. Our curtain wall and store front solutions are designed for commercial and residential buildings that demand both beauty and performance.',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Facades', path: '/categories/aluminium-building-architectural-facades' }],
    sections: [
      {
        type: 'cards',
        title: 'Our Facade Systems',
        items: [
          { title: 'Curtain Wall Facades', description: 'Full-height glazing systems that create dramatic building exteriors with superior weather performance.', image: 'https://www.tostemindia.com/wp-content/uploads/2025/04/AP-Palazzo-04.jpg', link: '/products/facade-curtain-wall' },
          { title: 'Store Front Facades', description: 'Elegant store front systems for commercial applications with maximum visibility and style.', image: 'https://www.tostemindia.com/wp-content/uploads/2025/04/10-4.jpg', link: '/products/facade-store-front' },
        ],
      },
    ],
  },

  '/categories/aluminium-interior-door': {
    path: '/categories/aluminium-interior-door',
    title: 'Aluminium Interior',
    metaTitle: 'Aluminium Interior Doors - Tostem India',
    metaDescription: 'Explore TOSTEM\'s aluminium interior solutions including hanging doors, swing doors, and fixed dividers for modern interior design.',
    hero: {
      title: 'Aluminium Interior',
      subtitle: 'Elegant Interior Solutions',
      description: 'TOSTEM\'s aluminium interior products bring the same quality and design excellence found in our windows and doors to interior spaces. From hanging doors to fixed dividers, our range offers elegant solutions for modern interiors.',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Interior', path: '/categories/aluminium-interior-door' }],
    sections: [
      {
        type: 'cards',
        title: 'Our Interior Products',
        items: [
          { title: 'Hanging Doors', description: 'Sleek hanging doors that glide effortlessly for a contemporary interior look.', link: '/designs/hanging-door' },
          { title: 'Swing Doors', description: 'Elegant swing doors with smooth operation and refined aesthetics.', link: '/designs/swing-door' },
          { title: 'Fixed Divider', description: 'Stylish fixed dividers for creating distinct zones within open spaces.', link: '/designs/fixed-divider' },
        ],
      },
    ],
  },

  // ==================== CONTACT & OTHERS ====================
  '/contact': {
    path: '/contact',
    title: 'Contact Us',
    metaTitle: 'Tostem India Part of LIXIL Group Customer Care Phone Number',
    metaDescription: 'Get in touch with TOSTEM India. Find our corporate office in Gurgaon and showroom in Mumbai. Contact us for sales enquiries and support.',
    hero: {
      title: 'Contact Us',
      subtitle: 'We\'re Here to Help',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Contact', path: '/contact' }],
    sections: [
      {
        type: 'cards',
        title: 'Our Offices',
        items: [
          {
            title: 'Corporate Office - Gurgaon',
            description: 'LIXIL WINDOW SYSTEMS PRIVATE LIMITED\nPlot No.75, Sector 8, IMT Manesar, Gurgaon, Haryana 122050\n\nToll Free: 18001036855\nEmail: support.lwsindia@lixil.com',
          },
          {
            title: 'Showroom - Mumbai',
            description: 'TOSTEM Studio, Nyay Sagar, Plot No. F. S. NO. 341, CTS NO. 1272, 29, Jagat Vidya Marg, MIG Colony, Bandra East, Mumbai, Maharashtra 400051\n\nFor Sales Enquiry Call: 18001036855\nEmail: support.lwsindia@lixil.com',
          },
        ],
      },
    ],
  },

  '/get-quotation': {
    path: '/get-quotation',
    title: 'Get Quotation',
    metaTitle: 'Get Quotation - Tostem India',
    metaDescription: 'Get free quotation on aluminium anodised windows & doors related queries. Please complete the short form and our team will get back to you.',
    hero: {
      title: 'Get a Free Quotation',
      subtitle: 'Tell Us About Your Project',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Get Quotation', path: '/get-quotation' }],
    sections: [
      {
        type: 'text',
        title: 'Request a Quote',
        content: 'Get a free quotation on aluminium anodised windows & doors. Please complete the form and our team will get back to you within 24 hours with a detailed quotation tailored to your requirements.',
      },
    ],
  },

  '/testimonials': {
    path: '/testimonials',
    title: 'Testimonials',
    metaTitle: 'Customer Testimonials and Reviews on Aluminium Windows & Doors',
    metaDescription: 'Browse customer testimonials and reviews on aluminium windows & doors manufacturing services of TOSTEM India. Hear from our satisfied customers.',
    hero: {
      title: 'Testimonials',
      subtitle: 'What Our Customers Say',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Testimonials', path: '/testimonials' }],
    sections: [
      {
        type: 'testimonials',
        title: 'Customer Reviews',
        items: [
          { title: 'Mr. Amarnath', description: 'Deltra Global - "TOSTEM products have transformed our building projects. The quality and finish are unmatched in the industry."' },
          { title: 'Mr. Dheeraj', description: '"The pre-engineered system windows saved us significant time during installation while delivering superior performance."' },
          { title: 'Deltra Aluminum Doors & Windows', description: '"We have been partnering with TOSTEM for years and their commitment to quality and service is exceptional."' },
        ],
      },
    ],
  },

  '/gallery': {
    path: '/gallery',
    title: 'Gallery',
    metaTitle: 'Gallery - Tostem India',
    metaDescription: 'Browse our gallery of aluminium windows and doors installations. See TOSTEM products in action across various residential and commercial projects.',
    hero: {
      title: 'Gallery',
      subtitle: 'TOSTEM Products in Action',
      image: 'https://www.tostemindia.com/wp-content/uploads/2020/07/home-gallery-img-3.jpg',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Gallery', path: '/gallery' }],
    sections: [
      {
        type: 'gallery',
        title: 'Project Gallery',
        content: 'TOSTEM products give consumers the flexibility and reliability to design their homes to meet the needs of themselves and their families.',
        items: [
          { title: 'Modern Living Space', image: 'https://www.tostemindia.com/wp-content/uploads/2020/07/home-gallery-img-1-748x441.jpg' },
          { title: 'Elegant Interior', image: 'https://www.tostemindia.com/wp-content/uploads/2020/07/home-gallery-img-2-461x629.jpg' },
          { title: 'Premium Installation', image: 'https://www.tostemindia.com/wp-content/uploads/2020/07/home-gallery-img-3.jpg' },
          { title: 'Architectural Design', image: 'https://www.tostemindia.com/wp-content/uploads/2020/07/home-gallery-img-4-869x484.jpg' },
          { title: 'Door Collection A', image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-door-a.jpg' },
          { title: 'Door Collection B', image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-door-b.jpg' },
          { title: 'Door Collection C', image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-door-c.jpg' },
          { title: 'Door Collection D', image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-door-d.jpg' },
          { title: 'Window Design A', image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-window-a.jpg' },
          { title: 'Window Design B', image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-window-b-1.jpg' },
          { title: 'AP Palazzo Project', image: 'https://www.tostemindia.com/wp-content/uploads/2025/04/AP-Palazzo-04.jpg' },
          { title: 'Baan Nawat Project', image: 'https://www.tostemindia.com/wp-content/uploads/2025/04/Baan-Nawat-29.jpg' },
        ],
      },
    ],
  },

  '/blog': {
    path: '/blog',
    title: 'Blog',
    metaTitle: 'Blog, News and Latest Information for Aluminium Windows & Doors',
    metaDescription: 'Stay updated with the latest information, tips, and guides about aluminium windows and doors from TOSTEM India\'s knowledge centre.',
    hero: {
      title: 'Knowledge Centre',
      subtitle: 'Insights, Ideas & Inspiration',
      image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/window1.jpg',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Blog', path: '/blog' }],
    sections: [
      {
        type: 'cards',
        title: 'Latest Articles',
        items: [
          { title: 'Different Stained Glass Designs for Doors and Windows', description: 'Explore beautiful stained glass designs that can transform your doors and windows into works of art.', image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-window-a.jpg' },
          { title: 'French Doors vs Sliding Doors for Balcony', description: 'A comprehensive comparison to help you choose the best door option for your balcony.', image: 'https://www.tostemindia.com/wp-content/uploads/2021/02/French-Doors-627x317.jpg' },
          { title: 'Amazing Aluminium Door Designs to Transform Your Home', description: 'Discover stunning aluminium door designs that can elevate the look of any home.', image: 'https://www.tostemindia.com/wp-content/uploads/2021/02/Amazing-Aluminium-Door-422x329.jpg' },
          { title: 'Pre-Engineered System Windows Explained', description: 'Understanding the benefits and technology behind pre-engineered system windows.', image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/pre-engineered-a.jpg' },
        ],
      },
    ],
  },

  '/glossary': {
    path: '/glossary',
    title: 'Glossary',
    metaTitle: 'Glossary - Tostem India',
    metaDescription: 'Learn the terminology related to aluminium windows and doors with TOSTEM India\'s comprehensive glossary.',
    hero: {
      title: 'Glossary',
      subtitle: 'Window & Door Terminology',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Glossary', path: '/glossary' }],
    sections: [
      {
        type: 'accordion',
        title: 'Common Terms',
        items: [
          { title: 'Anodising', description: 'An electrochemical process that creates a durable, corrosion-resistant oxide layer on aluminium surfaces, enhancing both appearance and longevity.' },
          { title: 'Casement', description: 'A window or door that is attached to its frame by one or more hinges, typically opening outward like a door.' },
          { title: 'Double Glazing', description: 'Two panes of glass separated by a spacer bar and sealed to create an insulating air gap, improving thermal and acoustic performance.' },
          { title: 'Fenestration', description: 'The arrangement, proportion, and design of windows and doors in a building. Also refers to the windows and doors themselves.' },
          { title: 'Glazing', description: 'The glass component of a window or door, or the process of installing glass into a frame.' },
          { title: 'Mullion', description: 'A vertical structural element that divides a window or door into multiple sections.' },
          { title: 'Pre-Engineered System Window', description: 'A window that is completely manufactured, glazed, and tested in a factory environment before delivery to site.' },
          { title: 'Thermal Break', description: 'A barrier between the interior and exterior aluminium profiles that reduces heat transfer, improving energy efficiency.' },
          { title: 'TEXGUARD', description: 'TOSTEM\'s proprietary surface treatment technology providing scratch resistance and UV protection for up to 40 years.' },
          { title: 'U-Value', description: 'A measure of heat transfer through a building element. Lower U-values indicate better insulation performance.' },
        ],
      },
    ],
  },

  '/e-catalogue': {
    path: '/e-catalogue',
    title: 'E-Catalogue',
    metaTitle: 'E-Catalogue | Leading Aluminium Windows, Doors Manufacturer',
    metaDescription: 'View & download our E-Catalogue containing information on aluminium windows & doors manufacturing services of TOSTEM India.',
    hero: {
      title: 'E-Catalogue',
      subtitle: 'Explore Our Product Range',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'E-Catalogue', path: '/e-catalogue' }],
    sections: [
      {
        type: 'text',
        title: 'Download Our Catalogue',
        content: 'Browse our comprehensive e-catalogue to explore the full range of TOSTEM aluminium windows, doors, and building products. Our catalogue contains detailed specifications, design options, and technical information to help you make informed decisions for your project.',
      },
      {
        type: 'cta',
        title: 'Request a Copy',
        content: 'Contact us to receive a printed copy of our catalogue or download the digital version.',
        items: [{ title: 'Contact Us', link: '/contact' }],
      },
    ],
  },

  '/modern-window-door-design': {
    path: '/modern-window-door-design',
    title: 'Modern Window & Door Design',
    metaTitle: 'Modern Window & Door Design - Tostem India',
    metaDescription: 'Explore modern window and door design ideas with TOSTEM India. Contemporary designs for homes and commercial spaces.',
    hero: {
      title: 'Modern Window & Door Design',
      subtitle: 'Contemporary Design Inspiration',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Modern Design', path: '/modern-window-door-design' }],
    sections: [
      {
        type: 'text',
        title: 'Design for the Modern Age',
        content: 'Modern architecture demands windows and doors that are more than just functional — they must be design statements that enhance the aesthetic appeal of any building. TOSTEM\'s range of modern window and door designs combines clean lines, minimalist profiles, and superior performance to meet the demands of contemporary architecture.\n\nWhether you are building a new home, renovating an existing space, or designing a commercial project, our products offer the perfect blend of form and function.',
      },
      {
        type: 'features',
        title: 'Design Principles',
        items: [
          { title: 'Minimalist Profiles', description: 'Slim sightlines that maximize views and natural light while maintaining structural integrity.', icon: 'minimize' },
          { title: 'Seamless Integration', description: 'Products designed to integrate seamlessly with modern architectural styles and materials.', icon: 'puzzle' },
          { title: 'Indoor-Outdoor Flow', description: 'Doors and windows that create fluid connections between indoor and outdoor spaces.', icon: 'arrows' },
          { title: 'Customisable Options', description: 'Extensive range of colours, finishes, and configurations to suit any design vision.', icon: 'palette' },
        ],
      },
    ],
  },

  '/career': {
    path: '/career',
    title: 'Career',
    metaTitle: 'Career - Tostem India',
    metaDescription: 'Join the TOSTEM India team. Explore career opportunities with one of India\'s leading aluminium windows and doors manufacturers.',
    hero: {
      title: 'Career',
      subtitle: 'Join Our Team',
    },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Career', path: '/career' }],
    sections: [
      {
        type: 'text',
        title: 'Build Your Career with TOSTEM',
        content: 'At TOSTEM India, we are always looking for talented individuals who share our passion for quality, innovation, and customer satisfaction. As part of the LIXIL Group, we offer exciting career opportunities in a dynamic and growing organization.\n\nWe believe in nurturing talent and providing our team members with the tools, training, and opportunities they need to reach their full potential. If you are looking for a challenging and rewarding career, we would love to hear from you.',
      },
      {
        type: 'cta',
        title: 'Get In Touch',
        content: 'Send your resume to support.lwsindia@lixil.com to explore current opportunities.',
        items: [{ title: 'Contact Us', link: '/contact' }],
      },
    ],
  },

  '/privacy-policy': {
    path: '/privacy-policy',
    title: 'Privacy Policy',
    metaTitle: 'Privacy Policy - Tostem India',
    metaDescription: 'Read TOSTEM India\'s privacy policy to understand how we collect, use, and protect your personal information.',
    hero: { title: 'Privacy Policy' },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Privacy Policy', path: '/privacy-policy' }],
    sections: [
      {
        type: 'text',
        title: 'Privacy Policy',
        content: 'LIXIL Window Systems Private Limited ("TOSTEM", "we", "us", or "our") is committed to protecting the privacy of our customers and website visitors. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.\n\nInformation We Collect:\nWe may collect personal information such as your name, email address, phone number, and location when you fill out a form on our website, request a quotation, or contact us for support.\n\nHow We Use Your Information:\nWe use the information we collect to respond to your enquiries, provide quotes, improve our products and services, and communicate with you about relevant offerings.\n\nData Security:\nWe implement appropriate security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction.\n\nContact Us:\nIf you have questions about this Privacy Policy, please contact us at support.lwsindia@lixil.com.',
      },
    ],
  },

  '/csr-policy': {
    path: '/csr-policy',
    title: 'CSR Policy',
    metaTitle: 'CSR Policy - Tostem India',
    metaDescription: 'Learn about TOSTEM India\'s Corporate Social Responsibility policy and our commitment to making a positive impact.',
    hero: { title: 'CSR Policy' },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'CSR Policy', path: '/csr-policy' }],
    sections: [
      {
        type: 'text',
        title: 'Corporate Social Responsibility',
        content: 'At TOSTEM India, we believe in conducting business responsibly and contributing positively to the communities we serve. Our Corporate Social Responsibility (CSR) initiatives are aligned with our core values of integrity, excellence, and respect.\n\nWe are committed to sustainable manufacturing practices, environmental stewardship, and supporting community development programs. Our CSR activities focus on education, skill development, environmental conservation, and community welfare.\n\nAs part of the LIXIL Group, we are aligned with global sustainability goals and continuously work to reduce our environmental footprint while creating lasting social impact.',
      },
    ],
  },

  '/what-is-pre-engineered-system-window': {
    path: '/what-is-pre-engineered-system-window',
    title: 'What is Pre-Engineered System Window?',
    metaTitle: 'What is Pre-Engineered System Window? - Tostem India',
    metaDescription: 'Learn what pre-engineered system windows are and how they differ from conventional windows. Discover the advantages of factory-built windows.',
    hero: { title: 'What is a Pre-Engineered System Window?', subtitle: 'Understanding the Innovation' },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Knowledge', path: '/what-is-pre-engineered-system-window' }],
    sections: [
      {
        type: 'text',
        title: 'The Future of Window Manufacturing',
        content: 'A pre-engineered system window is a window that has been completely manufactured, assembled, glazed, and quality-tested in a controlled factory environment before being delivered to the construction site.\n\nThis is fundamentally different from conventional windows, which are typically assembled on-site from loose components. The pre-engineered approach ensures consistent quality, precise dimensions, and reliable performance — every single time.\n\nThink of it this way: just as you wouldn\'t assemble a car from parts on your driveway, why would you assemble windows on a construction site where conditions are far from ideal?',
      },
      {
        type: 'features',
        title: 'Key Differences from Conventional Windows',
        items: [
          { title: 'Factory Assembly', description: 'Completely assembled in a controlled environment vs. on-site assembly with variable conditions.', icon: 'factory' },
          { title: 'Quality Tested', description: 'Every unit is tested before delivery vs. no testing for on-site assembled windows.', icon: 'check-circle' },
          { title: 'Precision Fit', description: 'Computer-aided manufacturing ensures exact dimensions vs. manual measurements and cuts.', icon: 'target' },
          { title: 'Guaranteed Performance', description: 'Pre-tested and certified performance vs. performance that varies with installation quality.', icon: 'shield' },
        ],
      },
    ],
  },

  '/planning-a-system-window': {
    path: '/planning-a-system-window',
    title: 'Planning a System Window',
    metaTitle: 'Planning a System Window - Tostem India',
    metaDescription: 'Guide to planning a system window for your project. Learn about considerations for choosing the right windows and doors.',
    hero: { title: 'Planning a System Window', subtitle: 'Your Guide to Getting It Right' },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Knowledge', path: '/planning-a-system-window' }],
    sections: [
      {
        type: 'text',
        title: 'Essential Planning Considerations',
        content: 'Planning is the key to getting the most out of your window and door investment. Here are the key factors to consider when planning a system window project:\n\n1. Climate & Weather: Consider the local climate conditions — temperature ranges, rainfall, wind speeds, and humidity levels.\n2. Building Orientation: The direction your windows face affects natural light, heat gain, and ventilation.\n3. Acoustic Requirements: If you live in a noisy area, prioritize sound insulation performance.\n4. Energy Efficiency: Look for products with good thermal performance to reduce energy costs.\n5. Security Needs: Consider the security features you need based on the location and use of the building.\n6. Aesthetic Preferences: Choose designs and finishes that complement your architectural style.\n7. Budget: Determine your budget early and look for the best value within your range.',
      },
    ],
  },

  '/system-aluminum-windows': {
    path: '/system-aluminum-windows',
    title: 'System Aluminum Windows',
    metaTitle: 'System Aluminum Windows - Tostem India',
    metaDescription: 'Learn about system aluminum windows and how TOSTEM\'s systematic approach delivers superior quality and performance.',
    hero: { title: 'System Aluminum Windows', subtitle: 'A Systematic Approach to Excellence' },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Knowledge', path: '/system-aluminum-windows' }],
    sections: [
      {
        type: 'text',
        title: 'What Makes It a System?',
        content: 'System aluminum windows are not just windows — they are complete, engineered systems where every component is designed to work together seamlessly. From the frame profiles and hardware to the gaskets and glazing, each element is optimized as part of an integrated system.\n\nThis systematic approach delivers superior performance in every parameter: weather resistance, thermal insulation, sound reduction, security, and durability. When all components are designed to work together, the result is greater than the sum of its parts.\n\nTOSTEM\'s system windows are the result of decades of research, development, and refinement. Our systematic approach ensures that every product delivers consistent, reliable performance — guaranteed.',
      },
    ],
  },

  '/tada/tada-2025': {
    path: '/tada/tada-2025',
    title: 'TADA 2025',
    metaTitle: 'TADA 2025 - Tostem India',
    metaDescription: 'TOSTEM Architecture & Design Awards 2025. Celebrating excellence in architecture and design.',
    hero: { title: 'TADA 2025', subtitle: 'TOSTEM Architecture & Design Awards' },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'TADA 2025', path: '/tada/tada-2025' }],
    sections: [
      {
        type: 'text',
        title: 'TOSTEM Architecture & Design Awards 2025',
        content: 'The TOSTEM Architecture & Design Awards (TADA) celebrate and recognize excellence in architecture and design across India. TADA 2025 continues our tradition of honoring the most innovative and inspiring projects in the built environment.\n\nThis prestigious awards program brings together architects, designers, and builders who are pushing the boundaries of design and construction. It is our way of celebrating the creative vision and technical expertise that transforms spaces and improves lives.',
      },
    ],
  },

  '/tada/tada-2024': {
    path: '/tada/tada-2024',
    title: 'TADA 2024',
    metaTitle: 'TADA 2024 - Tostem India',
    metaDescription: 'TOSTEM Architecture & Design Awards 2024. Celebrating excellence in architecture and design.',
    hero: { title: 'TADA 2024', subtitle: 'TOSTEM Architecture & Design Awards' },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'TADA 2024', path: '/tada/tada-2024' }],
    sections: [
      {
        type: 'text',
        title: 'TOSTEM Architecture & Design Awards 2024',
        content: 'TADA 2024 recognized outstanding achievements in architecture and design across India. The awards celebrated projects that demonstrated innovation, sustainability, and design excellence in the built environment.',
      },
    ],
  },

  '/tada/tada-2023': {
    path: '/tada/tada-2023',
    title: 'TADA 2023',
    metaTitle: 'TADA 2023 - Tostem India',
    metaDescription: 'TOSTEM Architecture & Design Awards 2023. Celebrating excellence in architecture and design.',
    hero: { title: 'TADA 2023', subtitle: 'TOSTEM Architecture & Design Awards' },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'TADA 2023', path: '/tada/tada-2023' }],
    sections: [
      {
        type: 'text',
        title: 'TOSTEM Architecture & Design Awards 2023',
        content: 'TADA 2023 was the inaugural edition of the TOSTEM Architecture & Design Awards, setting the stage for a prestigious annual celebration of design excellence in India.',
      },
    ],
  },

  // ==================== DOOR DESIGN PAGES ====================
  '/designs/aluminium-sliding-doors': {
    path: '/designs/aluminium-sliding-doors',
    title: 'Aluminium Sliding Doors',
    metaTitle: 'Aluminium Sliding Doors - Latest Designs & Prices | Tostem India',
    metaDescription: 'Explore TOSTEM aluminium sliding doors with Japanese engineering. Smooth-gliding operation, premium finishes, and superior weather performance.',
    hero: {
      title: 'Aluminium Sliding Doors',
      subtitle: 'Smooth-Gliding Doors with Japanese Precision',
      description: 'TOSTEM aluminium sliding doors combine effortless operation with elegant design. Our sliding doors feature advanced track systems for smooth, quiet operation and are available in multiple configurations to suit any space.',
    },
    breadcrumb: [
      { label: 'Home', path: '/' },
      { label: 'Aluminium Doors', path: '/categories/aluminium-doors-design-prices' },
      { label: 'Sliding Doors', path: '/designs/aluminium-sliding-doors' },
    ],
    sections: [
      {
        type: 'image-text',
        title: 'Effortless Elegance in Every Slide',
        description: 'TOSTEM aluminium sliding doors are designed for spaces where you want to maximize natural light and views while maintaining easy access. The smooth-gliding mechanism operates on precision-engineered tracks that ensure years of silent, effortless operation.\n\nAvailable in 2-panel, 3-panel, and 4-panel configurations, our sliding doors can transform any opening into a stunning architectural feature. Each door is pre-engineered in our factory, glazed and tested before delivery, ensuring consistent quality and perfect installation.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2024/11/Aluminium-Sliding-Doors_.jpg',
        imageAlt: 'TOSTEM Aluminium Sliding Doors',
      },
      {
        type: 'features',
        title: 'Key Features',
        items: [
          { title: 'Smooth Glide System', description: 'Precision-engineered tracks and rollers for silent, effortless operation over thousands of cycles.', icon: 'settings' },
          { title: 'Wide Glass Panels', description: 'Large glass panels maximize natural light and provide unobstructed views of the outdoors.', icon: 'layers' },
          { title: 'Space Saving', description: 'Sliding mechanism requires no swing space, making it ideal for rooms with limited floor area.', icon: 'home' },
          { title: 'Weather Protection', description: 'Advanced sealing system provides excellent protection against rain, wind, and dust.', icon: 'shield' },
          { title: 'TEXGUARD Coating', description: 'Surface protection with scratch resistance for up to 40 years, maintaining beauty and performance.', icon: 'sparkles' },
          { title: 'Multiple Configurations', description: 'Available in 2-track, 3-track, and 4-track options with various panel arrangements.', icon: 'grid' },
        ],
      },
      {
        type: 'cards',
        title: 'Sliding Door Configurations',
        items: [
          { title: 'Double Sliding Door', description: '2 panels on 2 tracks — the classic sliding door for standard openings.', image: 'https://www.tostemindia.com/wp-content/uploads/2020/08/1_ProductLineUp_DoubleSlidngDoor_Natural_White.png' },
          { title: '4-Sliding Door', description: '4 panels on 2 tracks for wider openings with enhanced views.', image: 'https://www.tostemindia.com/wp-content/uploads/2020/08/2_ProductLineUp_4-Sliding-Door_Natural_White.png' },
          { title: 'Triple Sliding Door', description: '3 panels on 3 tracks for versatile opening options.', image: 'https://www.tostemindia.com/wp-content/uploads/2020/08/6_ProductLineUp_TripleSlidngDoorSSF_Natural_White.png' },
        ],
      },
      {
        type: 'cta',
        title: 'Interested in Sliding Doors?',
        content: 'Get a personalised quotation for your project.',
        items: [{ title: 'Get Quotation', link: '/get-quotation' }],
      },
    ],
  },

  '/designs/aluminium-casement-doors': {
    path: '/designs/aluminium-casement-doors',
    title: 'Aluminium Casement Doors',
    metaTitle: 'Aluminium Casement Doors - Latest Designs & Prices | Tostem India',
    metaDescription: 'Explore TOSTEM aluminium casement doors with superior weather performance, elegant design, and Japanese engineering. In-swing and out-swing options available.',
    hero: {
      title: 'Aluminium Casement Doors',
      subtitle: 'Elegant Hinged Doors with Superior Sealing',
      description: 'TOSTEM aluminium casement doors offer a perfect blend of elegance and functionality. With their classic hinged design, these doors provide excellent ventilation control and wide openings with compression seals for superior weather performance.',
    },
    breadcrumb: [
      { label: 'Home', path: '/' },
      { label: 'Aluminium Doors', path: '/categories/aluminium-doors-design-prices' },
      { label: 'Casement Doors', path: '/designs/aluminium-casement-doors' },
    ],
    sections: [
      {
        type: 'image-text',
        title: 'Classic Design, Modern Performance',
        description: 'TOSTEM aluminium casement doors bring the timeless elegance of hinged doors together with modern aluminium technology. The compression seal mechanism ensures superior weather performance — when the door closes, the sash compresses against the frame, creating an airtight, watertight seal.\n\nAvailable in both in-swing and out-swing configurations, with single or double door options, our casement doors suit a wide range of architectural styles and functional requirements. Each door is pre-engineered and factory-tested before delivery.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2020/08/casement-min-1349x284.jpg',
        imageAlt: 'TOSTEM Aluminium Casement Doors',
      },
      {
        type: 'features',
        title: 'Key Features',
        items: [
          { title: 'Compression Seal', description: 'Superior weather sealing through compression technology that blocks air, water, and dust.', icon: 'shield' },
          { title: 'Full Opening', description: 'Hinged design allows for complete opening and maximum ventilation.', icon: 'wind' },
          { title: 'Security Hardware', description: 'Multi-point locking systems for enhanced security and peace of mind.', icon: 'lock' },
          { title: 'Versatile Swing', description: 'Available in in-swing and out-swing configurations to suit your space.', icon: 'arrow-left-right' },
          { title: 'TEXGUARD Coating', description: 'Surface protection with scratch resistance for up to 40 years.', icon: 'sparkles' },
          { title: 'Pre-Engineered', description: 'Factory-glazed and tested before delivery for consistent quality.', icon: 'check-circle' },
        ],
      },
      {
        type: 'cards',
        title: 'Casement Door Configurations',
        items: [
          { title: 'In-Swing Double Door', description: 'Two panels swinging inward for grand openings and excellent ventilation.', image: 'https://www.tostemindia.com/wp-content/uploads/2020/08/In-Swing-door-double.png' },
          { title: 'In-Swing Single Door', description: 'Single panel in-swing door ideal for standard doorways.', image: 'https://www.tostemindia.com/wp-content/uploads/2020/08/In-Swing-door-single.png' },
          { title: 'Out-Swing Double Door', description: 'Two panels swinging outward, saving interior floor space.', image: 'https://www.tostemindia.com/wp-content/uploads/2020/08/Out-Swing-door-double.png' },
          { title: 'Out-Swing Single Door', description: 'Single out-swing panel for spaces where inward opening is not possible.', image: 'https://www.tostemindia.com/wp-content/uploads/2020/08/out-swing-door-single-grants-thumb.png' },
        ],
      },
      {
        type: 'cta',
        title: 'Interested in Casement Doors?',
        content: 'Get a personalised quotation for your project.',
        items: [{ title: 'Get Quotation', link: '/get-quotation' }],
      },
    ],
  },

  '/designs/aluminium-french-doors': {
    path: '/designs/aluminium-french-doors',
    title: 'Aluminium French Doors',
    metaTitle: 'Aluminium French Doors - Latest Designs & Prices | Tostem India',
    metaDescription: 'Explore TOSTEM aluminium French doors with classic styling and modern performance. Double-door design with premium finishes and Japanese engineering.',
    hero: {
      title: 'Aluminium French Doors',
      subtitle: 'Timeless Elegance, Modern Performance',
      description: 'TOSTEM aluminium French doors bring classic elegance to modern living. The iconic double-door design creates a grand entrance while providing excellent ventilation and natural light with precision hardware and advanced sealing.',
    },
    breadcrumb: [
      { label: 'Home', path: '/' },
      { label: 'Aluminium Doors', path: '/categories/aluminium-doors-design-prices' },
      { label: 'French Doors', path: '/designs/aluminium-french-doors' },
    ],
    sections: [
      {
        type: 'image-text',
        title: 'The Art of French Door Design',
        description: 'French doors have been a symbol of elegance and sophistication for centuries. TOSTEM reimagines this classic design with modern aluminium technology, creating doors that maintain the timeless aesthetic while delivering superior performance, security, and durability.\n\nOur French doors feature fine sightlines that maximize glass area and natural light, while the double-door opening provides excellent ventilation and a wide passage. The precision-engineered hardware ensures smooth operation and reliable performance for years to come.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2021/02/French-Doors-627x317.jpg',
        imageAlt: 'TOSTEM Aluminium French Doors',
      },
      {
        type: 'features',
        title: 'Key Features',
        items: [
          { title: 'Classic Elegance', description: 'Timeless French door styling that adds character and sophistication to any space.', icon: 'crown' },
          { title: 'Double Door Opening', description: 'Both doors open for maximum access, ventilation, and visual impact.', icon: 'doors-open' },
          { title: 'Fine Sightlines', description: 'Elegant narrow profiles for a refined aesthetic and maximum glass area.', icon: 'eye' },
          { title: 'Security Hardware', description: 'Multi-point locking for enhanced security on both door panels.', icon: 'lock' },
          { title: 'TEXGUARD Protection', description: 'Surface coating with scratch resistance for up to 40 years of beauty.', icon: 'sparkles' },
        ],
      },
      {
        type: 'cta',
        title: 'Interested in French Doors?',
        content: 'Get a personalised quotation for your project.',
        items: [{ title: 'Get Quotation', link: '/get-quotation' }],
      },
    ],
  },

  '/designs/aluminium-bi-folding-doors': {
    path: '/designs/aluminium-bi-folding-doors',
    title: 'Aluminium Bi-Fold Doors',
    metaTitle: 'Aluminium Bi-Fold Doors - Latest Designs & Prices | Tostem India',
    metaDescription: 'Explore TOSTEM aluminium bi-fold doors for seamless indoor-outdoor connections. Stunning folding doors with Japanese engineering and premium finishes.',
    hero: {
      title: 'Aluminium Bi-Fold Doors',
      subtitle: 'Seamless Indoor-Outdoor Living',
      description: 'TOSTEM aluminium bi-fold doors create dramatic openings that seamlessly connect indoor and outdoor spaces. When fully opened, the panels fold neatly to one side, creating an expansive opening that transforms your living space.',
    },
    breadcrumb: [
      { label: 'Home', path: '/' },
      { label: 'Aluminium Doors', path: '/categories/aluminium-doors-design-prices' },
      { label: 'Bi-Fold Doors', path: '/designs/aluminium-bi-folding-doors' },
    ],
    sections: [
      {
        type: 'image-text',
        title: 'Transform Your Space with Bi-Fold Doors',
        description: 'TOSTEM bi-fold doors are the ultimate choice for creating seamless transitions between indoor and outdoor living spaces. When fully opened, the panels fold away compactly, creating an expansive opening that blurs the boundary between your interior and the outdoors.\n\nOur bi-fold doors feature precision-engineered hardware that ensures smooth, reliable folding action even with large, heavy panels. The top-hung design eliminates the need for floor tracks, creating a clean threshold and easy access for all users.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2021/02/Amazing-Aluminium-Door-422x329.jpg',
        imageAlt: 'TOSTEM Aluminium Bi-Fold Doors',
      },
      {
        type: 'features',
        title: 'Key Features',
        items: [
          { title: 'Full Opening', description: 'Panels fold away completely for maximum opening width and seamless transitions.', icon: 'maximize' },
          { title: 'Indoor-Outdoor Flow', description: 'Create stunning connections between interior and exterior living spaces.', icon: 'sun' },
          { title: 'Smooth Folding', description: 'Precision hardware for effortless panel movement and reliable operation.', icon: 'settings' },
          { title: 'Multiple Panels', description: 'Configurable with 2 to 7 panels to suit any opening width.', icon: 'grid' },
          { title: 'Weather Protection', description: 'Advanced sealing systems for superior weather performance when closed.', icon: 'shield' },
          { title: 'TEXGUARD Coating', description: 'Surface protection with scratch resistance for up to 40 years.', icon: 'sparkles' },
        ],
      },
      {
        type: 'cta',
        title: 'Interested in Bi-Fold Doors?',
        content: 'Get a personalised quotation for your project.',
        items: [{ title: 'Get Quotation', link: '/get-quotation' }],
      },
    ],
  },

  '/designs/aluminium-corner-slider-door': {
    path: '/designs/aluminium-corner-slider-door',
    title: 'Aluminium Corner Slider Door',
    metaTitle: 'Aluminium Corner Slider Door - Latest Designs & Prices | Tostem India',
    metaDescription: 'Explore TOSTEM aluminium corner slider doors for dramatic architectural statements. Eliminate corner posts for stunning open corners with Japanese engineering.',
    hero: {
      title: 'Aluminium Corner Slider Door',
      subtitle: 'Dramatic Architecture, Open Corners',
      description: 'TOSTEM aluminium corner slider doors create stunning architectural statements by eliminating the corner post and opening up the entire corner of a room. This innovative design transforms spaces with dramatic, unobstructed openings.',
    },
    breadcrumb: [
      { label: 'Home', path: '/' },
      { label: 'Aluminium Doors', path: '/categories/aluminium-doors-design-prices' },
      { label: 'Corner Slider Door', path: '/designs/aluminium-corner-slider-door' },
    ],
    sections: [
      {
        type: 'image-text',
        title: 'Open Up Your Corners',
        description: 'TOSTEM corner slider doors are the pinnacle of architectural innovation. By eliminating the traditional corner post, these doors create a completely open corner that transforms the way you experience your space. When both doors slide open, the entire corner becomes a seamless connection to the outdoors.\n\nThis dramatic design is made possible by advanced structural engineering and precision manufacturing. Each corner slider is custom-engineered for the specific project, ensuring perfect alignment, smooth operation, and reliable weather performance.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-door-a.jpg',
        imageAlt: 'TOSTEM Aluminium Corner Slider Door',
      },
      {
        type: 'features',
        title: 'Key Features',
        items: [
          { title: 'Corner Opening', description: 'Eliminates the corner post for a dramatic, open corner effect with panoramic views.', icon: 'maximize' },
          { title: 'Architectural Impact', description: 'Creates a stunning visual statement that transforms any building.', icon: 'building' },
          { title: 'Smooth Operation', description: 'Precision-engineered for effortless corner sliding along both walls.', icon: 'settings' },
          { title: 'Weather Performance', description: 'Advanced sealing maintains weather resistance even at corner junctions.', icon: 'shield' },
          { title: 'Custom Engineered', description: 'Each unit is designed for the specific project requirements.', icon: 'ruler' },
        ],
      },
      {
        type: 'cta',
        title: 'Interested in Corner Slider Doors?',
        content: 'Get a personalised quotation for your project.',
        items: [{ title: 'Get Quotation', link: '/get-quotation' }],
      },
    ],
  },

  '/designs/aluminium-slide-fold-doors': {
    path: '/designs/aluminium-slide-fold-doors',
    title: 'Aluminium Slide and Fold Doors',
    metaTitle: 'Aluminium Slide and Fold Doors - Latest Designs & Prices | Tostem India',
    metaDescription: 'Explore TOSTEM aluminium slide and fold doors combining smooth sliding with compact folding. Versatile operation with Japanese engineering and premium finishes.',
    hero: {
      title: 'Aluminium Slide and Fold Doors',
      subtitle: 'The Best of Both Worlds',
      description: 'TOSTEM slide and fold doors offer the ultimate in versatility, combining the smooth operation of sliding doors with the space-saving benefits of folding doors. Panels slide and fold simultaneously for maximum flexibility.',
    },
    breadcrumb: [
      { label: 'Home', path: '/' },
      { label: 'Aluminium Doors', path: '/categories/aluminium-doors-design-prices' },
      { label: 'Slide and Fold Doors', path: '/designs/aluminium-slide-fold-doors' },
    ],
    sections: [
      {
        type: 'image-text',
        title: 'Versatility Meets Performance',
        description: 'TOSTEM slide and fold doors represent the perfect fusion of two popular door types. The innovative mechanism allows panels to slide smoothly along the track and then fold compactly, giving you the best of both worlds — the effortless glide of a sliding door with the space efficiency of a folding door.\n\nThis versatile design allows you to choose how many panels to open based on your needs. Open just one panel for everyday access, or slide and fold them all for a dramatic, wide opening on special occasions.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-door-c.jpg',
        imageAlt: 'TOSTEM Aluminium Slide and Fold Doors',
      },
      {
        type: 'features',
        title: 'Key Features',
        items: [
          { title: 'Dual Operation', description: 'Combines sliding and folding for maximum flexibility in how you use your door.', icon: 'arrow-left-right' },
          { title: 'Space Efficient', description: 'Panels fold compactly to maximize usable floor space in any room.', icon: 'home' },
          { title: 'Smooth Operation', description: 'Precision hardware for effortless panel movement in both modes.', icon: 'settings' },
          { title: 'Flexible Opening', description: 'Choose how many panels to open — from one to all — based on your needs.', icon: 'grid' },
          { title: 'Weather Sealed', description: 'Advanced sealing for excellent weather performance in all conditions.', icon: 'shield' },
        ],
      },
      {
        type: 'cta',
        title: 'Interested in Slide and Fold Doors?',
        content: 'Get a personalised quotation for your project.',
        items: [{ title: 'Get Quotation', link: '/get-quotation' }],
      },
    ],
  },

  '/designs/ventilation-doors': {
    path: '/designs/ventilation-doors',
    title: 'Ventilation Doors',
    metaTitle: 'Ventilation Doors - Tostem India',
    metaDescription: 'Explore TOSTEM ventilation doors with integrated airflow for comfort without compromising security. Japanese engineering for modern Indian homes.',
    hero: {
      title: 'Ventilation Doors',
      subtitle: 'Fresh Air Without Compromise',
      description: 'TOSTEM ventilation doors combine the functionality of a door with integrated ventilation features. These innovative doors allow fresh air to circulate while maintaining security and weather protection.',
    },
    breadcrumb: [
      { label: 'Home', path: '/' },
      { label: 'Airflow System', path: '/categories/airflow-system' },
      { label: 'Ventilation Doors', path: '/designs/ventilation-doors' },
    ],
    sections: [
      {
        type: 'image-text',
        title: 'Breathe Easy with Ventilation Doors',
        description: 'In India\'s climate, proper ventilation is essential for comfortable living. TOSTEM ventilation doors are designed to provide continuous airflow without compromising on security, weather protection, or aesthetics. The integrated ventilation system allows fresh air to enter while keeping rain, dust, and insects out.\n\nThese doors are ideal for spaces that need constant air circulation — such as bathrooms, kitchens, and utility areas — or for homeowners who prefer natural ventilation over air conditioning. The adjustable airflow control lets you manage the amount of ventilation to suit your comfort.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-door-d.jpg',
        imageAlt: 'TOSTEM Ventilation Doors',
      },
      {
        type: 'features',
        title: 'Key Features',
        items: [
          { title: 'Integrated Ventilation', description: 'Built-in ventilation for continuous airflow without opening the door fully.', icon: 'wind' },
          { title: 'Security Maintained', description: 'Ventilation without compromising on door security — stay safe while breathing fresh air.', icon: 'shield' },
          { title: 'Weather Protected', description: 'Advanced design prevents water ingress during rain while allowing airflow.', icon: 'cloud' },
          { title: 'Insect Screen', description: 'Optional insect screens for bug-free ventilation year-round.', icon: 'bug' },
          { title: 'Adjustable Airflow', description: 'Control the amount of ventilation to match your comfort level.', icon: 'settings' },
        ],
      },
      {
        type: 'cta',
        title: 'Interested in Ventilation Doors?',
        content: 'Get a personalised quotation for your project.',
        items: [{ title: 'Get Quotation', link: '/get-quotation' }],
      },
    ],
  },

  '/designs/giesta-doors': {
    path: '/designs/giesta-doors',
    title: 'GIESTA Steel Entrance Doors',
    metaTitle: 'GIESTA Steel Entrance Doors - Tostem India',
    metaDescription: 'Explore the GIESTA range of premium steel entrance doors from TOSTEM. Japanese engineering meets stunning design for security and style.',
    hero: {
      title: 'GIESTA Steel Entrance Doors',
      subtitle: 'Make a Lasting Impression',
      description: 'The GIESTA range represents the pinnacle of entrance door design. These premium steel entrance doors combine the strength and security of steel with stunning aesthetic options for a grand entrance.',
    },
    breadcrumb: [
      { label: 'Home', path: '/' },
      { label: 'Steel Entrance Doors', path: '/categories/steel-entrance-doors' },
      { label: 'GIESTA Doors', path: '/designs/giesta-doors' },
    ],
    sections: [
      {
        type: 'image-text',
        title: 'The GIESTA Difference',
        description: 'Your entrance door is the first impression of your home. GIESTA steel entrance doors are designed to make that impression unforgettable. Combining the structural strength of steel with exquisite design options, GIESTA doors offer a level of security and beauty that is unmatched.\n\nEach GIESTA door is crafted with meticulous attention to detail, featuring premium materials and advanced manufacturing techniques. The result is an entrance door that not only looks stunning but also provides superior thermal insulation, acoustic performance, and weather resistance.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-door-b.jpg',
        imageAlt: 'GIESTA Steel Entrance Doors',
      },
      {
        type: 'features',
        title: 'Key Features',
        items: [
          { title: 'Steel Construction', description: 'Robust steel construction for maximum security and long-lasting durability.', icon: 'shield' },
          { title: 'Stunning Designs', description: 'Wide range of design options from contemporary to classic, to suit any architectural style.', icon: 'palette' },
          { title: 'Superior Insulation', description: 'Excellent thermal and acoustic insulation performance for year-round comfort.', icon: 'thermometer' },
          { title: 'Weather Resistant', description: 'Designed to withstand harsh Indian weather conditions without deterioration.', icon: 'cloud' },
          { title: 'Premium Finishes', description: 'Multiple finish options including wood grain textures and solid colours.', icon: 'sparkles' },
        ],
      },
      {
        type: 'cta',
        title: 'Interested in GIESTA Doors?',
        content: 'Get a personalised quotation for your project.',
        items: [{ title: 'Get Quotation', link: '/get-quotation' }],
      },
    ],
  },

  '/designs/giesta-ventilation-doors': {
    path: '/designs/giesta-ventilation-doors',
    title: 'GIESTA Ventilation Doors',
    metaTitle: 'GIESTA Ventilation Doors - Tostem India',
    metaDescription: 'Explore GIESTA ventilation doors with integrated airflow system from TOSTEM. Security, style, and fresh air in one premium steel entrance door.',
    hero: {
      title: 'GIESTA Ventilation Doors',
      subtitle: 'Security Meets Fresh Air',
      description: 'GIESTA ventilation doors combine the security and design excellence of the GIESTA range with integrated ventilation features for entrance applications where both security and airflow are important.',
    },
    breadcrumb: [
      { label: 'Home', path: '/' },
      { label: 'Steel Entrance Doors', path: '/categories/steel-entrance-doors' },
      { label: 'GIESTA Ventilation', path: '/designs/giesta-ventilation-doors' },
    ],
    sections: [
      {
        type: 'image-text',
        title: 'Ventilation Without Compromise',
        description: 'The GIESTA ventilation door is the perfect solution for homeowners who want the security and beauty of a steel entrance door along with the ability to let fresh air circulate. The integrated ventilation system allows controlled airflow while the door remains closed and securely locked.\n\nThis innovative design is particularly beneficial for entrance doors that face enclosed porches, lobbies, or corridors where natural ventilation is limited. The adjustable ventilation feature lets you enjoy fresh air without compromising on the security and weather protection that GIESTA doors are known for.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-door-b.jpg',
        imageAlt: 'GIESTA Ventilation Doors',
      },
      {
        type: 'features',
        title: 'Key Features',
        items: [
          { title: 'Ventilation + Security', description: 'Integrated ventilation without compromising door security — locked and ventilating simultaneously.', icon: 'wind' },
          { title: 'GIESTA Design', description: 'All the design options and premium quality of the GIESTA range with added ventilation.', icon: 'palette' },
          { title: 'Adjustable Airflow', description: 'Control the amount of ventilation to match weather conditions and comfort.', icon: 'settings' },
          { title: 'Insect Protection', description: 'Built-in insect screen for bug-free ventilation throughout the year.', icon: 'shield' },
          { title: 'Weather Sealed', description: 'Advanced sealing prevents water ingress even during heavy monsoon rain.', icon: 'cloud' },
        ],
      },
      {
        type: 'cta',
        title: 'Interested in GIESTA Ventilation Doors?',
        content: 'Get a personalised quotation for your project.',
        items: [{ title: 'Get Quotation', link: '/get-quotation' }],
      },
    ],
  },

  '/designs/ventilation-slots': {
    path: '/designs/ventilation-slots',
    title: 'Ventilation Slots',
    metaTitle: 'Ventilation Slots - Tostem India',
    metaDescription: 'Explore TOSTEM ventilation slots for integrated airflow in windows and doors. Slim, efficient, and weather-protected ventilation solutions.',
    hero: {
      title: 'Ventilation Slots',
      subtitle: 'Slim Ventilation, Integrated Design',
      description: 'TOSTEM ventilation slots are slim, integrated ventilation elements that can be incorporated into windows and doors. They provide controlled airflow without compromising weather performance or security.',
    },
    breadcrumb: [
      { label: 'Home', path: '/' },
      { label: 'Airflow System', path: '/categories/airflow-system' },
      { label: 'Ventilation Slots', path: '/designs/ventilation-slots' },
    ],
    sections: [
      {
        type: 'image-text',
        title: 'Seamless Ventilation Integration',
        description: 'TOSTEM ventilation slots offer an elegant solution for adding ventilation to windows and doors without the need for separate openings. These slim profiles are designed to be seamlessly integrated into the frame, providing a clean, architectural look while delivering effective airflow.\n\nThe innovative design ensures that ventilation slots maintain the weather performance and security of the window or door system. Adjustable controls allow you to regulate airflow based on conditions, and built-in insect screens keep bugs out while letting fresh air in.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/window1.jpg',
        imageAlt: 'TOSTEM Ventilation Slots',
      },
      {
        type: 'features',
        title: 'Key Features',
        items: [
          { title: 'Slim Integration', description: 'Seamlessly integrated into window and door frames without visual disruption.', icon: 'layers' },
          { title: 'Controlled Airflow', description: 'Adjustable ventilation for precise air circulation control in any room.', icon: 'wind' },
          { title: 'Weather Protected', description: 'Designed to prevent water ingress during rain while allowing ventilation.', icon: 'cloud' },
          { title: 'Security Compliant', description: 'Maintains the security integrity of the window or door system.', icon: 'shield' },
          { title: 'Insect Screen', description: 'Built-in insect mesh for bug-free ventilation around the clock.', icon: 'bug' },
        ],
      },
      {
        type: 'cta',
        title: 'Interested in Ventilation Slots?',
        content: 'Get a personalised quotation for your project.',
        items: [{ title: 'Get Quotation', link: '/get-quotation' }],
      },
    ],
  },

  // ==================== WINDOW DESIGN PAGES ====================
  '/designs/aluminium-sliding-windows': {
    path: '/designs/aluminium-sliding-windows',
    title: 'Aluminium Sliding Windows',
    metaTitle: 'Aluminium Sliding Windows - Latest Designs & Prices | Tostem India',
    metaDescription: 'Explore TOSTEM aluminium sliding windows with effortless operation and sleek profiles. Japanese engineering for modern Indian homes and offices.',
    hero: {
      title: 'Aluminium Sliding Windows',
      subtitle: 'Effortless Operation, Elegant Design',
      description: 'TOSTEM aluminium sliding windows are the perfect combination of sleek design and smooth operation. The horizontal sliding mechanism allows for easy ventilation control, while slim profiles maximize natural light and views.',
    },
    breadcrumb: [
      { label: 'Home', path: '/' },
      { label: 'Aluminium Windows', path: '/categories/aluminium-windows-design-prices' },
      { label: 'Sliding Windows', path: '/designs/aluminium-sliding-windows' },
    ],
    sections: [
      {
        type: 'image-text',
        title: 'Smooth Sliding, Stunning Views',
        description: 'TOSTEM aluminium sliding windows are designed for spaces where you want to maximize views and natural light while maintaining easy ventilation control. The horizontal sliding mechanism operates on precision-engineered tracks for years of silent, effortless performance.\n\nAvailable in 2-panel, 3-panel, and multi-track configurations, our sliding windows can be tailored to suit any room or architectural requirement. Each window is pre-engineered in our factory, glazed and tested before delivery, ensuring consistent quality and perfect installation every time.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/window-banner-1349x284-1-1349x284.jpg',
        imageAlt: 'TOSTEM Aluminium Sliding Windows',
      },
      {
        type: 'features',
        title: 'Key Features',
        items: [
          { title: 'Effortless Sliding', description: 'Precision-engineered tracks and rollers for smooth, silent operation over thousands of cycles.', icon: 'settings' },
          { title: 'Maximum Views', description: 'Slim profiles maximize glass area and provide unobstructed views.', icon: 'eye' },
          { title: 'Ventilation Control', description: 'Adjustable opening for precise airflow control in any room.', icon: 'wind' },
          { title: 'Space Efficient', description: 'No swing-out space required — ideal for rooms with limited wall area.', icon: 'home' },
          { title: 'Weather Protection', description: 'Advanced sealing system provides excellent protection against rain, wind, and dust.', icon: 'shield' },
          { title: 'TEXGUARD Coating', description: 'Surface protection with scratch resistance for up to 40 years.', icon: 'sparkles' },
        ],
      },
      {
        type: 'cta',
        title: 'Interested in Sliding Windows?',
        content: 'Get a personalised quotation for your project.',
        items: [{ title: 'Get Quotation', link: '/get-quotation' }],
      },
    ],
  },

  '/designs/aluminium-casement-windows': {
    path: '/designs/aluminium-casement-windows',
    title: 'Aluminium Casement Windows',
    metaTitle: 'Aluminium Casement Windows - Latest Designs & Prices | Tostem India',
    metaDescription: 'Explore TOSTEM aluminium casement windows with superior weather performance and classic design. Compression seal technology with Japanese engineering.',
    hero: {
      title: 'Aluminium Casement Windows',
      subtitle: 'Classic Design, Superior Sealing',
      description: 'TOSTEM aluminium casement windows offer the perfect blend of classic design and modern performance. The hinged opening mechanism provides excellent ventilation control, while the compression seal ensures superior weather performance.',
    },
    breadcrumb: [
      { label: 'Home', path: '/' },
      { label: 'Aluminium Windows', path: '/categories/aluminium-windows-design-prices' },
      { label: 'Casement Windows', path: '/designs/aluminium-casement-windows' },
    ],
    sections: [
      {
        type: 'image-text',
        title: 'The Gold Standard in Window Performance',
        description: 'Casement windows are widely regarded as the gold standard for weather performance, and TOSTEM\'s aluminium casement windows take this performance to the next level. The compression seal mechanism — where the sash presses tightly against the frame when closed — creates an airtight, watertight barrier that outperforms all other window types.\n\nBeyond performance, casement windows offer excellent ventilation control. The side-hinged design allows the window to open fully, channeling breezes into the room. Available in single or double configurations, with optional friction stays for holding the window at any open position.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-window-a.jpg',
        imageAlt: 'TOSTEM Aluminium Casement Windows',
      },
      {
        type: 'features',
        title: 'Key Features',
        items: [
          { title: 'Compression Seal', description: 'Superior weather performance through compression technology that blocks air, water, and dust.', icon: 'shield' },
          { title: 'Full Ventilation', description: 'Hinged design allows for complete opening and maximum airflow into the room.', icon: 'wind' },
          { title: 'Easy Cleaning', description: 'Side-hinged design allows easy access to both sides of the glass from inside.', icon: 'sparkles' },
          { title: 'Versatile Design', description: 'Suitable for both traditional and contemporary architectural styles.', icon: 'home' },
          { title: 'Security Features', description: 'Multi-point locking systems and robust hardware for enhanced security.', icon: 'lock' },
        ],
      },
      {
        type: 'cta',
        title: 'Interested in Casement Windows?',
        content: 'Get a personalised quotation for your project.',
        items: [{ title: 'Get Quotation', link: '/get-quotation' }],
      },
    ],
  },

  '/designs/aluminium-hung-awning-windows': {
    path: '/designs/aluminium-hung-awning-windows',
    title: 'Aluminium Awning Windows',
    metaTitle: 'Aluminium Awning Windows - Latest Designs & Prices | Tostem India',
    metaDescription: 'Explore TOSTEM aluminium awning windows with top-hinged design for ventilation even during rain. Japanese engineering for modern Indian homes.',
    hero: {
      title: 'Aluminium Awning Windows',
      subtitle: 'Ventilation in Any Weather',
      description: 'TOSTEM aluminium awning windows feature a top-hinged design that opens outward from the bottom, allowing ventilation even during rain. Perfect for bathrooms, kitchens, and utility areas.',
    },
    breadcrumb: [
      { label: 'Home', path: '/' },
      { label: 'Aluminium Windows', path: '/categories/aluminium-windows-design-prices' },
      { label: 'Awning Windows', path: '/designs/aluminium-hung-awning-windows' },
    ],
    sections: [
      {
        type: 'image-text',
        title: 'Rain or Shine, Breathe Fine',
        description: 'TOSTEM awning windows are ingeniously designed with a top-hinged mechanism that opens outward from the bottom. This creates a protective awning effect — the open window itself acts as a shield, deflecting rain away while allowing fresh air to circulate freely.\n\nThis makes awning windows the ideal choice for spaces that need continuous ventilation regardless of weather conditions. Bathrooms, kitchens, laundries, and utility rooms benefit especially from this design. The compact proportions also make awning windows perfect for positioning higher on walls, combining privacy with ventilation.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-window-b-1.jpg',
        imageAlt: 'TOSTEM Aluminium Awning Windows',
      },
      {
        type: 'features',
        title: 'Key Features',
        items: [
          { title: 'Rain Ventilation', description: 'Can remain open during rain for continuous airflow — the window acts as its own awning.', icon: 'cloud' },
          { title: 'Compact Design', description: 'Ideal for spaces with limited wall area or higher installations.', icon: 'minimize' },
          { title: 'Secure Opening', description: 'Partially open position maintains security while ventilating the room.', icon: 'shield' },
          { title: 'Easy Operation', description: 'Friction stays hold the window in any open position without the need for stays or props.', icon: 'settings' },
          { title: 'Privacy + Airflow', description: 'Install higher on walls for privacy while maintaining natural ventilation.', icon: 'eye' },
        ],
      },
      {
        type: 'cta',
        title: 'Interested in Awning Windows?',
        content: 'Get a personalised quotation for your project.',
        items: [{ title: 'Get Quotation', link: '/get-quotation' }],
      },
    ],
  },

  '/designs/aluminium-fixed-window': {
    path: '/designs/aluminium-fixed-window',
    title: 'Aluminium Fixed Windows',
    metaTitle: 'Aluminium Fixed Windows - Latest Designs & Prices | Tostem India',
    metaDescription: 'Explore TOSTEM aluminium fixed windows for maximum light and unobstructed views. Superior thermal and acoustic performance with Japanese engineering.',
    hero: {
      title: 'Aluminium Fixed Windows',
      subtitle: 'Maximum Light, Unobstructed Views',
      description: 'TOSTEM aluminium fixed windows are designed to maximize natural light and provide unobstructed views. With no moving parts, they offer the thinnest sightlines and the best performance ratings.',
    },
    breadcrumb: [
      { label: 'Home', path: '/' },
      { label: 'Aluminium Windows', path: '/categories/aluminium-windows-design-prices' },
      { label: 'Fixed Windows', path: '/designs/aluminium-fixed-window' },
    ],
    sections: [
      {
        type: 'image-text',
        title: 'Frame the World Outside',
        description: 'TOSTEM fixed windows are the ultimate choice for framing views and flooding interiors with natural light. Without the need for moving parts or opening mechanisms, fixed windows achieve the thinnest possible sightlines, creating an almost invisible barrier between you and the outside world.\n\nFixed windows also deliver the best thermal and acoustic performance of any window type, as there are no gaps or moving seals. This makes them ideal for energy-efficient buildings and spaces where sound insulation is a priority. Combined with our TEXGUARD coating and premium glazing options, fixed windows offer beauty and performance that lasts for decades.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/wide-glass-panel-1.png',
        imageAlt: 'TOSTEM Aluminium Fixed Windows',
      },
      {
        type: 'features',
        title: 'Key Features',
        items: [
          { title: 'Maximum Light', description: 'Largest possible glass area for abundant natural light in any space.', icon: 'sun' },
          { title: 'Unobstructed Views', description: 'Minimal sightlines for clear, expansive views of the outdoors.', icon: 'eye' },
          { title: 'Best Performance', description: 'Superior thermal and acoustic performance with no moving parts or gaps.', icon: 'shield' },
          { title: 'Low Maintenance', description: 'No moving hardware means minimal maintenance and maximum reliability.', icon: 'wrench' },
          { title: 'TEXGUARD Coating', description: 'Surface protection with scratch resistance for up to 40 years.', icon: 'sparkles' },
        ],
      },
      {
        type: 'cta',
        title: 'Interested in Fixed Windows?',
        content: 'Get a personalised quotation for your project.',
        items: [{ title: 'Get Quotation', link: '/get-quotation' }],
      },
    ],
  },

  '/designs/aluminium-glass-to-glass-corner-window': {
    path: '/designs/aluminium-glass-to-glass-corner-window',
    title: 'Glass to Glass Corner Windows',
    metaTitle: 'Glass to Glass Corner Windows - Latest Designs & Prices | Tostem India',
    metaDescription: 'Explore TOSTEM glass to glass corner windows for stunning panoramic views. Eliminate corner mullions for dramatic architectural impact.',
    hero: {
      title: 'Glass to Glass Corner Windows',
      subtitle: 'Panoramic Views, Architectural Drama',
      description: 'TOSTEM glass to glass corner windows create stunning panoramic views by eliminating the corner mullion. This innovative design transforms rooms with corner views and floods spaces with natural light.',
    },
    breadcrumb: [
      { label: 'Home', path: '/' },
      { label: 'Aluminium Windows', path: '/categories/aluminium-windows-design-prices' },
      { label: 'Glass to Glass Corner', path: '/designs/aluminium-glass-to-glass-corner-window' },
    ],
    sections: [
      {
        type: 'image-text',
        title: 'Where Walls Meet Glass',
        description: 'TOSTEM glass to glass corner windows represent the cutting edge of window design. By eliminating the traditional corner mullion, these windows create a seamless glass-to-glass connection at the corner of a room, providing unobstructed panoramic views and an extraordinary sense of space and light.\n\nThe structural silicon bonding technique used in these windows ensures that the corner joint is both strong and weathertight, while the absence of a visible frame creates a dramatic, floating glass effect. This design is particularly effective in living rooms, dining areas, and any space where you want to maximize the connection with the outdoors.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-window-a.jpg',
        imageAlt: 'TOSTEM Glass to Glass Corner Windows',
      },
      {
        type: 'features',
        title: 'Key Features',
        items: [
          { title: 'Panoramic Views', description: 'Eliminate corner mullions for uninterrupted, sweeping corner views.', icon: 'eye' },
          { title: 'Architectural Statement', description: 'Create dramatic visual impact that transforms any room.', icon: 'building' },
          { title: 'Structural Bonding', description: 'Silicon structural bonding for strength, safety, and weather performance.', icon: 'shield' },
          { title: 'Natural Light', description: 'Maximize daylight penetration into interior spaces from two directions.', icon: 'sun' },
          { title: 'Premium Glazing', description: 'Available with high-performance glazing for thermal and acoustic comfort.', icon: 'layers' },
        ],
      },
      {
        type: 'cta',
        title: 'Interested in Corner Windows?',
        content: 'Get a personalised quotation for your project.',
        items: [{ title: 'Get Quotation', link: '/get-quotation' }],
      },
    ],
  },

  '/designs/aluminium-french-windows': {
    path: '/designs/aluminium-french-windows',
    title: 'Aluminium French Windows',
    metaTitle: 'Aluminium French Windows - Latest Designs & Prices | Tostem India',
    metaDescription: 'Explore TOSTEM aluminium French windows with classic styling and modern performance. Double-opening windows with Japanese engineering and premium finishes.',
    hero: {
      title: 'Aluminium French Windows',
      subtitle: 'Classic Charm, Contemporary Performance',
      description: 'TOSTEM aluminium French windows combine the timeless elegance of French design with the superior performance of modern aluminium. These double-opening windows provide excellent ventilation and a classic aesthetic.',
    },
    breadcrumb: [
      { label: 'Home', path: '/' },
      { label: 'Aluminium Windows', path: '/categories/aluminium-windows-design-prices' },
      { label: 'French Windows', path: '/designs/aluminium-french-windows' },
    ],
    sections: [
      {
        type: 'image-text',
        title: 'Timeless Elegance for Modern Living',
        description: 'French windows have been a hallmark of elegant architecture for centuries. TOSTEM brings this classic design into the modern era with aluminium frames that offer superior performance, durability, and low maintenance while preserving the distinctive double-opening aesthetic that makes French windows so appealing.\n\nBoth sashes open fully, providing excellent ventilation and a sense of openness that single-opening windows cannot match. The fine sightlines and elegant proportions of our French windows make them a beautiful addition to any room, whether in a traditional or contemporary setting.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2021/02/French-Doors-627x317.jpg',
        imageAlt: 'TOSTEM Aluminium French Windows',
      },
      {
        type: 'features',
        title: 'Key Features',
        items: [
          { title: 'Classic Design', description: 'Timeless French window styling that adds character and elegance to any space.', icon: 'crown' },
          { title: 'Double Opening', description: 'Both sashes open for maximum ventilation and a wide, open feel.', icon: 'wind' },
          { title: 'Fine Profiles', description: 'Elegant narrow sightlines for refined aesthetics and maximum glass area.', icon: 'eye' },
          { title: 'Versatile Style', description: 'Complements both traditional and modern architectural styles beautifully.', icon: 'home' },
          { title: 'Security Hardware', description: 'Multi-point locking systems for enhanced security on both sashes.', icon: 'lock' },
        ],
      },
      {
        type: 'cta',
        title: 'Interested in French Windows?',
        content: 'Get a personalised quotation for your project.',
        items: [{ title: 'Get Quotation', link: '/get-quotation' }],
      },
    ],
  },

  '/designs/aluminium-tilt-slide-windows': {
    path: '/designs/aluminium-tilt-slide-windows',
    title: 'Aluminium Tilt and Slide Windows',
    metaTitle: 'Aluminium Tilt and Slide Windows - Latest Designs & Prices | Tostem India',
    metaDescription: 'Explore TOSTEM aluminium tilt and slide windows with dual opening modes. Tilt for secure ventilation, slide for full opening with Japanese engineering.',
    hero: {
      title: 'Aluminium Tilt and Slide Windows',
      subtitle: 'Two Opening Modes, One Brilliant Window',
      description: 'TOSTEM tilt and slide windows offer the ultimate in versatility with two opening modes. The tilt position provides secure ventilation, while the slide function allows for full opening and easy cleaning.',
    },
    breadcrumb: [
      { label: 'Home', path: '/' },
      { label: 'Aluminium Windows', path: '/categories/aluminium-windows-design-prices' },
      { label: 'Tilt and Slide Windows', path: '/designs/aluminium-tilt-slide-windows' },
    ],
    sections: [
      {
        type: 'image-text',
        title: 'The Window That Does Both',
        description: 'TOSTEM tilt and slide windows are engineered for those who refuse to compromise. The innovative dual-mode mechanism gives you two distinct opening options in a single window: tilt the sash inward from the top for secure, controlled ventilation, or slide the entire sash horizontally for a full opening.\n\nThe tilt mode is perfect for everyday ventilation — even when you are away from home, the partially open window allows fresh air to circulate while maintaining security. The slide mode is ideal when you want maximum airflow, easy access for cleaning, or an emergency egress route. This versatility makes tilt and slide windows an excellent choice for bedrooms, living rooms, and offices.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/window1.jpg',
        imageAlt: 'TOSTEM Aluminium Tilt and Slide Windows',
      },
      {
        type: 'features',
        title: 'Key Features',
        items: [
          { title: 'Dual Mode', description: 'Tilt for ventilation, slide for full opening — two modes in one window.', icon: 'arrow-left-right' },
          { title: 'Secure Ventilation', description: 'Tilt position allows airflow while maintaining security — safe even when you are away.', icon: 'shield' },
          { title: 'Easy Cleaning', description: 'Slide function provides access to exterior glass from inside for easy cleaning.', icon: 'sparkles' },
          { title: 'Space Efficient', description: 'No swing-out space required — ideal for rooms with limited clearance.', icon: 'home' },
          { title: 'Smooth Operation', description: 'Precision-engineered hardware for effortless switching between modes.', icon: 'settings' },
        ],
      },
      {
        type: 'cta',
        title: 'Interested in Tilt and Slide Windows?',
        content: 'Get a personalised quotation for your project.',
        items: [{ title: 'Get Quotation', link: '/get-quotation' }],
      },
    ],
  },

  '/designs/aluminium-slit-windows': {
    path: '/designs/aluminium-slit-windows',
    title: 'Aluminium Slit Windows',
    metaTitle: 'Aluminium Slit Windows - Latest Designs & Prices | Tostem India',
    metaDescription: 'Explore TOSTEM aluminium slit windows for focused light and architectural interest. Narrow profile windows with Japanese engineering for modern facades.',
    hero: {
      title: 'Aluminium Slit Windows',
      subtitle: 'Focused Light, Architectural Interest',
      description: 'TOSTEM slit windows are narrow-profile windows designed to create dramatic shafts of light and architectural interest. These distinctive windows add contemporary design elements to any facade.',
    },
    breadcrumb: [
      { label: 'Home', path: '/' },
      { label: 'Aluminium Windows', path: '/categories/aluminium-windows-design-prices' },
      { label: 'Slit Windows', path: '/designs/aluminium-slit-windows' },
    ],
    sections: [
      {
        type: 'image-text',
        title: 'Light as a Design Element',
        description: 'TOSTEM slit windows transform natural light into a design feature. These narrow, elongated windows create dramatic shafts of light that move through the room as the day progresses, adding a dynamic element to interior spaces that ordinary windows simply cannot achieve.\n\nArchitects love slit windows for their ability to add visual interest to facades while providing targeted ventilation and light. They are perfect for stairwells, corridors, bathrooms, and feature walls where a full-width window would be impractical but natural light and architectural character are still desired.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/window1.jpg',
        imageAlt: 'TOSTEM Aluminium Slit Windows',
      },
      {
        type: 'features',
        title: 'Key Features',
        items: [
          { title: 'Architectural Interest', description: 'Create dramatic light effects and visual focal points on any facade.', icon: 'sun' },
          { title: 'Focused Light', description: 'Direct natural light exactly where it is needed for stunning interior effects.', icon: 'zap' },
          { title: 'Contemporary Design', description: 'Modern aesthetic that adds character and distinction to any building.', icon: 'palette' },
          { title: 'Compact Profile', description: 'Narrow design ideal for restricted wall spaces and feature installations.', icon: 'minimize' },
          { title: 'Ventilation Option', description: 'Available in both fixed and opening configurations for flexible use.', icon: 'wind' },
        ],
      },
      {
        type: 'cta',
        title: 'Interested in Slit Windows?',
        content: 'Get a personalised quotation for your project.',
        items: [{ title: 'Get Quotation', link: '/get-quotation' }],
      },
    ],
  },

  '/designs/aluminium-vertical-sliding-windows': {
    path: '/designs/aluminium-vertical-sliding-windows',
    title: 'Aluminium Vertical Sliding Windows',
    metaTitle: 'Aluminium Vertical Sliding Windows - Latest Designs & Prices | Tostem India',
    metaDescription: 'Explore TOSTEM aluminium vertical sliding windows with traditional sash styling and modern performance. Counterbalanced operation with Japanese engineering.',
    hero: {
      title: 'Aluminium Vertical Sliding Windows',
      subtitle: 'Classic Sash Style, Modern Performance',
      description: 'TOSTEM vertical sliding windows combine the classic charm of sash windows with modern aluminium performance. The vertical sliding mechanism provides smooth operation and excellent ventilation control.',
    },
    breadcrumb: [
      { label: 'Home', path: '/' },
      { label: 'Aluminium Windows', path: '/categories/aluminium-windows-design-prices' },
      { label: 'Vertical Sliding Windows', path: '/designs/aluminium-vertical-sliding-windows' },
    ],
    sections: [
      {
        type: 'image-text',
        title: 'Classic Sash, Contemporary Craft',
        description: 'The vertical sliding — or sash — window is one of the most enduring window designs in history. TOSTEM brings this classic style into the modern era with aluminium frames that offer the traditional look with none of the maintenance issues associated with timber sash windows.\n\nOur counterbalanced mechanism ensures effortless vertical sliding, while the dual-opening design allows ventilation from both the top and bottom. This is particularly effective for natural convection — warm air exits through the top opening while cool air enters from below. The slim profiles and elegant proportions make these windows a perfect choice for period properties and contemporary homes alike.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2021/06/gallery-window-a.jpg',
        imageAlt: 'TOSTEM Aluminium Vertical Sliding Windows',
      },
      {
        type: 'features',
        title: 'Key Features',
        items: [
          { title: 'Classic Sash Style', description: 'Traditional sash window aesthetics with modern aluminium performance and durability.', icon: 'crown' },
          { title: 'Smooth Sliding', description: 'Counterbalanced mechanism for effortless vertical operation in both directions.', icon: 'settings' },
          { title: 'Dual Ventilation', description: 'Open from top or bottom — or both — for flexible, natural convection ventilation.', icon: 'wind' },
          { title: 'Space Saving', description: 'No swing-out space required — ideal for rooms facing narrow passages or walkways.', icon: 'home' },
          { title: 'Period & Modern', description: 'Equally at home in heritage buildings and contemporary new builds.', icon: 'building' },
        ],
      },
      {
        type: 'cta',
        title: 'Interested in Vertical Sliding Windows?',
        content: 'Get a personalised quotation for your project.',
        items: [{ title: 'Get Quotation', link: '/get-quotation' }],
      },
    ],
  },

  // ==================== INTERIOR DESIGN PAGES ====================
  '/designs/hanging-door': {
    path: '/designs/hanging-door',
    title: 'Hanging Doors',
    metaTitle: 'Hanging Doors - Tostem India',
    metaDescription: 'Explore TOSTEM aluminium hanging doors for modern interior design. Top-hung mechanism for a sleek, contemporary interior door solution.',
    hero: {
      title: 'Hanging Doors',
      subtitle: 'Floating Elegance for Modern Interiors',
      description: 'TOSTEM hanging doors feature a sleek, contemporary design where the door panel appears to float above the floor. The top-hung mechanism eliminates the need for floor tracks, creating a clean, minimalist look.',
    },
    breadcrumb: [
      { label: 'Home', path: '/' },
      { label: 'Interior', path: '/categories/aluminium-interior-door' },
      { label: 'Hanging Doors', path: '/designs/hanging-door' },
    ],
    sections: [
      {
        type: 'image-text',
        title: 'Where Design Defies Gravity',
        description: 'TOSTEM hanging doors create a stunning visual effect — the door panel appears to float effortlessly above the floor, creating a clean, contemporary aesthetic that is perfect for modern interiors. The top-hung mechanism eliminates the need for floor tracks, resulting in an unbroken floor surface that enhances the sense of space and flow.\n\nThis design is particularly effective in open-plan living spaces, where the absence of a floor track allows for seamless transitions between zones. The precision-engineered roller system ensures smooth, quiet operation, while the premium aluminium construction provides the strength and stability needed for large door panels.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2020/09/interior-series-min-1349x284.jpg',
        imageAlt: 'TOSTEM Hanging Doors',
      },
      {
        type: 'features',
        title: 'Key Features',
        items: [
          { title: 'Floor-Free Design', description: 'No floor track required — creates a clean, minimalist look with unbroken floor surfaces.', icon: 'home' },
          { title: 'Smooth Operation', description: 'Top-hung roller mechanism for effortless door movement and silent operation.', icon: 'settings' },
          { title: 'Modern Aesthetic', description: 'Contemporary floating design that enhances any interior space.', icon: 'palette' },
          { title: 'Space Saving', description: 'Eliminates floor tracks for easy cleaning, accessibility, and seamless transitions.', icon: 'maximize' },
          { title: 'Premium Materials', description: 'High-quality aluminium construction for durability and lasting beauty.', icon: 'sparkles' },
        ],
      },
      {
        type: 'cta',
        title: 'Interested in Hanging Doors?',
        content: 'Get a personalised quotation for your project.',
        items: [{ title: 'Get Quotation', link: '/get-quotation' }],
      },
    ],
  },

  '/designs/swing-door': {
    path: '/designs/swing-door',
    title: 'Swing Doors',
    metaTitle: 'Swing Doors - Tostem India',
    metaDescription: 'Explore TOSTEM aluminium swing doors for modern interiors. Elegant interior swing door solutions with Japanese engineering and premium finishes.',
    hero: {
      title: 'Swing Doors',
      subtitle: 'Refined Movement for Interior Spaces',
      description: 'TOSTEM swing doors bring refined elegance to interior spaces. These premium aluminium swing doors feature precision hardware and smooth operation, ideal for room dividers and partitions.',
    },
    breadcrumb: [
      { label: 'Home', path: '/' },
      { label: 'Interior', path: '/categories/aluminium-interior-door' },
      { label: 'Swing Doors', path: '/designs/swing-door' },
    ],
    sections: [
      {
        type: 'image-text',
        title: 'Elegant Movement, Timeless Style',
        description: 'TOSTEM swing doors bring a sense of refined elegance to interior spaces. These premium aluminium doors feature precision-engineered hinges and handles that provide a smooth, controlled swing action, making every opening and closing a pleasure.\n\nIdeal for room dividers, office partitions, and other interior applications, TOSTEM swing doors offer the perfect balance of aesthetics and functionality. The slim aluminium profiles create a sophisticated look that complements any interior design scheme, while the robust construction ensures reliable performance over years of daily use.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2020/09/interior-series-min-1349x284.jpg',
        imageAlt: 'TOSTEM Swing Doors',
      },
      {
        type: 'features',
        title: 'Key Features',
        items: [
          { title: 'Elegant Operation', description: 'Smooth, controlled swing action for refined door movement and premium feel.', icon: 'settings' },
          { title: 'Premium Hardware', description: 'High-quality hinges and handles designed for reliable, long-lasting performance.', icon: 'wrench' },
          { title: 'Design Versatility', description: 'Available in various configurations and finishes to match any interior style.', icon: 'palette' },
          { title: 'Interior Focused', description: 'Specifically designed and engineered for interior applications and daily use.', icon: 'home' },
          { title: 'Slim Profiles', description: 'Elegant narrow frames that create a sophisticated, contemporary look.', icon: 'eye' },
        ],
      },
      {
        type: 'cta',
        title: 'Interested in Swing Doors?',
        content: 'Get a personalised quotation for your project.',
        items: [{ title: 'Get Quotation', link: '/get-quotation' }],
      },
    ],
  },

  '/designs/fixed-divider': {
    path: '/designs/fixed-divider',
    title: 'Fixed Divider',
    metaTitle: 'Fixed Divider - Tostem India',
    metaDescription: 'Explore TOSTEM fixed dividers for modern interior design. Stylish aluminium partition solutions that create distinct zones while allowing light to flow.',
    hero: {
      title: 'Fixed Divider',
      subtitle: 'Define Spaces, Maintain Flow',
      description: 'TOSTEM fixed dividers are stylish aluminium partition solutions that create distinct zones within open spaces while allowing natural light to flow. Perfect for modern open-plan living and working environments.',
    },
    breadcrumb: [
      { label: 'Home', path: '/' },
      { label: 'Interior', path: '/categories/aluminium-interior-door' },
      { label: 'Fixed Divider', path: '/designs/fixed-divider' },
    ],
    sections: [
      {
        type: 'image-text',
        title: 'Separate Spaces, Shared Light',
        description: 'TOSTEM fixed dividers offer an elegant solution for creating distinct zones within open-plan spaces without sacrificing the flow of natural light. These stylish aluminium partitions provide visual separation while maintaining a sense of openness and connection between areas.\n\nWhether you need to separate a living area from a dining space, create a private meeting room in an open office, or define a reading nook within a larger room, TOSTEM fixed dividers deliver the perfect balance of separation and connection. The sleek aluminium profiles and premium glazing options create a sophisticated look that enhances any interior.',
        image: 'https://www.tostemindia.com/wp-content/uploads/2020/09/interior-series-min-1349x284.jpg',
        imageAlt: 'TOSTEM Fixed Dividers',
      },
      {
        type: 'features',
        title: 'Key Features',
        items: [
          { title: 'Zone Creation', description: 'Create distinct areas within open-plan spaces for privacy and function.', icon: 'grid' },
          { title: 'Light Flow', description: 'Allow natural light to pass through while providing visual separation.', icon: 'sun' },
          { title: 'Sleek Design', description: 'Minimalist aluminium profiles for a contemporary, architectural look.', icon: 'eye' },
          { title: 'Flexible Configurations', description: 'Customizable to suit any space and design requirement, from residential to commercial.', icon: 'layers' },
          { title: 'Premium Glazing', description: 'Multiple glass options including frosted, tinted, and clear for varying privacy levels.', icon: 'sparkles' },
        ],
      },
      {
        type: 'cta',
        title: 'Interested in Fixed Dividers?',
        content: 'Get a personalised quotation for your project.',
        items: [{ title: 'Get Quotation', link: '/get-quotation' }],
      },
    ],
  },
};

// Design pages are now included directly in PAGES above
// (previously generated from DESIGNS array - removed for richer content with real image URLs)
// Product pages
const PRODUCT_PAGES: Record<string, PageData> = {
  '/products/aluminum-louver': {
    path: '/products/aluminum-louver',
    title: 'Aluminium Louvers',
    metaTitle: 'Aluminium Louvers at Best Price - Tostem India',
    metaDescription: 'Explore TOSTEM\'s premium aluminium louvers for aesthetic and functional ventilation solutions in commercial and residential buildings.',
    hero: { title: 'Aluminium Louvers', subtitle: 'Functional Elegance' },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Airflow System', path: '/categories/airflow-system' }, { label: 'Aluminium Louvers', path: '/products/aluminum-louver' }],
    sections: [
      {
        type: 'text',
        title: 'Aluminium Louvers by TOSTEM',
        content: 'TOSTEM\'s aluminium louvers combine functional ventilation with architectural aesthetics. These versatile building elements are designed to provide controlled airflow while adding visual interest to building facades. Available in a range of configurations and finishes, our louvers suit both commercial and residential applications.',
      },
      {
        type: 'features',
        title: 'Features',
        items: [
          { title: 'Ventilation Control', description: 'Adjustable blade angles for precise airflow management.', icon: 'wind' },
          { title: 'Weather Protection', description: 'Designed to prevent rain ingress while allowing ventilation.', icon: 'shield' },
          { title: 'Aesthetic Appeal', description: 'Sleek aluminium profiles that enhance building facades.', icon: 'eye' },
          { title: 'Low Maintenance', description: 'Durable aluminium construction with TEXGUARD protection.', icon: 'clock' },
        ],
      },
    ],
  },
  '/products/glass-louver': {
    path: '/products/glass-louver',
    title: 'Glass Louvered Windows',
    metaTitle: 'Glass Louvered Window at Best Price - Manufacturer & Supplier in India',
    metaDescription: 'We manufacture India\'s best glass louvered windows. Get the best designs, prices per sq ft, colours, and quality from TOSTEM India.',
    hero: { title: 'Glass Louvered Windows', subtitle: 'Elegant Ventilation with Natural Light' },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Airflow System', path: '/categories/airflow-system' }, { label: 'Glass Louvers', path: '/products/glass-louver' }],
    sections: [
      {
        type: 'text',
        title: 'Glass Louvered Windows by TOSTEM',
        content: 'TOSTEM manufactures India\'s best glass louvered windows, combining elegant design with superior ventilation performance. Our glass louvers allow natural light to flood in while providing excellent airflow control. Available in a range of designs, colours, and configurations to suit any architectural style.',
      },
      {
        type: 'features',
        title: 'Features',
        items: [
          { title: 'Natural Light', description: 'Glass blades allow light to pass through while providing ventilation.', icon: 'sun' },
          { title: 'Adjustable Ventilation', description: 'Control airflow by adjusting the blade angle.', icon: 'wind' },
          { title: 'Easy Cleaning', description: 'Glass surfaces are easy to clean and maintain.', icon: 'sparkles' },
          { title: 'Modern Aesthetic', description: 'Sleek glass design enhances any space.', icon: 'eye' },
        ],
      },
    ],
  },
  '/products/facade-curtain-wall': {
    path: '/products/facade-curtain-wall',
    title: 'Curtain Wall Facades',
    metaTitle: 'Curtain Wall Facades - Tostem India',
    metaDescription: 'Explore TOSTEM\'s curtain wall facade systems for dramatic building exteriors with superior weather performance.',
    hero: { title: 'Curtain Wall Facades', subtitle: 'Dramatic Building Exteriors' },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Facades', path: '/categories/aluminium-building-architectural-facades' }, { label: 'Curtain Wall', path: '/products/facade-curtain-wall' }],
    sections: [
      {
        type: 'text',
        title: 'Curtain Wall Systems',
        content: 'TOSTEM\'s curtain wall systems create stunning full-height glazed facades that transform building exteriors. These sophisticated systems are designed to span multiple floors, providing dramatic visual impact while maintaining superior weather performance and structural integrity.',
      },
      {
        type: 'features',
        title: 'Features',
        items: [
          { title: 'Full-Height Glazing', description: 'Create dramatic, floor-to-ceiling glazed facades.', icon: 'building' },
          { title: 'Structural Performance', description: 'Engineered to handle wind loads across multiple floors.', icon: 'shield' },
          { title: 'Weather Sealed', description: 'Advanced sealing systems for superior weather performance.', icon: 'droplets' },
          { title: 'Thermal Insulation', description: 'Thermal break technology for energy efficiency.', icon: 'thermometer' },
        ],
      },
    ],
  },
  '/products/facade-store-front': {
    path: '/products/facade-store-front',
    title: 'Store Front Facades',
    metaTitle: 'Store Front Facades - Tostem India',
    metaDescription: 'Explore TOSTEM\'s store front facade systems for commercial applications with maximum visibility and style.',
    hero: { title: 'Store Front Facades', subtitle: 'Commercial Elegance' },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Facades', path: '/categories/aluminium-building-architectural-facades' }, { label: 'Store Front', path: '/products/facade-store-front' }],
    sections: [
      {
        type: 'text',
        title: 'Store Front Systems',
        content: 'TOSTEM\'s store front systems are designed for commercial applications where maximum visibility and style are essential. These elegant framing systems create stunning shop fronts and commercial entrances that attract customers while providing reliable weather performance and security.',
      },
      {
        type: 'features',
        title: 'Features',
        items: [
          { title: 'Maximum Visibility', description: 'Slim profiles for maximum glass area and product visibility.', icon: 'eye' },
          { title: 'Commercial Grade', description: 'Designed for high-traffic commercial environments.', icon: 'building' },
          { title: 'Easy Installation', description: 'Efficient assembly system for faster installation.', icon: 'clock' },
          { title: 'Design Options', description: 'Multiple configurations and finishes available.', icon: 'palette' },
        ],
      },
    ],
  },
};

// Series pages
const SERIES_PAGES: Record<string, PageData> = {
  '/series/grants-windows-doors-series': {
    path: '/series/grants-windows-doors-series',
    title: 'Grants Series',
    metaTitle: 'Grants Series - Break The Norm With Fine Line Of Design & Function | Tostem India',
    metaDescription: 'The Grants series breaks the norm with a fine line of design and function. Explore premium aluminium windows and doors from TOSTEM.',
    hero: { title: 'Grants Series', subtitle: 'Break The Norm With Fine Line Of Design & Function' },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Grants Series', path: '/series/grants-windows-doors-series' }],
    sections: [
      {
        type: 'text',
        title: 'The Grants Series',
        content: 'The Grants series represents TOSTEM\'s commitment to breaking design conventions while maintaining the highest standards of functionality. This series features ultra-slim profiles that maximize views and natural light, creating windows and doors that are as beautiful as they are practical.\n\nWith its fine lines and elegant proportions, the Grants series is perfect for architects and homeowners who refuse to compromise between design and performance.',
      },
      {
        type: 'features',
        title: 'Series Features',
        items: [
          { title: 'Ultra-Slim Profiles', description: 'Fine sightlines that maximize glass area and views.', icon: 'minimize' },
          { title: 'Premium Finish', description: 'Available in a range of anodised and powder-coated finishes.', icon: 'palette' },
          { title: 'High Performance', description: 'Meets the most demanding performance standards.', icon: 'shield' },
          { title: 'Versatile Range', description: 'Available in multiple window and door configurations.', icon: 'layers' },
        ],
      },
    ],
  },
  '/series/atis-windows-doors-series': {
    path: '/series/atis-windows-doors-series',
    title: 'ATIS Series',
    metaTitle: 'ATIS Series - Framing The Beauty Of Living | Tostem India',
    metaDescription: 'The ATIS series frames the beauty of living. Explore premium aluminium windows and doors from TOSTEM India.',
    hero: { title: 'ATIS Series', subtitle: 'Framing The Beauty Of Living' },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'ATIS Series', path: '/series/atis-windows-doors-series' }],
    sections: [
      {
        type: 'text',
        title: 'The ATIS Series',
        content: 'The ATIS series is designed to frame the beauty of living. With its balanced proportions and refined aesthetics, this series creates windows and doors that enhance every space they occupy. The ATIS series combines elegant design with robust performance, making it an ideal choice for a wide range of residential and commercial applications.',
      },
      {
        type: 'features',
        title: 'Series Features',
        items: [
          { title: 'Balanced Design', description: 'Proportions that complement any architectural style.', icon: 'grid' },
          { title: 'Robust Performance', description: 'Engineered for reliable performance in all conditions.', icon: 'shield' },
          { title: 'Wide Range', description: 'Multiple configurations for doors and windows.', icon: 'layers' },
          { title: 'Quality Assurance', description: 'Factory-tested to meet international standards.', icon: 'check-circle' },
        ],
      },
    ],
  },
  '/series/we-plus-windows-doors-series': {
    path: '/series/we-plus-windows-doors-series',
    title: 'We Plus Series',
    metaTitle: 'We Plus Series - Performance Oriented Design | Tostem India',
    metaDescription: 'The We Plus series features performance-oriented design. Explore premium aluminium windows and doors from TOSTEM.',
    hero: { title: 'We Plus Series', subtitle: 'Performance Oriented Design' },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'We Plus Series', path: '/series/we-plus-windows-doors-series' }],
    sections: [
      {
        type: 'text',
        title: 'The We Plus Series',
        content: 'The We Plus series is designed for applications where performance is the top priority. This series features enhanced thermal performance, superior sound insulation, and robust construction that meets the most demanding specifications. Ideal for high-rise buildings, luxury residences, and commercial projects that require the best.',
      },
      {
        type: 'features',
        title: 'Series Features',
        items: [
          { title: 'Enhanced Performance', description: 'Superior thermal and acoustic performance ratings.', icon: 'trending-up' },
          { title: 'High-Rise Ready', description: 'Engineered for wind loads in high-rise applications.', icon: 'building' },
          { title: 'Premium Hardware', description: 'High-quality hardware for reliable, long-lasting operation.', icon: 'settings' },
          { title: 'Design Options', description: 'Available in multiple configurations and finishes.', icon: 'palette' },
        ],
      },
    ],
  },
  '/series/we-70-windows-doors-series': {
    path: '/series/we-70-windows-doors-series',
    title: 'We 70 Series',
    metaTitle: 'We 70 Series - Design Meets Performance & Reliability | Tostem India',
    metaDescription: 'The We 70 series where design meets performance and reliability. Explore premium aluminium windows and doors from TOSTEM.',
    hero: { title: 'We 70 Series', subtitle: 'Design Meets Performance & Reliability' },
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'We 70 Series', path: '/series/we-70-windows-doors-series' }],
    sections: [
      {
        type: 'text',
        title: 'The We 70 Series',
        content: 'The We 70 series represents the perfect balance between design, performance, and reliability. This versatile series offers a comprehensive range of window and door configurations that meet the needs of diverse projects, from residential homes to commercial buildings. With its proven performance and timeless aesthetics, the We 70 series is a trusted choice for architects and builders.',
      },
      {
        type: 'features',
        title: 'Series Features',
        items: [
          { title: 'Balanced Performance', description: 'Optimal balance of thermal, acoustic, and weather performance.', icon: 'scale' },
          { title: 'Proven Reliability', description: 'Track record of reliable performance across thousands of installations.', icon: 'shield' },
          { title: 'Comprehensive Range', description: 'Wide selection of window and door configurations.', icon: 'layers' },
          { title: 'Cost Effective', description: 'Excellent value for money without compromising on quality.', icon: 'piggy-bank' },
        ],
      },
    ],
  },
};

// Merge all pages
export const ALL_PAGES: Record<string, PageData> = {
  ...PAGES,
  ...PRODUCT_PAGES,
  ...SERIES_PAGES,
};
