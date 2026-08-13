'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import { MOCK_SITE_VISITS } from '@/mock';
import { Calendar, CheckCircle2, Clock, MapPin, XCircle } from 'lucide-react';

export default function BrokerSiteVisitsPage() {
  const [visits, setVisits] = useState(MOCK_SITE_VISITS);
  const [toastMsg, setToastMsg] = useState('');

  const handleUpdateVisit = (visitId: string, newStatus: any) => {
    setVisits((prev) =>
      prev.map((v) => (v.id === visitId ? { ...v, status: newStatus } : v))
    );
    setToastMsg(`Visit status marked as ${newStatus}`);
    setTimeout(() => setToastMsg(''), 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Calendar className="w-6 h-6 text-amber-600" />
          Site Visit Appointments
        </h2>
        <p className="text-sm text-slate-500 mt-1">Confirmed walkthroughs with prospective property buyers.</p>
      </div>

      {toastMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold shadow-md animate-fadeIn">
          {toastMsg}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visits.map((visit) => (
          <Card key={visit.id} className="p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-bold text-slate-900 text-base">{visit.customerName}</h3>
                <span className="text-xs text-slate-500 font-mono">{visit.customerPhone}</span>
              </div>
              <StatusBadge status={visit.status} />
            </div>

            <p className="text-xs font-bold text-slate-800">{visit.propertyTitle}</p>

            <div className="p-3 bg-slate-50 rounded-lg text-xs space-y-1.5 text-slate-600">
              <p><strong>Scheduled:</strong> {visit.scheduledDate} at {visit.scheduledTime}</p>
              <p><strong>Meeting Location:</strong> {visit.meetingPoint}</p>
              {visit.notes && <p><strong>Notes:</strong> {visit.notes}</p>}
            </div>

            {visit.status === 'Upcoming' && (
              <div className="flex gap-2 pt-2 border-t border-slate-100">
                <Button
                  size="sm"
                  onClick={() => handleUpdateVisit(visit.id, 'Completed')}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs flex-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Mark Completed
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleUpdateVisit(visit.id, 'Cancelled')}
                  className="text-xs flex-1 border-rose-200 text-rose-700 hover:bg-rose-50"
                >
                  Cancel Visit
                </Button>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
