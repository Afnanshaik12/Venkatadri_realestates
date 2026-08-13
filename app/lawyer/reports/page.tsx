'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Scale, FileSpreadsheet, CheckCircle2 } from 'lucide-react';
import { MOCK_VERIFICATIONS } from '@/mock';

export default function LawyerReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center gap-2">
          <FileSpreadsheet className="w-6 h-6 text-emerald-700" /> Legal Audit Reports Archive
        </h2>
        <p className="text-sm text-slate-500 mt-1">Archived legal verification certificates and Encumbrance audit trails.</p>
      </div>

      <div className="space-y-4">
        {MOCK_VERIFICATIONS.map((v) => (
          <Card key={v.id} className="p-6 border-l-4 border-l-emerald-600">
            <div className="flex justify-between text-xs">
              <span className="font-bold text-slate-900">{v.publicSummary}</span>
              <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">{v.status}</span>
            </div>
            <p className="text-xs text-slate-500 mt-2">Advocate: {v.lawyerName} • Date: {v.assignedDate}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
