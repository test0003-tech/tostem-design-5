'use client';

import { motion } from 'framer-motion';
import { ChevronRight, Home, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from '@/data/router';
import { ALL_PAGES } from '@/data/pages';
import SectionRenderer from '@/components/sections/SectionRenderer';
import type { PageData } from '@/data/pages';

export default function GenericPage({ path }: { path: string }) {
  const { navigate } = useRouter();
  const page: PageData | undefined = ALL_PAGES[path];

  if (!page) {
    return <NotFoundPage />;
  }

  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-[#1a1a1a] overflow-hidden">
        {/* Hero background image */}
        {page.hero?.image && (
          <div className="absolute inset-0">
            <img
              src={page.hero.image}
              alt=""
              className="w-full h-full object-cover opacity-30"
              loading="eager"
            />
          </div>
        )}
        {!page.hero?.image && (
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.05) 35px, rgba(255,255,255,.05) 36px)',
          }} />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent z-[1]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8" aria-label="Breadcrumb">
              {page.breadcrumb.map((crumb, i) => (
                <span key={crumb.path} className="flex items-center gap-2">
                  {i > 0 && <ChevronRight className="w-3 h-3" />}
                  {i === page.breadcrumb.length - 1 ? (
                    <span className="text-white">{crumb.label}</span>
                  ) : (
                    <button
                      onClick={() => navigate(crumb.path)}
                      className="hover:text-white transition-colors flex items-center gap-1"
                    >
                      {crumb.path === '/' && <Home className="w-3 h-3" />}
                      {crumb.label}
                    </button>
                  )}
                </span>
              ))}
            </nav>

            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">
              {page.hero?.title || page.title}
            </h1>
            {page.hero?.subtitle && (
              <p className="text-xl lg:text-2xl text-gray-300 mb-4">
                {page.hero.subtitle}
              </p>
            )}
            {page.hero?.description && (
              <p className="text-[#6b6b6b] text-base lg:text-lg max-w-3xl leading-relaxed mb-8">
                {page.hero.description}
              </p>
            )}
            {page.hero?.cta && (
              <Button
                onClick={() => navigate(page.hero!.cta!.path)}
                className="bg-white text-[#1a1a1a] hover:bg-gray-200 px-8 h-12 font-semibold text-sm tracking-wider uppercase"
              >
                {page.hero.cta.label}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </motion.div>
        </div>
      </section>

      {/* Page Sections */}
      <SectionRenderer sections={page.sections} />
    </main>
  );
}

function NotFoundPage() {
  const { navigate } = useRouter();

  return (
    <main>
      <section className="min-h-[60vh] flex items-center justify-center bg-[#f7f7f7]">
        <div className="text-center px-4">
          <h1 className="text-6xl lg:text-8xl font-bold text-[#1a1a1a] mb-4">404</h1>
          <p className="text-xl text-[#6b6b6b] mb-8">
            The page you&apos;re looking for doesn&apos;t exist.
          </p>
          <Button
            onClick={() => navigate('/')}
            className="bg-[#1a1a1a] hover:bg-[#333] text-white px-8 h-12 font-semibold tracking-wider uppercase text-sm"
          >
            Go to Homepage
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </section>
    </main>
  );
}
