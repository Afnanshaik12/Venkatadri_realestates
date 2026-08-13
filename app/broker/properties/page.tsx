'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import { useAppState } from '@/context/state-context';
import { Building2, Eye, MapPin } from 'lucide-react';

export default function BrokerPropertiesPage() {
  const { properties } = useAppState();
  const [activeTab, setActiveTab] = useState<'all' | 'published' | 'submitted' | 'sold'>('all');

  const brokerId = 'brk-101';
  const brokerProperties = properties.filter((p) => p.assignedBrokerId === brokerId || p.status === 'PUBLISHED');

  const filteredProperties = brokerProperties.filter((p) => {
    if (activeTab === 'published') return p.status === 'PUBLISHED';
    if (activeTab === 'submitted') return p.status === 'SUBMITTED' || p.status === 'UNDER_VERIFICATION';
    if (activeTab === 'sold') return p.status === 'SOLD';
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-orange-600" />
            My Assigned Properties
          </h2>
          <p className="text-sm text-slate-500 mt-1">Properties assigned for buyer site visits and deal negotiation.</p>
        </div>

        <Link href="/broker/submit-property">
          <Button className="bg-orange-600 hover:bg-orange-700 text-white font-semibold text-xs">
            + Submit New Opportunity
          </Button>
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-3 py-1.5 rounded-lg transition-colors ${activeTab === 'all' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          All Listings ({brokerProperties.length})
        </button>
        <button
          onClick={() => setActiveTab('published')}
          className={`px-3 py-1.5 rounded-lg transition-colors ${activeTab === 'published' ? 'bg-[#0B192C] text-white' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          Published Marketplace
        </button>
        <button
          onClick={() => setActiveTab('submitted')}
          className={`px-3 py-1.5 rounded-lg transition-colors ${activeTab === 'submitted' ? 'bg-amber-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          Under Verification
        </button>
        <button
          onClick={() => setActiveTab('sold')}
          className={`px-3 py-1.5 rounded-lg transition-colors ${activeTab === 'sold' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          Sold Deals
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProperties.map((prop) => (
          <Card key={prop.id} className="overflow-hidden flex flex-col justify-between">
            <div className="relative h-48 bg-slate-100">
              <img src={prop.images[0]} alt={prop.title} className="w-full h-full object-cover" />
              <div className="absolute top-3 left-3">
                <StatusBadge status={prop.status} />
              </div>
              <div className="absolute bottom-3 right-3 bg-slate-950/80 text-white px-2.5 py-1 rounded text-xs font-bold">
                {prop.displayPrice}
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[10px] font-bold text-orange-600 uppercase tracking-wider">{prop.type}</span>
                <h3 className="font-serif font-bold text-slate-900 text-base mt-1 line-clamp-1">{prop.title}</h3>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" /> {prop.location.locality}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-600">Enquiries: <strong>{prop.enquiriesCount}</strong></span>
                <Link href={`/property/${prop.id}`} target="_blank">
                  <Button size="sm" variant="outline" className="text-xs">
                    View Marketplace ↗
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
