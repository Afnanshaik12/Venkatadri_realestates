'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Bell, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { MOCK_NOTIFICATIONS } from '@/mock';

export default function AdminNotificationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Bell className="w-6 h-6 text-amber-600" /> Admin Notifications Triage
        </h2>
        <p className="text-sm text-slate-500 mt-1">Real-time alerts for property submissions, legal advocate approvals, and lead bookings.</p>
      </div>

      <div className="space-y-3">
        {MOCK_NOTIFICATIONS.map((n) => (
          <Card key={n.id} className="p-4 border-l-4 border-l-orange-500">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">{n.title}</h4>
                <p className="text-xs text-slate-600 mt-1">{n.message}</p>
                <span className="text-[10px] text-slate-400 block mt-2">{n.createdAt}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
