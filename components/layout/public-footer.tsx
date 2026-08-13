import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Compass, Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';

export const PublicFooter = () => {
  return (
    <footer className="bg-[#070E1C] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                <Compass className="w-6 h-6 text-white" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                VENKATADRI PROPERTIES
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              Hyderabad’s premier verified real estate portal. Every property on our platform undergoes rigorous physical inspection and 30-year legal title verification before listing.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-amber-400">
              <ShieldCheck className="w-4 h-4" />
              100% Certified Legal Title Verification Guarantee
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/properties" className="hover:text-amber-400 transition-colors">
                  Verified Properties
                </Link>
              </li>
              <li>
                <Link href="/sell-property" className="hover:text-amber-400 transition-colors">
                  Sell Your Property
                </Link>
              </li>
              <li>
                <Link href="/drone-tours" className="hover:text-amber-400 transition-colors">
                  Virtual 4K Drone Tours
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-amber-400 transition-colors">
                  Legal & Valuation Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-amber-400 transition-colors">
                  Our Verification Process
                </Link>
              </li>
            </ul>
          </div>

          {/* Portals Quick Access */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Portals</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/admin/dashboard" className="hover:text-amber-400 transition-colors flex items-center gap-1">
                  Admin Workspace <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li>
                <Link href="/broker/dashboard" className="hover:text-amber-400 transition-colors flex items-center gap-1">
                  Broker Portal <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li>
                <Link href="/lawyer/dashboard" className="hover:text-amber-400 transition-colors flex items-center gap-1">
                  Lawyer Portal <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Corporate Office</h4>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-1" />
                <span>Venkatadri Towers, Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-orange-400 shrink-0" />
                <span>+91 40 2345 6789</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-orange-400 shrink-0" />
                <span>contact@venkatadriproperties.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800/80 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Venkatadri Properties Pvt. Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-400">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400">Terms of Service</a>
            <a href="#" className="hover:text-slate-400">Legal Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
