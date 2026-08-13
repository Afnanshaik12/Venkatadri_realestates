'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { StatusBadge } from '@/components/ui/status-badge';
import { MOCK_LEADS } from '@/mock';
import { Users, Phone, Calendar } from 'lucide-react';

export default function AdminLeadsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Users className="w-6 h-6 text-sky-600" /> Customer Buyer Leads
        </h2>
        <p className="text-sm text-slate-500 mt-1">All site visit bookings and callback enquiries.</p>
      </div>

      <Card className="overflow-hidden">
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="p-4">Lead ID & Customer</th>
                <th className="p-4">Property</th>
                <th className="p-4">Status</th>
                <th className="p-4">Visit Date/Time</th>
                <th className="p-4">Assigned Broker</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_LEADS.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">
                    {lead.customerName}
                    <span className="text-[10px] text-slate-400 block font-mono font-normal">{lead.customerPhone}</span>
                  </td>
                  <td className="p-4 text-slate-800 font-medium max-w-xs truncate">{lead.propertyTitle}</td>
                  <td className="p-4"><StatusBadge status={lead.status} /></td>
                  <td className="p-4 text-slate-600">{lead.preferredVisitDate || 'N/A'} {lead.preferredTime}</td>
                  <td className="p-4 text-slate-700 font-semibold">{lead.brokerName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
