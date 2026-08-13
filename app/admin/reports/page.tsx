'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { BarChart3, TrendingUp, ShieldCheck, Coins } from 'lucide-react';

export default function AdminReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-orange-600" /> Platform Reports & Performance Analytics
        </h2>
        <p className="text-sm text-slate-500 mt-1">Verification velocity, sales trends, and broker conversion rates.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 bg-slate-900 text-white">
          <span className="text-xs text-amber-400 font-bold uppercase">Legal Audit Velocity</span>
          <p className="text-3xl font-bold mt-1">3.2 Days</p>
          <p className="text-xs text-slate-400 mt-2">Average advocate title verification speed</p>
        </Card>

        <Card className="p-6 bg-slate-900 text-white">
          <span className="text-xs text-amber-400 font-bold uppercase">Lead Conversion Rate</span>
          <p className="text-3xl font-bold mt-1">24.5%</p>
          <p className="text-xs text-slate-400 mt-2">Site visits converting into agreement</p>
        </Card>

        <Card className="p-6 bg-slate-900 text-white">
          <span className="text-xs text-amber-400 font-bold uppercase">Total Revenue</span>
          <p className="text-3xl font-bold mt-1">₹18.20 Lakhs</p>
          <p className="text-xs text-slate-400 mt-2">Company 2% commission revenue</p>
        </Card>
      </div>
    </div>
  );
}
