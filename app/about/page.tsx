import React from 'react';
import { PublicNavbar } from '@/components/layout/public-navbar';
import { PublicFooter } from '@/components/layout/public-footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <PublicNavbar />
      <div className="max-w-7xl mx-auto px-4 py-16 flex-1">
        <h1 className="font-serif text-3xl font-bold text-slate-900">About Venkatadri Properties</h1>
        <p className="text-slate-600 mt-2">Hyderabad’s trusted real-estate marketplace for verified title transactions.</p>
      </div>
      <PublicFooter />
    </div>
  );
}
