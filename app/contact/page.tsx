import React from 'react';
import { PublicNavbar } from '@/components/layout/public-navbar';
import { PublicFooter } from '@/components/layout/public-footer';

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <PublicNavbar />
      <div className="max-w-7xl mx-auto px-4 py-16 flex-1">
        <h1 className="font-serif text-3xl font-bold text-slate-900">Contact Us</h1>
        <p className="text-slate-600 mt-2">Get in touch with our corporate office or advisory team.</p>
      </div>
      <PublicFooter />
    </div>
  );
}
