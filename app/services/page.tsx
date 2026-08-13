import React from 'react';
import { PublicNavbar } from '@/components/layout/public-navbar';
import { PublicFooter } from '@/components/layout/public-footer';

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <PublicNavbar />
      <div className="max-w-7xl mx-auto px-4 py-16 flex-1">
        <h1 className="font-serif text-3xl font-bold text-slate-900">Real Estate Services</h1>
        <p className="text-slate-600 mt-2">Comprehensive legal auditing, physical inspections, and advisory.</p>
      </div>
      <PublicFooter />
    </div>
  );
}
