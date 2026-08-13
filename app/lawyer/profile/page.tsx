'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Scale, Award, ShieldCheck } from 'lucide-react';
import { MOCK_LAWYERS } from '@/mock';

export default function LawyerProfilePage() {
  const lawyer = MOCK_LAWYERS[0];

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="font-serif text-2xl font-bold text-slate-900">Advocate Profile</h2>
        <p className="text-sm text-slate-500 mt-1">Panel Legal Auditor Credentials & Bar Council Registration.</p>
      </div>

      <Card className="p-6 space-y-4">
        <div className="flex items-center gap-4">
          <img src={lawyer.avatar} alt={lawyer.name} className="w-16 h-16 rounded-full object-cover border-2 border-emerald-600" />
          <div>
            <h3 className="font-bold text-slate-900 text-lg">{lawyer.name}</h3>
            <p className="text-xs text-slate-600">{lawyer.firmName}</p>
            <span className="text-xs font-mono font-bold text-emerald-700 block mt-1">Bar Council Registration: {lawyer.barCouncilNumber}</span>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-4 text-xs">
          <div className="p-3 bg-slate-50 rounded-lg">
            <span className="text-slate-500 block">Assigned Cases</span>
            <span className="font-bold text-slate-900 text-base">{lawyer.assignedCasesCount} Active</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-lg">
            <span className="text-slate-500 block">Completed Verifications</span>
            <span className="font-bold text-slate-900 text-base">{lawyer.completedVerificationsCount} Historic</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
