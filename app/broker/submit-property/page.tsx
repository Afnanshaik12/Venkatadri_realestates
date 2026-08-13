'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, CheckCircle2, ArrowLeft, Building2, MapPin, DollarSign } from 'lucide-react';
import { MOCK_PROPERTIES, MOCK_NOTIFICATIONS } from '@/mock';

export default function BrokerSubmitPropertyPage() {
  const [title, setTitle] = useState('');
  const [locality, setLocality] = useState('');
  const [propertyType, setPropertyType] = useState('Villa');
  const [priceCr, setPriceCr] = useState('');
  const [areaSqFt, setAreaSqFt] = useState('');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      const newPropId = `prop-${Math.floor(100 + Math.random() * 900)}`;

      MOCK_PROPERTIES.unshift({
        id: newPropId,
        title: title || `${locality} ${propertyType} Opportunity`,
        slug: `${locality.toLowerCase().replace(/\s+/g, '-')}-${newPropId}`,
        description: description || 'Broker submitted listing for Admin inspection and lawyer title audit.',
        type: propertyType as any,
        price: Number(priceCr) * 10000000 || 25000000,
        displayPrice: `₹${priceCr || '2.50'} Cr`,
        status: 'SUBMITTED',
        verified: false,
        featured: false,
        areaSqFt: Number(areaSqFt) || 3000,
        bedrooms: 3,
        readyToMove: true,
        location: {
          address: `${locality}, Hyderabad`,
          locality: locality || 'Hyderabad',
          city: 'Hyderabad',
          state: 'Telangana',
          pincode: '500001',
        },
        images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200'],
        amenities: ['Power Backup', 'Security Wall'],
        nearbyPlaces: [],
        ownerName: 'Broker Submitted Listing',
        ownerPhone: '+91 98765 43210',
        assignedBrokerId: 'brk-101',
        assignedBrokerName: 'Rajesh Sharma',
        submittedAt: new Date().toISOString().split('T')[0],
        viewsCount: 1,
        enquiriesCount: 0,
      });

      MOCK_NOTIFICATIONS.unshift({
        id: `notif-${Date.now()}`,
        targetRole: 'ADMIN',
        title: 'New Broker Property Opportunity Submitted',
        message: `Rajesh Sharma submitted ${title || propertyType} in ${locality} for inspection audit.`,
        type: 'ACTION',
        read: false,
        createdAt: new Date().toLocaleTimeString(),
        linkUrl: '/admin/property-requests',
      });

      setIsLoading(false);
      setIsSuccess(true);
    }, 1000);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <Link href="/broker/dashboard" className="text-xs text-slate-500 hover:text-orange-600 flex items-center gap-1 font-medium mb-1">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
        </Link>
        <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center gap-2">
          <PlusCircle className="w-6 h-6 text-orange-600" />
          Submit Property Opportunity
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Submit seller inventory directly for physical inspection and panel advocate legal title verification.
        </p>
      </div>

      <Card className="p-6">
        {!isSuccess ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Property Title <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Royal Sovereign 4 BHK Villa"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Property Type
                </label>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm"
                >
                  <option value="Villa">Villa</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Plot / Land">Plot / Land</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Locality / Area <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jubilee Hills"
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Asking Price (in Crores) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="number"
                  step="0.05"
                  required
                  placeholder="e.g. 4.50"
                  value={priceCr}
                  onChange={(e) => setPriceCr(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Area (sq.ft)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 3800"
                  value={areaSqFt}
                  onChange={(e) => setAreaSqFt(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Property Description & Specs
              </label>
              <textarea
                rows={3}
                placeholder="Key specs, seller availability, link document status..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm"
              />
            </div>

            <Button type="submit" isLoading={isLoading} className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3">
              Submit Property to Admin Triage
            </Button>
          </form>
        ) : (
          <div className="p-8 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h3 className="font-serif text-2xl font-bold text-slate-900">Property Submitted to Admin!</h3>
            <p className="text-xs text-slate-600">
              Your submission has been dispatched to Admin Triage for auditor assignment and advocate review.
            </p>
            <div className="pt-2">
              <Link href="/broker/properties">
                <Button className="bg-slate-900 text-white text-xs">View My Properties</Button>
              </Link>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
