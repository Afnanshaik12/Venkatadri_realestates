'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { MOCK_COMMISSIONS } from '@/mock';
import { Coins, CheckCircle2 } from 'lucide-react';

export default function AdminCommissionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Coins className="w-6 h-6 text-orange-600" /> Commission Management
        </h2>
        <p className="text-sm text-slate-500 mt-1">Company vs Broker agent commission payouts.</p>
      </div>

      <Card className="overflow-hidden">
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="p-4">Property & Sale</th>
                <th className="p-4">Broker Agent</th>
                <th className="p-4">Sale Price</th>
                <th className="p-4">Company Comm (2%)</th>
                <th className="p-4">Broker Comm (1%)</th>
                <th className="p-4">Payout Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_COMMISSIONS.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">{c.propertyTitle}</td>
                  <td className="p-4 text-slate-700">{c.brokerName}</td>
                  <td className="p-4 font-bold text-slate-900">₹{(c.salePrice / 10000000).toFixed(2)} Cr</td>
                  <td className="p-4 text-emerald-700 font-semibold">₹{(c.companyCommissionAmount / 100000).toFixed(2)} L</td>
                  <td className="p-4 text-orange-700 font-semibold">₹{(c.brokerCommissionAmount / 100000).toFixed(2)} L</td>
                  <td className="p-4 font-bold text-emerald-600">{c.paymentStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
