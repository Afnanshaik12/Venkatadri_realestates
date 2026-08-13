'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { MOCK_BROKERS } from '@/mock';
import { UserCheck, Award, Star } from 'lucide-react';

export default function AdminBrokersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center gap-2">
          <UserCheck className="w-6 h-6 text-orange-600" /> Broker Agent Management
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Registered certified brokers, deal closure counts, and performance ratings.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {MOCK_BROKERS.map((broker) => (
          <Card key={broker.id} className="p-6">
            <div className="flex items-center gap-4">
              <img src={broker.avatar} alt={broker.name} className="w-14 h-14 rounded-full object-cover border-2 border-orange-500" />
              <div>
                <h3 className="font-bold text-slate-900 text-base">{broker.name}</h3>
                <span className="text-xs text-slate-500 block">{broker.agencyName}</span>
                <span className="text-[10px] font-mono text-slate-400 block">{broker.licenseNumber}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs text-slate-600">
              <div>
                <span className="text-slate-400 block">Deals Closed</span>
                <span className="font-bold text-slate-900 text-sm">{broker.dealsClosedCount}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Earned Commission</span>
                <span className="font-bold text-slate-900 text-sm">₹{(broker.totalCommissionEarned / 100000).toFixed(2)} L</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
