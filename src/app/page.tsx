'use client';

import { useEffect } from 'react';
import { useRouter, NAV_STRUCTURE } from '@/data/router';
import { ALL_PAGES } from '@/data/pages';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HomePage from '@/components/pages/HomePage';
import GenericPage from '@/components/pages/GenericPage';

// Collect all valid paths
function getAllPaths(): Set<string> {
  const paths = new Set<string>();
  paths.add('/');

  // From ALL_PAGES data
  Object.keys(ALL_PAGES).forEach((p) => paths.add(p));

  // From NAV_STRUCTURE
  const navKeys = Object.keys(NAV_STRUCTURE) as Array<keyof typeof NAV_STRUCTURE>;
  navKeys.forEach((key) => {
    const section = NAV_STRUCTURE[key];
    section.children.forEach((child: Record<string, unknown>) => {
      const childData = child as { path: string; subChildren?: Array<{ path: string }>; series?: Array<{ path: string }> };
      paths.add(childData.path);
      childData.subChildren?.forEach((sub) => paths.add(sub.path));
      childData.series?.forEach((s) => paths.add(s.path));
    });
  });

  return paths;
}

const ALL_PATHS = getAllPaths();

export default function Home() {
  const { currentPath } = useRouter();

  // Ensure hash is set on initial load
  useEffect(() => {
    if (!window.location.hash) {
      window.location.hash = '#/';
    }
  }, []);

  const isValidPath = ALL_PATHS.has(currentPath);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1">
        {currentPath === '/' ? (
          <HomePage />
        ) : isValidPath || ALL_PAGES[currentPath] ? (
          <GenericPage path={currentPath} />
        ) : (
          <GenericPage path="__not_found__" />
        )}
      </div>
      <Footer />
    </div>
  );
}
