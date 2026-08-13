'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { useAppState } from '@/context/state-context';
import { Coins, CheckCircle2 } from 'lucide-react';

export default function BrokerCommissionPage() {
  const { commissions } = useAppState();
  const brokerCommissions = commissions.filter((c) => c.brokerId === 'brk-101' || !c.brokerId);
  const totalEarned = brokerCommissions.reduce((acc, c) => acc + c.brokerCommissionAmount, 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Coins className="w-6 h-6 text-emerald-600" /> Commission & Earnings Tracker
        </h2>
        <p className="text-sm text-slate-500 mt-1">1% Broker agent sales commission payout history.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 bg-slate-900 text-white">
          <span className="text-xs text-amber-400 font-bold uppercase">Total Earned Commission</span>
          <p className="text-3xl font-bold mt-1">₹{(totalEarned / 100000).toFixed(2)} Lakhs</p>
          <p className="text-xs text-slate-400 mt-2">1.0% Commission share on closed sales</p>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="p-4">Property Deal</th>
                <th className="p-4">Final Sale Price</th>
                <th className="p-4">Broker Comm (1%)</th>
                <th className="p-4">Payment Status</th>
                <th className="p-4">Payout Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {brokerCommissions.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">{c.propertyTitle}</td>
                  <td className="p-4 font-bold text-slate-900">₹{(c.salePrice / 10000000).toFixed(2)} Cr</td>
                  <td className="p-4 text-emerald-700 font-bold">₹{(c.brokerCommissionAmount / 100000).toFixed(2)} L</td>
                  <td className="p-4 font-bold text-emerald-600">{c.paymentStatus}</td>
                  <td className="p-4 text-slate-600">{c.payoutDate || 'Processing'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
