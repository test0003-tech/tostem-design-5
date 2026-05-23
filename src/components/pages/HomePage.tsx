'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, ChevronRight, Star, Shield, Lightbulb, Award,
  Play, MapPin, Quote
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useRouter } from '@/data/router';
import { IMAGES } from '@/data/images';

const heroSlides = [
  {
    title: 'Japanese Innovation\nin Window Design',
    subtitle: 'World\'s Leading Aluminium Windows & Doors Brand',
    cta: 'Explore Products',
    ctaLink: '/categories/aluminium-doors-design-prices',
    bgImage: IMAGES.heroBg,
  },
  {
    title: 'Pre-Engineered\nSystem Windows',
    subtitle: 'Manufactured with Precision, Delivered with Perfection',
    cta: 'Learn More',
    ctaLink: '/pre-engineered-system-windows',
    bgImage: IMAGES.preEngineered,
  },
  {
    title: 'TEXGUARD\nSurface Protection',
    subtitle: '40 Years of Scratch Resistance & Colour Protection',
    cta: 'Discover TEXGUARD',
    ctaLink: '/anodized-aluminum-windows-surface-colour-protection',
    bgImage: IMAGES.japaneseTech,
  },
];

const featureCards = [
  {
    icon: Shield,
    title: 'TEXGUARD Technology',
    description: 'Patented surface coating offering scratch resistance for up to 40 years.',
    link: '/anodized-aluminum-windows-surface-colour-protection',
  },
  {
    icon: Lightbulb,
    title: 'Japanese Innovation',
    description: 'Born from Japanese engineering excellence, combining cutting-edge technology with timeless design.',
    link: '/japanese-innovation',
  },
  {
    icon: Award,
    title: 'Award-Winning Design',
    description: 'Recognized with Red Dot, iF, Best100, and German Design Awards.',
    link: '/awards',
  },
  {
    icon: Shield,
    title: 'Pre-Engineered System',
    description: 'Manufactured in controlled factory environments ensuring consistent quality.',
    link: '/pre-engineered-system-windows',
  },
];

const productTabs = [
  {
    id: 'doors',
    label: 'Aluminium Doors',
    items: [
      { title: 'Sliding Doors', description: 'Smooth-gliding doors that maximize space', link: '/designs/aluminium-sliding-doors', image: IMAGES.slidingDoorDouble },
      { title: 'Casement Doors', description: 'Elegant doors with excellent weather performance', link: '/designs/aluminium-casement-doors', image: IMAGES.casementInSwingSingle },
      { title: 'French Doors', description: 'Classic French styling with modern performance', link: '/designs/aluminium-french-doors', image: IMAGES.frenchDoorThumb },
      { title: 'Bi-Fold Doors', description: 'Seamless indoor-outdoor connections', link: '/designs/aluminium-bi-folding-doors', image: IMAGES.galleryDoorA },
      { title: 'Corner Slider', description: 'Dramatic architectural statements', link: '/designs/aluminium-corner-slider-door', image: IMAGES.galleryDoorC },
    ],
    viewAll: '/categories/aluminium-doors-design-prices',
  },
  {
    id: 'windows',
    label: 'Aluminium Windows',
    items: [
      { title: 'Sliding Windows', description: 'Sleek profiles for modern spaces', link: '/designs/aluminium-sliding-windows', image: IMAGES.galleryWindowA },
      { title: 'Casement Windows', description: 'Classic design with superior weather performance', link: '/designs/aluminium-casement-windows', image: IMAGES.galleryWindowB },
      { title: 'Awning Windows', description: 'Ventilation even in rain', link: '/designs/aluminium-hung-awning-windows', image: IMAGES.windowImg1 },
      { title: 'Fixed Windows', description: 'Maximum light and unobstructed views', link: '/designs/aluminium-fixed-window', image: IMAGES.wideGlassPanel },
      { title: 'French Windows', description: 'Style meets functionality', link: '/designs/aluminium-french-windows', image: IMAGES.galleryWindowA },
    ],
    viewAll: '/categories/aluminium-windows-design-prices',
  },
  {
    id: 'steel',
    label: 'Steel Entrance',
    items: [
      { title: 'GIESTA Doors', description: 'Premium steel entrance doors', link: '/designs/giesta-doors', image: IMAGES.galleryDoorD },
      { title: 'GIESTA Ventilation', description: 'Doors with integrated ventilation', link: '/designs/giesta-ventilation-doors', image: IMAGES.galleryDoorB },
    ],
    viewAll: '/categories/steel-entrance-doors',
  },
  {
    id: 'facades',
    label: 'Facades',
    items: [
      { title: 'Curtain Wall', description: 'Stunning architectural facades', link: '/products/facade-curtain-wall', image: IMAGES.project1 },
      { title: 'Store Front', description: 'Modern storefront solutions', link: '/products/facade-store-front', image: IMAGES.project2 },
    ],
    viewAll: '/categories/aluminium-building-architectural-facades',
  },
  {
    id: 'interior',
    label: 'Interior',
    items: [
      { title: 'Hanging Doors', description: 'Elegant interior hanging doors', link: '/designs/hanging-door', image: IMAGES.interiorBanner },
      { title: 'Swing Doors', description: 'Smooth-swinging interior doors', link: '/designs/swing-door', image: IMAGES.galleryDoorA },
      { title: 'Fixed Divider', description: 'Stylish space dividers', link: '/designs/fixed-divider', image: IMAGES.galleryDoorB },
    ],
    viewAll: '/categories/aluminium-interior-door',
  },
  {
    id: 'airflow',
    label: 'Airflow',
    items: [
      { title: 'GIESTA Airflow', description: 'Advanced ventilation solutions', link: '/designs/giesta-ventilation-doors', image: IMAGES.galleryDoorD },
      { title: 'Ventilation Doors', description: 'Airflow without compromising security', link: '/designs/ventilation-doors', image: IMAGES.galleryDoorC },
      { title: 'Aluminium Louvers', description: 'Functional and aesthetic ventilation', link: '/products/aluminum-louver', image: IMAGES.galleryWindowB },
    ],
    viewAll: '/categories/airflow-system',
  },
];

