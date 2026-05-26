'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Phone, Download, Calendar, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { useRouter, NAV_STRUCTURE } from '@/data/router';
import { IMAGES } from '@/data/images';

const iconMap: Record<string, React.ReactNode> = {
  'Aluminium Doors': (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h2V5H5a2 2 0 00-2 2zm6-2v14h2V5H9zm4 0v14h2V5h-2zm4 0v14h2a2 2 0 002-2V7a2 2 0 00-2-2h-2z" /></svg>
  ),
  'Aluminium Windows': (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4h16v16H4V4zm0 8h16M12 4v16" /></svg>
  ),
  'Steel Entrance Doors': (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 3H5a2 2 0 00-2 2v14a2 2 0 002 2h3M8 3v18M8 3h8M8 21h8m0 0h3a2 2 0 002-2V5a2 2 0 00-2-2h-3m0 0v18" /></svg>
  ),
  'Airflow System': (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.59 4.59A2 2 0 1111 8H2m10.59 11.41A2 2 0 1014 16H2m15.73-8.27A2.5 2.5 0 1119.5 12H2" /></svg>
  ),
  'Façades': (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0H5m14 0h2M5 21H3m2 0v-4m14 4v-4M7 9h2m2 0h2m2 0h2M7 13h2m2 0h2m2 0h2" /></svg>
  ),
  'Interior': (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
  ),
};

