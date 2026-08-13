'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PublicNavbar } from '@/components/layout/public-navbar';
import { PublicFooter } from '@/components/layout/public-footer';
import { ShieldCheck, Building2, CheckCircle2, ArrowRight, User, Phone, Mail, MapPin, DollarSign, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MOCK_PROPERTIES, MOCK_NOTIFICATIONS } from '@/mock';

export default function SellPropertyPage() {
  const [formData, setFormData] = useState({
    ownerName: '',
    ownerPhone: '',
    ownerEmail: '',
    propertyType: 'Villa',
    locality: '',
    address: '',
    areaSqFt: '',
    bedrooms: '3',
    expectedPrice: '',
    description: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [generatedRequestId, setGeneratedRequestId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.ownerName.trim()) {
      setErrorMsg('Please enter your full name');
      return;
    }

    const cleanPhone = formData.ownerPhone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number');
      return;
    }

    if (formData.ownerEmail && formData.ownerEmail.trim() !== '') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.ownerEmail.trim())) {
        setErrorMsg('Please enter a valid email address (e.g. name@gmail.com)');
        return;
      }
    }

    if (!formData.locality.trim() || !formData.expectedPrice) {
      setErrorMsg('Please complete location and expected price fields');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const newPropId = `prop-${Math.floor(100 + Math.random() * 900)}`;
      const reqId = `REQ-${Math.floor(1000 + Math.random() * 9000)}`;

      const numericPrice = Number(formData.expectedPrice) * 10000000; // Expected in Crores

      MOCK_PROPERTIES.unshift({
        id: newPropId,
        title: `${formData.locality} ${formData.propertyType} by ${formData.ownerName}`,
        slug: `${formData.locality.toLowerCase().replace(/\s+/g, '-')}-${newPropId}`,
        description: formData.description || 'Newly submitted owner property awaiting field inspection audit.',
        type: formData.propertyType as any,
        price: numericPrice || 25000000,
        displayPrice: `₹${formData.expectedPrice || '2.50'} Cr`,
        status: 'SUBMITTED',
        verified: false,
        featured: false,
        areaSqFt: Number(formData.areaSqFt) || 2400,
        bedrooms: Number(formData.bedrooms) || 3,
        bathrooms: 3,
        readyToMove: true,
        location: {
          address: formData.address || `${formData.locality}, Hyderabad`,
          locality: formData.locality,
          city: 'Hyderabad',
          state: 'Telangana',
          pincode: '500001',
        },
        images: [
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
        ],
        amenities: ['Power Backup', 'Security Wall', 'Water Supply'],
        nearbyPlaces: [],
        ownerName: formData.ownerName,
        ownerPhone: `+91 ${cleanPhone}`,
        ownerEmail: formData.ownerEmail || undefined,
        submittedAt: new Date().toISOString().split('T')[0],
        viewsCount: 1,
        enquiriesCount: 0,
      });

      MOCK_NOTIFICATIONS.unshift({
        id: `notif-${Date.now()}`,
        targetRole: 'ADMIN',
        title: 'New Owner Property Submitted',
        message: `${formData.ownerName} submitted ${formData.propertyType} in ${formData.locality} for verification.`,
        type: 'ACTION',
        read: false,
        createdAt: new Date().toLocaleTimeString(),
        linkUrl: '/admin/property-requests',
      });

      setGeneratedRequestId(reqId);
      setIsLoading(false);
      setIsSuccess(true);
    }, 1200);
  };

  const handleReset = () => {
    setIsSuccess(false);
    setFormData({
      ownerName: '',
      ownerPhone: '',
      ownerEmail: '',
      propertyType: 'Villa',
      locality: '',
      address: '',
      areaSqFt: '',
      bedrooms: '3',
      expectedPrice: '',
      description: '',
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <PublicNavbar />

      {/* Header */}
      <section className="bg-[#0B192C] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-amber-400 text-xs font-semibold uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5" /> Owner & Broker Submissions
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
            Sell Your Property with Certified Trust
          </h1>
          <p className="text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            Get your property physically audited and legally verified by senior advocates. Reach serious buyers with guaranteed clear titles.
          </p>
        </div>
      </section>

      {/* Form Container */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 w-full flex-1">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
          {!isSuccess ? (
            <form noValidate onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="font-serif text-xl font-bold text-slate-900">Property Details & Owner Contact</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Fill out property specs for our team to schedule an on-ground physical inspection.
                </p>
              </div>

              {errorMsg && (
                <div className="p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                  {errorMsg}
                </div>
              )}

              {/* Owner Info */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Owner Full Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikramaditya Raju"
                      value={formData.ownerName}
                      onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                      className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Mobile Number <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      placeholder="9876543210"
                      value={formData.ownerPhone}
                      onChange={(e) => setFormData({ ...formData, ownerPhone: e.target.value })}
                      className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      placeholder="owner@example.com"
                      value={formData.ownerEmail}
                      onChange={(e) => setFormData({ ...formData, ownerEmail: e.target.value })}
                      className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                </div>
              </div>

              {/* Property Info */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Property Type <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={formData.propertyType}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 cursor-pointer"
                  >
                    <option value="Villa">Villa</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Plot / Land">Plot / Land</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Gated Community Villa">Gated Community Villa</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Locality / Area <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jubilee Hills, Kokapet"
                      value={formData.locality}
                      onChange={(e) => setFormData({ ...formData, locality: e.target.value })}
                      className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Expected Price (in Crores) <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <DollarSign className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="number"
                      step="0.05"
                      required
                      placeholder="e.g. 3.50 (Cr)"
                      value={formData.expectedPrice}
                      onChange={(e) => setFormData({ ...formData, expectedPrice: e.target.value })}
                      className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Total Built-Up Area (sq.ft)
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 3600"
                    value={formData.areaSqFt}
                    onChange={(e) => setFormData({ ...formData, areaSqFt: e.target.value })}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Full Property Address
                  </label>
                  <input
                    type="text"
                    placeholder="Plot No / Villa No, Street Name..."
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Property Highlights & Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Key architectural highlights, swimming pool, solar power, furnishing details..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="pt-4 border-t border-slate-100">
                <Button
                  type="submit"
                  isLoading={isLoading}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3.5 text-base shadow-md"
                >
                  Submit Property for Inspection Audit
                </Button>
              </div>
            </form>
          ) : (
            /* Success Screen */
            <div className="p-12 text-center space-y-6">
              <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <div>
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest block mb-1">
                  Submission Received #{generatedRequestId}
                </span>
                <h2 className="font-serif text-3xl font-bold text-slate-900">
                  Property Request Submitted!
                </h2>
                <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto leading-relaxed">
                  Our field inspection team will contact you within 24 hours at <strong className="text-slate-900">+91 {formData.ownerPhone}</strong> to schedule an on-ground audit and collect link document copies for panel advocate review.
                </p>
              </div>

              <div className="pt-4 flex justify-center gap-4">
                <Button onClick={handleReset} variant="outline">
                  Submit Another Property
                </Button>
                <Link href="/admin/property-requests">
                  <Button className="bg-[#0B192C] text-white">
                    View in Admin Portal →
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
