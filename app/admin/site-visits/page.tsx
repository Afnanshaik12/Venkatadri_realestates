'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { StatusBadge } from '@/components/ui/status-badge';
import { MOCK_SITE_VISITS } from '@/mock';
import { CalendarCheck, MapPin } from 'lucide-react';

export default function AdminSiteVisitsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center gap-2">
          <CalendarCheck className="w-6 h-6 text-indigo-600" /> Scheduled Site Visits
        </h2>
        <p className="text-sm text-slate-500 mt-1">Calendar appointments for physical property walkthroughs.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_SITE_VISITS.map((visit) => (
          <Card key={visit.id} className="p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
              <span className="font-bold text-slate-900 text-sm">{visit.customerName}</span>
              <StatusBadge status={visit.status} />
            </div>
            <p className="text-xs text-slate-600 font-semibold">{visit.propertyTitle}</p>
            <div className="mt-3 p-3 bg-slate-50 rounded-lg text-xs space-y-1 text-slate-600">
              <p><strong>Scheduled:</strong> {visit.scheduledDate} at {visit.scheduledTime}</p>
              <p><strong>Meeting Point:</strong> {visit.meetingPoint}</p>
              <p><strong>Broker Agent:</strong> {visit.brokerName}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
