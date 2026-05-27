'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Shield, Lightbulb, Award, Heart, Star, Users, Globe, Leaf,
  Settings, TrendingUp, Cloud, Clock, Target, CheckCircle, Wind,
  Droplets, Sun, Lock, Layers, VolumeX, BarChart3, Thermometer,
  Sparkles, Grid3x3, Building2, Home, AppWindow, ArrowRight, ChevronRight,
  Play
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useRouter } from '@/data/router';
import type { Section } from '@/data/pages';

const iconLookup: Record<string, React.ComponentType<{ className?: string }>> = {
  'innovation': Lightbulb,
  'engineering': Settings,
  'shield': Shield,
  'award': Award,
  'heart': Heart,
  'star': Star,
  'users': Users,
  'globe': Globe,
  'leaf': Leaf,
  'settings': Settings,
  'trending-up': TrendingUp,
  'cloud': Cloud,
  'clock': Clock,
  'target': Target,
  'check-circle': CheckCircle,
  'wind': Wind,
  'droplets': Droplets,
  'sun': Sun,
  'lock': Lock,
  'layers': Layers,
  'volume-x': VolumeX,
  'bar-chart': BarChart3,
  'thermometer': Thermometer,
  'sparkles': Sparkles,
  'grid': Grid3x3,
  'building': Building2,
  'home': Home,
  'window': AppWindow,
};

function AnimatedSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function CounterAnimation({ target, suffix = '' }: { target: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const numericPart = parseInt(target.replace(/[^0-9]/g, ''));
    if (isNaN(numericPart)) return;
    const duration = 2000;
    const steps = 60;
    const increment = numericPart / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= numericPart) {
        setCount(numericPart);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {target.includes('₹') ? '₹' : ''}
      {count}
      {target.includes('+') ? '+' : ''}
      {target.includes('T') && target.includes('₹') ? 'T' : ''}
      {suffix}
    </span>
  );
}

export function TextSection({ section }: { section: Section }) {
  return (
    <AnimatedSection>
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {section.title && (
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a1a1a] mb-6">{section.title}</h2>
          )}
          {section.content && (
            <div className="prose prose-lg max-w-none text-[#6b6b6b] leading-relaxed whitespace-pre-line">
              {section.content}
            </div>
          )}
        </div>
      </section>
    </AnimatedSection>
  );
}

