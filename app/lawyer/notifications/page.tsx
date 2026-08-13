'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Bell } from 'lucide-react';
import { MOCK_NOTIFICATIONS } from '@/mock';

export default function LawyerNotificationsPage() {
  const lawyerNotifs = MOCK_NOTIFICATIONS.filter((n) => n.targetRole === 'LAWYER');

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Bell className="w-6 h-6 text-emerald-700" /> Advocate Legal Alerts
        </h2>
        <p className="text-sm text-slate-500 mt-1">Notifications for assigned title verification cases.</p>
      </div>

      <div className="space-y-3">
        {lawyerNotifs.map((n) => (
          <Card key={n.id} className="p-4 border-l-4 border-l-emerald-600">
            <h4 className="font-bold text-slate-900 text-sm">{n.title}</h4>
            <p className="text-xs text-slate-600 mt-1">{n.message}</p>
            <span className="text-[10px] text-slate-400 block mt-2">{n.createdAt}</span>
          </Card>
        ))}
      </div>
    </div>
  );
}