export default function Header() {
  const { navigate } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [showAppointment, setShowAppointment] = useState(false);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (path: string) => {
    navigate(path);
    setMobileOpen(false);
    setActiveDropdown(null);
  };

  const handleDropdownEnter = (key: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setActiveDropdown(key);
  };

  const handleDropdownLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => setActiveDropdown(null), 200);
  };

  const navKeys = Object.keys(NAV_STRUCTURE) as Array<keyof typeof NAV_STRUCTURE>;

  return (
    <>
      {/* ============================================ */}
      {/* DIV 1: Brand Row - Logo + Contact + CTA     */}
      {/* ============================================ */}
      <div className={`bg-white border-b border-gray-100 transition-all duration-300 ${scrolled ? 'py-2' : 'py-3'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Left: Logo */}
            <button
              onClick={() => handleNavClick('/')}
              className="flex items-center gap-3 shrink-0"
            >
              <img
                src={IMAGES.logo}
                alt="TOSTEM India"
                className={`w-auto transition-all duration-300 ${scrolled ? 'h-9' : 'h-12'}`}
              />
            </button>

            {/* Center: Contact Info (desktop only) */}
            <div className="hidden lg:flex items-center gap-6">
              <a href="tel:18001036855" className="flex items-center gap-2 text-sm text-[#6b6b6b] hover:text-[#1a1a1a] transition-colors">
                <div className="w-8 h-8 rounded-full bg-[#f5f5f5] flex items-center justify-center">
                  <Phone className="w-4 h-4 text-[#1a1a1a]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-[#999] uppercase tracking-wider font-medium">Toll Free</span>
                  <span className="text-xs font-semibold text-[#1a1a1a]">18001036855</span>
                </div>
              </a>
              <a href="mailto:support.lwsindia@lixil.com" className="flex items-center gap-2 text-sm text-[#6b6b6b] hover:text-[#1a1a1a] transition-colors">
                <div className="w-8 h-8 rounded-full bg-[#f5f5f5] flex items-center justify-center">
                  <Mail className="w-4 h-4 text-[#1a1a1a]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-[#999] uppercase tracking-wider font-medium">Email</span>
                  <span className="text-xs font-semibold text-[#1a1a1a]">support.lwsindia@lixil.com</span>
                </div>
              </a>
            </div>

            {/* Right: Book Appointment + Mobile Menu */}
            <div className="flex items-center gap-3">
              <Button
                onClick={() => setShowAppointment(true)}
                className="hidden sm:flex bg-[#1a1a1a] hover:bg-[#333] text-white text-xs font-semibold tracking-wider uppercase px-5 h-10 rounded-md"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Book Appointment
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden text-[#1a1a1a]"
              >
                <Menu className="w-6 h-6" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================ */}
      {/* DIV 2: Navigation Bar - Full width nav       */}
      {/* ============================================ */}
      <nav className={`sticky top-0 z-40 bg-white transition-all duration-300 ${scrolled ? 'shadow-lg' : 'shadow-sm'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hidden lg:flex items-center justify-center gap-0.5 h-12">
            {navKeys.map((key) => {
              const section = NAV_STRUCTURE[key];
              const isActive = activeDropdown === key;
              return (
                <div
                  key={key}
                  className="relative"
                  onMouseEnter={() => handleDropdownEnter(key)}
                  onMouseLeave={handleDropdownLeave}
                >
                  <button
                    className={`px-3 xl:px-4 py-2 text-[11px] xl:text-xs font-semibold tracking-wide xl:tracking-wider uppercase transition-colors flex items-center gap-1 whitespace-nowrap ${
                      isActive
                        ? 'text-[#1a1a1a]'
                        : 'text-[#6b6b6b] hover:text-[#1a1a1a]'
                    }`}
                  >
                    {section.label}
                    <ChevronDown
                      className={`w-3 h-3 transition-transform duration-200 ${
                        isActive ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-2"
                      >
                        <div className="bg-white rounded-lg shadow-2xl border border-gray-100 py-4 min-w-[280px] max-w-[800px]">
                          {key === 'product' ? (
                            <div className="grid grid-cols-3 gap-1 p-2">
                              {section.children.map((child: Record<string, unknown>) => {
                                const childData = child as { path: string; label: string; subChildren?: Array<{ path: string; label: string }>; series?: Array<{ path: string; label: string }> };
                                return (
                                  <div key={childData.path} className="p-3">
                                    <button
                                      onClick={() => handleNavClick(childData.path)}
                                      className="flex items-center gap-2 font-semibold text-sm text-[#1a1a1a] hover:text-[#1a1a1a] mb-2 transition-colors"
                                    >
                                      {iconMap[childData.label] || null}
                                      {childData.label}
                                    </button>
                                    {childData.subChildren && (
                                      <div className="space-y-1 ml-7">
                                        {childData.subChildren.map((sub) => (
                                          <button
                                            key={sub.path}
                                            onClick={() => handleNavClick(sub.path)}
                                            className="block text-xs text-[#6b6b6b] hover:text-[#1a1a1a] transition-colors py-0.5"
                                          >
                                            {sub.label}
                                          </button>
                                        ))}
                                      </div>
                                    )}
                                    {childData.series && childData.series.length > 0 && (
                                      <div className="mt-2 ml-7 pt-2 border-t border-gray-100">
                                        <p className="text-[10px] font-semibold text-[#6b6b6b] uppercase tracking-wider mb-1">Series</p>
                                        {childData.series.map((s) => (
                                          <button
                                            key={s.path}
                                            onClick={() => handleNavClick(s.path)}
                                            className="block text-xs text-[#6b6b6b] hover:text-[#1a1a1a] transition-colors py-0.5"
                                          >
                                            {s.label}
                                          </button>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          ) : (
                            <div className="p-2 space-y-0.5">
                              {section.children.map((child: { path: string; label: string }) => (
                                <button
                                  key={child.path}
                                  onClick={() => handleNavClick(child.path)}
                                  className="block w-full text-left px-4 py-2.5 text-sm text-[#6b6b6b] hover:text-[#1a1a1a] hover:bg-gray-50 rounded-md transition-colors"
                                >
                                  {child.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Mobile Sheet */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-[320px] sm:w-[380px] p-0">
          <SheetHeader className="p-4 border-b bg-[#1a1a1a]">
            <SheetTitle className="text-white">
              <img
                src={IMAGES.logoWhite}
                alt="TOSTEM India"
                className="h-8 w-auto"
              />
            </SheetTitle>
          </SheetHeader>
          <div className="overflow-y-auto max-h-[calc(100vh-180px)]">
            {navKeys.map((key) => {
              const section = NAV_STRUCTURE[key];
              return (
                <MobileNavSection
                  key={key}
                  label={section.label}
                  items={section.children}
                  onNavigate={handleNavClick}
                />
              );
            })}
          </div>
          <div className="p-4 border-t">
            <Button
              onClick={() => {
                setShowAppointment(true);
                setMobileOpen(false);
              }}
              className="w-full bg-[#1a1a1a] hover:bg-[#333] text-white"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Book Appointment
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      {/* Download Brochure Side Button */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-30 hidden xl:block">
        <button
          className="bg-[#1a1a1a] text-white text-xs font-semibold tracking-wider uppercase px-3 py-4 rounded-l-lg shadow-lg hover:bg-[#333] transition-colors"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        >
          <Download className="w-4 h-4 mb-2" />
          Download Brochure
        </button>
      </div>

      {/* Book Appointment Modal */}
      <AnimatePresence>
        {showAppointment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={() => setShowAppointment(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-[#1a1a1a]">Book an Appointment</h2>
                    <p className="text-sm text-[#6b6b6b] mt-1">Schedule a visit to our showroom</p>
                  </div>
                  <button
                    onClick={() => setShowAppointment(false)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setShowAppointment(false); }}>
                  <div>
                    <label className="block text-sm font-medium text-[#1a1a1a] mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1a1a1a] focus:border-transparent outline-none transition-all"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1a1a1a] mb-1.5">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1a1a1a] focus:border-transparent outline-none transition-all"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1a1a1a] mb-1.5">Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1a1a1a] focus:border-transparent outline-none transition-all"
                      placeholder="Enter your email"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1a1a1a] mb-1.5">City *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1a1a1a] focus:border-transparent outline-none transition-all"
                      placeholder="Enter your city"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1a1a1a] mb-1.5">Product Interest</label>
                    <select className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1a1a1a] focus:border-transparent outline-none transition-all bg-white">
                      <option value="">Select a product category</option>
                      <option value="doors">Aluminium Doors</option>
                      <option value="windows">Aluminium Windows</option>
                      <option value="steel">Steel Entrance Doors</option>
                      <option value="facades">Facades</option>
                      <option value="interior">Interior Systems</option>
                      <option value="airflow">Airflow System</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1a1a1a] mb-1.5">Message</label>
                    <textarea
                      rows={3}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1a1a1a] focus:border-transparent outline-none transition-all resize-none"
                      placeholder="Tell us about your requirements"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-[#1a1a1a] hover:bg-[#333] text-white h-12 text-sm font-semibold tracking-wider uppercase"
                  >
                    Submit Appointment Request
                  </Button>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MobileNavSection({
  label,
  items,
  onNavigate,
}: {
  label: string;
  items: readonly Record<string, unknown>[];
  onNavigate: (path: string) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-100">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-[#1a1a1a] tracking-wider uppercase"
      >
        {label}
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            {items.map((item) => {
              const childData = item as { path: string; label: string; subChildren?: Array<{ path: string; label: string }> };
              return (
                <div key={childData.path}>
                  <button
                    onClick={() => onNavigate(childData.path)}
                    className="block w-full text-left px-8 py-2.5 text-sm text-[#6b6b6b] hover:text-[#1a1a1a] hover:bg-gray-50 transition-colors"
                  >
                    {childData.label}
                  </button>
                  {childData.subChildren?.map((sub) => (
                    <button
                      key={sub.path}
                      onClick={() => onNavigate(sub.path)}
                      className="block w-full text-left px-12 py-2 text-xs text-[#6b6b6b] hover:text-[#1a1a1a] hover:bg-gray-50 transition-colors"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