const testimonials = [
  {
    name: 'Rajesh Sharma',
    location: 'Mumbai',
    text: 'The quality of TOSTEM windows is exceptional. The sound insulation is remarkable — we can barely hear the traffic outside. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Priya Patel',
    location: 'Delhi',
    text: 'We chose TOSTEM for our entire apartment renovation. The pre-engineered system meant perfect fit every time, and the installation was incredibly smooth.',
    rating: 5,
  },
  {
    name: 'Amit Mehta',
    location: 'Bangalore',
    text: 'The TEXGUARD coating has kept our windows looking brand new for over 3 years now. The surface still looks as good as the day they were installed.',
    rating: 5,
  },
];

const galleryImages = [
  { src: IMAGES.galleryImg1, title: 'Modern Living Space' },
  { src: IMAGES.galleryImg2, title: 'Elegant Interior' },
  { src: IMAGES.galleryImg3, title: 'Premium Installation' },
  { src: IMAGES.galleryImg4, title: 'Architectural Design' },
  { src: IMAGES.galleryDoorA, title: 'Door Collection' },
  { src: IMAGES.galleryDoorB, title: 'Contemporary Style' },
  { src: IMAGES.galleryWindowA, title: 'Window Design' },
  { src: IMAGES.galleryDoorC, title: 'Project Showcase' },
];

const knowledgeItems = [
  {
    title: 'What is a Pre-Engineered System Window?',
    description: 'Learn about the revolutionary approach to window manufacturing that ensures consistent quality.',
    link: '/what-is-pre-engineered-system-window',
    category: 'Guide',
  },
  {
    title: 'Planning a System Window for Your Home',
    description: 'A comprehensive guide to help you choose the right windows for your project.',
    link: '/planning-a-system-window',
    category: 'Guide',
  },
  {
    title: 'System Aluminum Windows Explained',
    description: 'Understanding the technology and benefits of system aluminum windows.',
    link: '/system-aluminum-windows',
    category: 'Knowledge',
  },
];

