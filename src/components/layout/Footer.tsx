'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useRouter, FOOTER_LINKS } from '@/data/router';
import { IMAGES } from '@/data/images';

export default function Footer() {
  const { navigate } = useRouter();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-[#1a1a1a] text-white mt-auto">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <img
                src={IMAGES.logoWhite}
                alt="TOSTEM India"
                className="h-8 w-auto mb-2"
              />
              <p className="text-[10px] tracking-[0.15em] text-gray-400 uppercase">
                Japanese Innovation in Window Design
              </p>
            </div>
            <div className="space-y-4 text-sm text-gray-300">
              <div>
                <p className="font-semibold text-white mb-1">LIXIL WINDOW SYSTEMS PRIVATE LIMITED</p>
                <div className="flex items-start gap-2 text-gray-400">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  <p>Plot No.75, Sector 8, IMT Manesar, Gurgaon, Haryana 122051</p>
                </div>
              </div>
              <div>
                <p className="font-semibold text-white mb-1">BOSTEM Studio</p>
                <div className="flex items-start gap-2 text-gray-400">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  <p>4th Floor, Kamala Mills, Lower Parel, Mumbai 400013</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Phone className="w-4 h-4 shrink-0" />
                <a href="tel:18001036855" className="hover:text-white transition-colors">
                  Toll Free: 18001036855
                </a>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Mail className="w-4 h-4 shrink-0" />
                <a href="mailto:support.lwsindia@lixil.com" className="hover:text-white transition-colors">
                  support.lwsindia@lixil.com
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.quickLinks.map((link) => (
                <li key={link.path}>
                  <button
                    onClick={() => navigate(link.path)}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-6">Our Products</h4>
            <ul className="space-y-3">
              {[
                { path: '/categories/aluminium-doors-design-prices', label: 'Aluminium Doors' },
                { path: '/categories/aluminium-windows-design-prices', label: 'Aluminium Windows' },
                { path: '/categories/steel-entrance-doors', label: 'Steel Entrance Doors' },
                { path: '/categories/aluminium-building-architectural-facades', label: 'Facades' },
                { path: '/categories/aluminium-interior-door', label: 'Interior Systems' },
                { path: '/categories/airflow-system', label: 'Airflow System' },
              ].map((link) => (
                <li key={link.path}>
                  <button
                    onClick={() => navigate(link.path)}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-6">Newsletter</h4>
            <p className="text-sm text-gray-400 mb-4">
              Subscribe to our newsletter for the latest updates, products, and design inspiration.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-500 focus:border-white/40"
              />
              <Button
                type="submit"
                className="w-full bg-white text-[#1a1a1a] hover:bg-gray-200 font-semibold"
              >
                {subscribed ? 'Subscribed!' : 'Subscribe'}
              </Button>
            </form>

            {/* Social Links */}
            <div className="mt-8">
              <h4 className="text-sm font-semibold tracking-wider uppercase mb-4">Follow Us</h4>
              <div className="flex items-center gap-3">
                {[
                  { icon: Facebook, label: 'Facebook', href: '#' },
                  { icon: Instagram, label: 'Instagram', href: '#' },
                  { icon: Youtube, label: 'YouTube', href: '#' },
                  { icon: Linkedin, label: 'LinkedIn', href: '#' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:bg-white/20 hover:text-white transition-all"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-500">
              &copy; 2022-2025 TOSTEM India. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              {FOOTER_LINKS.legal.map((link) => (
                <button
                  key={link.path}
                  onClick={() => navigate(link.path)}
                  className="text-xs text-gray-500 hover:text-white transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
