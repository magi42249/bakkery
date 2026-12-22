import { useState } from 'react';
import { Cake, Mail, Menu, Phone, ShoppingBag, X } from 'lucide-react';
import { SHOP_CONTACT } from '../data/bakeryData';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Master Chefs', href: '#chefs' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full">
      {/* Desktop Top Contact Bar matching CakeZone layout */}
      <div className="hidden lg:block bg-[#FAF3EB] border-b border-[#EADCCB]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-3 items-center h-[88px]">
          <a
            href={`mailto:${SHOP_CONTACT.email}`}
            className="flex items-center gap-3.5 text-[#2B2825] hover:text-[#E88F2A] transition-colors justify-self-start"
          >
            <Mail className="h-8 w-8 text-[#E88F2A] shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <div className="leading-tight">
              <div className="font-display text-sm font-semibold uppercase tracking-wider text-[#2B2825]">
                Email Us
              </div>
              <div className="text-sm text-[#5C544C]">{SHOP_CONTACT.email}</div>
            </div>
          </a>

          <a
            href="#home"
            className="bakery-frame-subtle justify-self-center h-[88px] px-12 bg-[#E88F2A] hover:bg-[#D17A1A] transition-colors flex items-center justify-center gap-2.5 text-white"
            aria-label="CakeZone Home"
          >
            <Cake className="h-7 w-7 text-[#2B2825]" strokeWidth={2.2} aria-hidden="true" />
            <span className="font-display text-3xl font-bold uppercase tracking-wider whitespace-nowrap">
              CakeZone
            </span>
          </a>

          <a
            href={`tel:${SHOP_CONTACT.phone.replace(/\s+/g, '')}`}
            className="flex items-center gap-3.5 text-[#2B2825] hover:text-[#E88F2A] transition-colors justify-self-end"
          >
            <Phone className="h-8 w-8 text-[#E88F2A] shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <div className="leading-tight">
              <div className="font-display text-sm font-semibold uppercase tracking-wider text-[#2B2825]">
                Call Us
              </div>
              <div className="text-sm text-[#5C544C] tabular-nums">{SHOP_CONTACT.phone}</div>
            </div>
          </a>
        </div>
      </div>

      {/* Main Navigation Bar (Sticky on scroll, compact on mobile) */}
      <nav
        aria-label="Primary"
        className="sticky top-0 z-40 bg-[#2B2825] text-white border-b border-white/10 shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Mobile Brand Wordmark */}
          <a
            href="#home"
            className="lg:hidden font-display text-2xl font-bold uppercase tracking-wider text-[#E88F2A] whitespace-nowrap shrink-0"
          >
            CakeZone
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8 mx-auto">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-display text-[15px] font-medium uppercase tracking-wider text-white/90 hover:text-[#E88F2A] transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E88F2A]"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-2 bg-[#E88F2A] hover:bg-[#D17A1A] text-white font-display text-sm font-semibold uppercase tracking-wider px-4 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label={`Open order bag with ${cartCount} items`}
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">Bag ({cartCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 text-white hover:text-[#E88F2A] transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#1F1D1B] border-t border-white/10 px-4 py-4">
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-display text-base uppercase tracking-wider text-white/90 hover:text-[#E88F2A] hover:bg-white/5 px-3 py-3 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-white/10 space-y-2 text-xs text-white/70 px-3">
              <div>{SHOP_CONTACT.email}</div>
              <div className="tabular-nums">{SHOP_CONTACT.phone}</div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