export default function HomePage() {
  const { navigate } = useRouter();
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeProductTab, setActiveProductTab] = useState('doors');

  // Auto-rotate hero slides
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] lg:min-h-screen flex items-center overflow-hidden bg-[#1a1a1a]">
        {/* Background Images */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <img
              src={heroSlides[activeSlide].bgImage}
              alt=""
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30 z-10" />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6 whitespace-pre-line">
                  {heroSlides[activeSlide].title}
                </h1>
                <p className="text-lg lg:text-xl text-gray-300 mb-8 max-w-xl">
                  {heroSlides[activeSlide].subtitle}
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button
                    onClick={() => navigate(heroSlides[activeSlide].ctaLink)}
                    className="bg-white text-[#1a1a1a] hover:bg-gray-200 px-8 h-12 font-semibold text-sm tracking-wider uppercase"
                  >
                    {heroSlides[activeSlide].cta}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                  <Button
                    variant="outline"
                    className="border-white/30 text-white hover:bg-white/10 px-8 h-12 text-sm tracking-wider uppercase"
                    onClick={() => navigate('/get-quotation')}
                  >
                    Get Quotation
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slide Indicators */}
            <div className="flex gap-3 mt-12">
              {heroSlides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveSlide(i)}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    i === activeSlide ? 'w-10 bg-white' : 'w-4 bg-white/30 hover:bg-white/50'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Stats bar */}
          <div className="absolute bottom-0 left-0 right-0 bg-black/30 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { value: '100+', label: 'Years of Legacy' },
                  { value: '50+', label: 'Countries' },
                  { value: '40', label: 'Years TEXGUARD' },
                  { value: '4', label: 'Design Awards' },
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <p className="text-2xl lg:text-3xl font-bold text-white">{stat.value}</p>
                    <p className="text-xs text-gray-400 uppercase tracking-wider mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes TOSTEM Leading Brand */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a1a1a] mb-4">
              What Makes TOSTEM a Leading Brand
            </h2>
            <p className="text-[#6b6b6b] max-w-2xl mx-auto">
              TOSTEM brings Japanese innovation and precision engineering to every window and door we create.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featureCards.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Card
                  className="h-full border-0 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group bg-white"
                  onClick={() => navigate(feature.link)}
                >
                  <CardContent className="p-6">
                    <div className="w-14 h-14 rounded-xl bg-[#f7f7f7] flex items-center justify-center mb-5 group-hover:bg-[#1a1a1a] transition-colors duration-300">
                      <feature.icon className="w-7 h-7 text-[#1a1a1a] group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="text-lg font-bold text-[#1a1a1a] mb-2">{feature.title}</h3>
                    <p className="text-sm text-[#6b6b6b] leading-relaxed mb-4">{feature.description}</p>
                    <span className="text-xs font-semibold text-[#1a1a1a] uppercase tracking-wider flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Learn more <ArrowRight className="w-3 h-3" />
                    </span>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories Tabs */}
      <section className="py-20 lg:py-28 bg-[#f7f7f7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a1a1a] mb-4">
              Our Product Range
            </h2>
            <p className="text-[#6b6b6b] max-w-2xl mx-auto">
              Explore our comprehensive range of premium aluminium windows, doors, and building solutions.
            </p>
          </motion.div>

          {/* Tab Buttons */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {productTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveProductTab(tab.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeProductTab === tab.id
                    ? 'bg-[#1a1a1a] text-white shadow-lg'
                    : 'bg-white text-[#6b6b6b] hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {productTabs.map((tab) =>
              tab.id === activeProductTab ? (
                <motion.div
                  key={tab.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {tab.items.map((item, i) => (
                    <Card
                      key={i}
                      className="border-0 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group bg-white overflow-hidden"
                      onClick={() => navigate(item.link)}
                    >
                      <div className="aspect-[16/9] bg-gray-100 relative overflow-hidden">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                        )}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
                      </div>
                      <CardContent className="p-5">
                        <h3 className="font-semibold text-[#1a1a1a] mb-1 group-hover:text-[#1a1a1a] flex items-center justify-between">
                          {item.title}
                          <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </h3>
                        <p className="text-sm text-[#6b6b6b]">{item.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                  {/* View All Card */}
                  <Card
                    className="border-2 border-dashed border-gray-200 hover:border-[#1a1a1a] transition-all duration-300 cursor-pointer group bg-transparent items-center justify-center"
                    onClick={() => navigate(tab.viewAll)}
                  >
                    <CardContent className="flex flex-col items-center justify-center h-full p-8 text-center">
                      <div className="w-12 h-12 rounded-full bg-[#1a1a1a] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <ArrowRight className="w-5 h-5 text-white" />
                      </div>
                      <p className="font-semibold text-[#1a1a1a] text-sm uppercase tracking-wider">View All {tab.label}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ) : null
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a1a1a] mb-4">
              What Our Customers Say
            </h2>
            <p className="text-[#6b6b6b] max-w-2xl mx-auto">
              Hear from homeowners and architects who have experienced the TOSTEM difference.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Card className="h-full border-0 shadow-sm hover:shadow-lg transition-shadow duration-300 bg-white">
                  <CardContent className="p-6">
                    <Quote className="w-8 h-8 text-[#1a1a1a]/10 mb-4" />
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, j) => (
                        <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-[#6b6b6b] text-sm leading-relaxed mb-6 italic">
                      &ldquo;{testimonial.text}&rdquo;
                    </p>
                    <div className="border-t pt-4">
                      <p className="font-semibold text-[#1a1a1a] text-sm">{testimonial.name}</p>
                      <p className="text-xs text-[#6b6b6b] flex items-center gap-1 mt-1">
                        <MapPin className="w-3 h-3" />
                        {testimonial.location}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button
              variant="outline"
              onClick={() => navigate('/testimonials')}
              className="border-[#1a1a1a] text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white px-8"
            >
              Read More Testimonials
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </section>

      {/* Gallery Preview with Real Images */}
      <section className="py-20 lg:py-28 bg-[#f7f7f7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a1a1a] mb-4">
              Project Gallery
            </h2>
            <p className="text-[#6b6b6b] max-w-2xl mx-auto">
              Explore TOSTEM installations across India, showcasing stunning architecture and superior performance.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="aspect-square rounded-xl overflow-hidden bg-gray-200 relative group cursor-pointer"
                onClick={() => navigate('/gallery')}
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-end">
                  <div className="p-3 w-full bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white text-sm font-medium">{img.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button
              variant="outline"
              onClick={() => navigate('/gallery')}
              className="border-[#1a1a1a] text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white px-8"
            >
              View Full Gallery
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </section>

      {/* LIXIL Group Brands */}
      <section className="py-16 lg:py-20 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="text-xs font-semibold text-[#6b6b6b] uppercase tracking-[0.2em] mb-8">
              Part of LIXIL Group — Global Leaders in Housing & Building Materials
            </p>
            <div className="flex items-center justify-center gap-8 md:gap-12 flex-wrap opacity-60">
              {[
                { src: IMAGES.logoTostem, alt: 'TOSTEM' },
                { src: IMAGES.logoLixil, alt: 'LIXIL' },
                { src: IMAGES.logoGrohe, alt: 'GROHE' },
                { src: IMAGES.logoInax, alt: 'INAX' },
                { src: IMAGES.logoAmerican, alt: 'American Standard' },
              ].map((brand, i) => (
                <div key={i} className="h-8 md:h-10 flex items-center">
                  <img
                    src={brand.src}
                    alt={brand.alt}
                    className="h-full w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Knowledge Centre */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a1a1a] mb-4">
              Knowledge Centre
            </h2>
            <p className="text-[#6b6b6b] max-w-2xl mx-auto">
              Expand your understanding of windows, doors, and building solutions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {knowledgeItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Card
                  className="h-full border-0 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group bg-white"
                  onClick={() => navigate(item.link)}
                >
                  <CardContent className="p-6">
                    <span className="text-xs font-semibold text-[#1a1a1a] uppercase tracking-wider bg-[#f7f7f7] px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                    <h3 className="text-lg font-bold text-[#1a1a1a] mt-4 mb-2 group-hover:text-[#1a1a1a]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#6b6b6b] leading-relaxed mb-4">{item.description}</p>
                    <span className="text-xs font-semibold text-[#1a1a1a] uppercase tracking-wider flex items-center gap-1">
                      Read more <ArrowRight className="w-3 h-3" />
                    </span>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-[#1a1a1a] relative overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 opacity-20">
          <img
            src={IMAGES.windowInBox}
            alt=""
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Space?
            </h2>
            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
              Experience the TOSTEM difference. Book a consultation or visit our showroom to see our products firsthand.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                onClick={() => navigate('/get-quotation')}
                className="bg-white text-[#1a1a1a] hover:bg-gray-200 px-8 h-12 font-semibold text-sm tracking-wider uppercase"
              >
                Get Quotation
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate('/contact')}
                className="border-white/30 text-white hover:bg-white/10 px-8 h-12 text-sm tracking-wider uppercase"
              >
                Contact Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
