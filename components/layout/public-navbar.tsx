'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShieldCheck, Menu, X, PhoneCall, Building2, UserCheck, Scale, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const PublicNavbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Properties', href: '/properties' },
    { name: 'Services', href: '/services' },
    { name: 'Drone Tours', href: '/drone-tours' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0B192C] text-white border-b border-slate-800/80 shadow-lg">
      {/* Top Banner with Hotline & Portal Quick Switches */}
      <div className="bg-[#070E1C] border-b border-slate-800/50 py-1.5 px-4 text-xs text-slate-300">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-amber-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              100% Legally Verified & Physical Inspected Properties
            </span>
            <span className="hidden md:inline-block text-slate-600">|</span>
            <span className="hidden md:inline-flex items-center gap-1">
              <PhoneCall className="w-3 h-3 text-orange-400" />
              +91 40 2345 6789
            </span>
          </div>

          <div className="flex items-center gap-3 text-slate-400 text-xs">
            <span className="text-slate-500 font-medium">Demo Switcher:</span>
            <Link
              href="/admin/dashboard"
              className="hover:text-amber-400 transition-colors flex items-center gap-1"
            >
              <Building2 className="w-3 h-3" /> Admin Portal
            </Link>
            <span>•</span>
            <Link
              href="/broker/dashboard"
              className="hover:text-orange-400 transition-colors flex items-center gap-1"
            >
              <UserCheck className="w-3 h-3" /> Broker Portal
            </Link>
            <span>•</span>
            <Link
              href="/lawyer/dashboard"
              className="hover:text-emerald-400 transition-colors flex items-center gap-1"
            >
              <Scale className="w-3 h-3" /> Lawyer Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 via-orange-600 to-amber-700 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Compass className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white block">
                VENKATADRI
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-amber-400 font-semibold block -mt-1">
                Real Estate • Verified
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-orange-400 ${
                    isActive ? 'text-orange-400 font-semibold' : 'text-slate-200'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <Link href="/properties">
              <Button variant="outline" className="border-slate-700 text-slate-200 hover:bg-slate-800">
                Explore Properties
              </Button>
            </Link>
            <Link href="/sell-property">
              <Button variant="primary" className="bg-orange-600 hover:bg-orange-700">
                Sell Property
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-300 hover:text-white rounded-lg focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#070E1C] border-t border-slate-800 px-4 pt-4 pb-6 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-200 hover:bg-slate-800 hover:text-white"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-slate-800 flex flex-col gap-2.5">
            <Link href="/sell-property" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="primary" className="w-full bg-orange-600 hover:bg-orange-700">
                Sell Property
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