export function FeaturesSection({ section }: { section: Section }) {
  return (
    <AnimatedSection>
      <section className="py-16 lg:py-24 bg-[#f7f7f7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {section.title && (
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a1a1a] text-center mb-4">{section.title}</h2>
          )}
          {section.subtitle && (
            <p className="text-center text-[#6b6b6b] mb-12 max-w-2xl mx-auto">{section.subtitle}</p>
          )}
          <div className={`grid gap-6 ${
            section.items?.length === 4 ? 'md:grid-cols-2 lg:grid-cols-4' :
            section.items?.length === 6 ? 'md:grid-cols-2 lg:grid-cols-3' :
            'md:grid-cols-2 lg:grid-cols-3'
          }`}>
            {section.items?.map((item, i) => {
              const IconComponent = item.icon ? iconLookup[item.icon] : null;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  <Card className="h-full border-0 shadow-sm hover:shadow-lg transition-shadow duration-300 bg-white">
                    <CardContent className="p-6">
                      {IconComponent && (
                        <div className="w-12 h-12 rounded-lg bg-[#1a1a1a] flex items-center justify-center mb-4">
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                      )}
                      {item.title && (
                        <h3 className="text-lg font-semibold text-[#1a1a1a] mb-2">{item.title}</h3>
                      )}
                      {item.description && (
                        <p className="text-sm text-[#6b6b6b] leading-relaxed">{item.description}</p>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}

export function ImageTextSection({ section }: { section: Section }) {
  const isReversed = section.reverse;
  return (
    <AnimatedSection>
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`grid lg:grid-cols-2 gap-12 items-center ${isReversed ? 'lg:direction-rtl' : ''}`}>
            <div className={isReversed ? 'lg:order-2' : ''}>
              {section.image && (
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100">
                  <img
                    src={section.image}
                    alt={section.imageAlt || section.title || 'TOSTEM product'}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              )}
            </div>
            <div className={isReversed ? 'lg:order-1' : ''}>
              {section.title && (
                <h2 className="text-3xl lg:text-4xl font-bold text-[#1a1a1a] mb-6">{section.title}</h2>
              )}
              {section.description && (
                <div className="text-[#6b6b6b] leading-relaxed whitespace-pre-line">
                  {section.description}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}

export function CardsSection({ section }: { section: Section }) {
  const { navigate } = useRouter();
  return (
    <AnimatedSection>
      <section className="py-16 lg:py-24 bg-[#f7f7f7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {section.title && (
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a1a1a] text-center mb-4">{section.title}</h2>
          )}
          {section.subtitle && (
            <p className="text-center text-[#6b6b6b] mb-12 max-w-2xl mx-auto">{section.subtitle}</p>
          )}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {section.items?.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <Card
                  className="h-full border-0 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group bg-white overflow-hidden"
                  onClick={() => item.link && navigate(item.link)}
                >
                  {item.image && (
                    <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title || 'TOSTEM product'}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                    </div>
                  )}
                  <CardContent className="p-5">
                    {item.title && (
                      <h3 className="font-semibold text-[#1a1a1a] mb-2 group-hover:text-[#1a1a1a] flex items-center gap-2">
                        {item.title}
                        {item.link && <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />}
                      </h3>
                    )}
                    {item.description && (
                      <p className="text-sm text-[#6b6b6b] leading-relaxed">{item.description}</p>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}

export function GallerySection({ section }: { section: Section }) {
  return (
    <AnimatedSection>
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {section.title && (
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a1a1a] text-center mb-4">{section.title}</h2>
          )}
          {section.subtitle && (
            <p className="text-center text-[#6b6b6b] mb-12 max-w-2xl mx-auto">{section.subtitle}</p>
          )}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {section.items?.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="aspect-square rounded-lg overflow-hidden bg-gray-100 relative group cursor-pointer"
              >
                {item.image ? (
                  <>
                    <img
                      src={item.image}
                      alt={item.title || 'TOSTEM gallery'}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-end">
                      {item.title && (
                        <div className="p-3 w-full bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <p className="text-white text-sm font-medium">{item.title}</p>
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="absolute inset-0 flex items-center justify-center text-[#6b6b6b]">
                      <AppWindow className="w-8 h-8 opacity-20" />
                    </div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-end">
                      {item.title && (
                        <div className="p-3 w-full bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <p className="text-white text-sm font-medium">{item.title}</p>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}

export function StatsSection({ section }: { section: Section }) {
  return (
    <AnimatedSection>
      <section className="py-16 lg:py-24 bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {section.title && (
            <h2 className="text-3xl lg:text-4xl font-bold text-white text-center mb-12">{section.title}</h2>
          )}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {section.items?.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="text-center"
              >
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">
                  <CounterAnimation target={item.title || ''} />
                </div>
                <p className="text-gray-400 text-sm uppercase tracking-wider">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}

export function CTASection({ section }: { section: Section }) {
  const { navigate } = useRouter();
  return (
    <AnimatedSection>
      <section className="py-16 lg:py-24 bg-[#f7f7f7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {section.title && (
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a1a1a] mb-4">{section.title}</h2>
          )}
          {section.content && (
            <p className="text-[#6b6b6b] text-lg mb-8 max-w-2xl mx-auto">{section.content}</p>
          )}
          <div className="flex flex-wrap gap-4 justify-center">
            {section.items?.map((item, i) => (
              <Button
                key={i}
                onClick={() => item.link && navigate(item.link)}
                className="bg-white text-[#1a1a1a] hover:bg-gray-200 px-8 h-12 font-semibold tracking-wider uppercase text-sm border border-[#1a1a1a]"
              >
                {item.title}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ))}
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}

export function AccordionSection({ section }: { section: Section }) {
  return (
    <AnimatedSection>
      <section className="py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {section.title && (
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a1a1a] text-center mb-12">{section.title}</h2>
          )}
          <Accordion type="single" collapsible className="w-full">
            {section.items?.map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left text-[#1a1a1a] font-semibold hover:no-underline">
                  {item.title}
                </AccordionTrigger>
                <AccordionContent className="text-[#6b6b6b] leading-relaxed">
                  {item.description}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </AnimatedSection>
  );
}

export function TestimonialsSection({ section }: { section: Section }) {
  return (
    <AnimatedSection>
      <section className="py-16 lg:py-24 bg-[#f7f7f7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {section.title && (
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a1a1a] text-center mb-4">{section.title}</h2>
          )}
          {section.subtitle && (
            <p className="text-center text-[#6b6b6b] mb-12 max-w-2xl mx-auto">{section.subtitle}</p>
          )}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {section.items?.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Card className="h-full border-0 shadow-sm bg-white">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    {item.description && (
                      <p className="text-[#6b6b6b] text-sm leading-relaxed mb-4 italic">&ldquo;{item.description}&rdquo;</p>
                    )}
                    {item.title && (
                      <p className="font-semibold text-[#1a1a1a] text-sm">{item.title}</p>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}

export function VideoSection({ section }: { section: Section }) {
  return (
    <AnimatedSection>
      <section className="py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {section.title && (
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a1a1a] text-center mb-4">{section.title}</h2>
          )}
          {section.subtitle && (
            <p className="text-center text-[#6b6b6b] mb-12 max-w-2xl mx-auto">{section.subtitle}</p>
          )}
          <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-900 group cursor-pointer">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-all duration-300 group-hover:scale-110">
                <Play className="w-8 h-8 text-white ml-1" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}

export function TimelineSection({ section }: { section: Section }) {
  return (
    <AnimatedSection>
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {section.title && (
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a1a1a] text-center mb-12">{section.title}</h2>
          )}
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 md:-translate-x-0.5" />
            {section.items?.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className={`relative flex items-center mb-8 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'} pl-12 md:pl-0`}>
                  {item.title && (
                    <h3 className="font-bold text-[#1a1a1a] text-lg">{item.title}</h3>
                  )}
                  {item.description && (
                    <p className="text-[#6b6b6b] text-sm mt-1">{item.description}</p>
                  )}
                </div>
                <div className="absolute left-2 md:left-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full bg-[#1a1a1a] border-4 border-white shadow-md" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}

export default function SectionRenderer({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((section, i) => {
        // Alternate backgrounds for visual separation
        const sectionWithBg = { ...section };

        switch (section.type) {
          case 'text':
            return <TextSection key={i} section={sectionWithBg} />;
          case 'features':
            return <FeaturesSection key={i} section={sectionWithBg} />;
          case 'image-text':
            return <ImageTextSection key={i} section={sectionWithBg} />;
          case 'cards':
            return <CardsSection key={i} section={sectionWithBg} />;
          case 'gallery':
            return <GallerySection key={i} section={sectionWithBg} />;
          case 'stats':
            return <StatsSection key={i} section={sectionWithBg} />;
          case 'cta':
            return <CTASection key={i} section={sectionWithBg} />;
          case 'accordion':
            return <AccordionSection key={i} section={sectionWithBg} />;
          case 'testimonials':
            return <TestimonialsSection key={i} section={sectionWithBg} />;
          case 'video':
            return <VideoSection key={i} section={sectionWithBg} />;
          case 'timeline':
            return <TimelineSection key={i} section={sectionWithBg} />;
          default:
            return null;
        }
      })}
    </>
  );
}
