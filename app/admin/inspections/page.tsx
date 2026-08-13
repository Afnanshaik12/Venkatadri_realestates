'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import { MOCK_INSPECTIONS, MOCK_PROPERTIES } from '@/mock';
import { ClipboardCheck, Calendar, CheckCircle2, UserCheck, MapPin } from 'lucide-react';

export default function AdminInspectionsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center gap-2">
            <ClipboardCheck className="w-6 h-6 text-indigo-600" />
            Field Inspection Audits
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Physical site inspections, GPS tag audits, photo proof collection, and dimension verifications.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {MOCK_INSPECTIONS.map((insp) => {
          const prop = MOCK_PROPERTIES.find((p) => p.id === insp.propertyId) || MOCK_PROPERTIES[0];
          return (
            <Card key={insp.id} className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <StatusBadge status={insp.status} />
                    <span className="text-xs font-mono text-slate-400">ID: {insp.id.toUpperCase()}</span>
                    <span className="text-xs text-slate-500">• Audit Date: {insp.scheduledDate}</span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-slate-900">
                    <Link href={`/admin/properties/${prop.id}`} className="hover:text-orange-600">
                      {prop.title}
                    </Link>
                  </h3>

                  <p className="text-xs text-slate-600">
                    Field Inspector: <strong className="text-slate-900">{insp.inspectorName}</strong>
                  </p>

                  <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-lg border border-slate-100 italic">
                    "{insp.notes}"
                  </p>
                </div>

                <div className="flex flex-col gap-2 shrink-0">
                  <Link href={`/admin/properties/${prop.id}`}>
                    <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs w-full">
                      View Full Audit Workspace →
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
