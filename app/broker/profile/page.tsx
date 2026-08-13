'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { UserCheck, Award, Star } from 'lucide-react';
import { MOCK_BROKERS } from '@/mock';

export default function BrokerProfilePage() {
  const broker = MOCK_BROKERS[0]; // Rajesh Sharma

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="font-serif text-2xl font-bold text-slate-900">Broker Agent Profile</h2>
        <p className="text-sm text-slate-500 mt-1">Licensed Real Estate Agent Credentials & Agency Details.</p>
      </div>

      <Card className="p-6 space-y-4">
        <div className="flex items-center gap-4">
          <img src={broker.avatar} alt={broker.name} className="w-16 h-16 rounded-full object-cover border-2 border-orange-500" />
          <div>
            <h3 className="font-bold text-slate-900 text-lg">{broker.name}</h3>
            <p className="text-xs text-slate-600">{broker.agencyName}</p>
            <span className="text-xs font-mono font-bold text-orange-600 block mt-1">RERA License: {broker.licenseNumber}</span>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 grid grid-cols-3 gap-4 text-xs">
          <div className="p-3 bg-slate-50 rounded-lg">
            <span className="text-slate-500 block">Deals Closed</span>
            <span className="font-bold text-slate-900 text-base">{broker.dealsClosedCount} Deals</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-lg">
            <span className="text-slate-500 block">Earned Comm</span>
            <span className="font-bold text-slate-900 text-base">₹{(broker.totalCommissionEarned / 100000).toFixed(2)} L</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-lg">
            <span className="text-slate-500 block">Rating</span>
            <span className="font-bold text-slate-900 text-base flex items-center gap-1">
              <Star className="w-4 h-4 text-amber-500 fill-current" /> {broker.rating} / 5.0
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
}
