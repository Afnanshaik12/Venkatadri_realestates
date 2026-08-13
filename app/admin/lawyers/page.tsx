'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { MOCK_LAWYERS } from '@/mock';
import { Scale, CheckCircle2, FileCheck } from 'lucide-react';

export default function AdminLawyersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Scale className="w-6 h-6 text-violet-600" /> Panel Advocates & Legal Legal Team
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Panel advocates performing 30-year Encumbrance Certificate checks and link deed audits.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_LAWYERS.map((lawyer) => (
          <Card key={lawyer.id} className="p-6">
            <div className="flex items-center gap-4">
              <img src={lawyer.avatar} alt={lawyer.name} className="w-14 h-14 rounded-full object-cover border-2 border-violet-500" />
              <div>
                <h3 className="font-bold text-slate-900 text-base">{lawyer.name}</h3>
                <span className="text-xs text-slate-500 block">{lawyer.firmName}</span>
                <span className="text-[10px] font-mono text-slate-400 block">Bar No: {lawyer.barCouncilNumber}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-3 gap-2 text-xs text-slate-600">
              <div>
                <span className="text-slate-400 block">Active Cases</span>
                <span className="font-bold text-slate-900 text-sm">{lawyer.assignedCasesCount}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Completed</span>
                <span className="font-bold text-slate-900 text-sm">{lawyer.completedVerificationsCount}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Avg Speed</span>
                <span className="font-bold text-slate-900 text-sm">{lawyer.avgVerificationDays} Days</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
