import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Cake,
  Check,
  Clock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { SHOP_CONTACT } from '../data/bakeryData';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Menu & Pricing', href: '#menu' },
  { label: 'Master Chefs', href: '#chefs' },
  { label: 'Testimonials', href: '#testimonials' },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    setStatus('success');
    setErrorMessage('');
    setEmail('');
  };

  return (
    <footer id="contact" className="bg-charcoal-grain text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Tall Iconic Amber Brand Box */}
          <div className="lg:col-span-4 bakery-frame bg-[#E88F2A] text-white px-8 py-12 flex flex-col justify-between">
            <div>
              <a
                href="#home"
                className="inline-flex items-center justify-center w-full gap-2.5 text-white mb-6"
              >
                <Cake className="h-8 w-8 text-[#2B2825]" strokeWidth={2.2} aria-hidden="true" />
                <span className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-wider">
                  CakeZone
                </span>
              </a>
              <p className="text-sm text-white/95 leading-relaxed text-center">
                Handcrafted artisan bakery serving fresh birthday cakes, tiered wedding sculptures,
                eggless delights, and celebration boxes across Chennai since 2008.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-white/30 text-center text-xs text-white/90 flex items-center justify-center gap-2">
              <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{SHOP_CONTACT.hours}</span>
            </div>
          </div>

          {/* Get In Touch */}
          <div className="lg:col-span-3 py-8 lg:py-14 lg:pl-4">
            <h3 className="font-display text-xl font-bold uppercase tracking-wider text-[#E88F2A] mb-5">
              Get In Touch
            </h3>
            <ul className="space-y-4 text-sm text-white/85">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#E88F2A] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{SHOP_CONTACT.address}</span>
              </li>
              <li>
                <a
                  href={`mailto:${SHOP_CONTACT.email}`}
                  className="flex items-center gap-3 hover:text-[#E88F2A] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#E88F2A] shrink-0" aria-hidden="true" />
                  <span>{SHOP_CONTACT.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SHOP_CONTACT.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 hover:text-[#E88F2A] transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#E88F2A] shrink-0" aria-hidden="true" />
                  <span>{SHOP_CONTACT.phone}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 py-8 lg:py-14">
            <h3 className="font-display text-xl font-bold uppercase tracking-wider text-[#E88F2A] mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-2 text-white/85 hover:text-[#E88F2A] transition-colors"
                  >
                    <ArrowRight className="h-3.5 w-3.5 text-[#E88F2A]" aria-hidden="true" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 py-8 lg:py-14">
            <h3 className="font-display text-xl font-bold uppercase tracking-wider text-[#E88F2A] mb-5">
              Newsletter
            </h3>
            <p className="text-sm text-white/80 leading-relaxed mb-5">
              Get seasonal cake launches and festival discount alerts directly in your inbox.
            </p>
            <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
              <div className="flex">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Your Email"
                  className="flex-1 min-w-0 bg-white text-[#2B2825] placeholder:text-[#8C7B6B] px-3.5 py-3 text-sm focus:outline-2 focus:outline-[#E88F2A]"
                />
                <button
                  type="submit"
                  className="bg-[#E88F2A] hover:bg-[#D17A1A] text-white font-display font-semibold uppercase tracking-wider text-sm px-5 py-3 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Sign Up
                </button>
              </div>
              {status === 'error' && (
                <p className="text-xs text-[#F5B971]" role="alert">
                  {errorMessage}
                </p>
              )}
              {status === 'success' && (
                <p className="text-xs text-[#E88F2A] flex items-center gap-1.5" role="status">
                  <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Subscribed! Watch for our next seasonal menu.</span>
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="bg-[#11100F] border-t border-white/10 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/60">
          <p>© {new Date().getFullYear()} CakeZone Artisan Bakery. All rights reserved.</p>
          <p>Freshly baked daily in Chennai</p>
        </div>
      </div>
    </footer>
  );
}
