'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import { useAppState } from '@/context/state-context';
import { Scale, FileCheck, ShieldAlert, ArrowUpRight } from 'lucide-react';

export default function LawyerPropertiesPage() {
  const { verifications, properties } = useAppState();
  const lawyerVerifications = verifications.filter((v) => v.lawyerId === 'lwr-201' || !v.lawyerId);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Scale className="w-6 h-6 text-emerald-700" />
          Assigned Verification Cases
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Review link title deeds, Encumbrance Certificates (1994-2026), and GHMC building sanctions.
        </p>
      </div>

      <div className="space-y-4">
        {lawyerVerifications.map((ver) => {
          const prop = properties.find((p) => p.id === ver.propertyId) || properties[0];
          return (
            <Card key={ver.id} className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <StatusBadge status={prop.status || ver.status} />
                    <span className="text-xs font-mono text-slate-400">CASE ID: {ver.id.toUpperCase()}</span>
                    <span className="text-xs text-slate-500">• Assigned: {ver.assignedDate}</span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-slate-900">
                    <Link href={`/lawyer/verification/${prop.id}`} className="hover:text-emerald-700">
                      {prop.title}
                    </Link>
                  </h3>

                  <p className="text-xs text-slate-600">
                    Owner: <strong className="text-slate-900">{prop.ownerName}</strong> ({prop.ownerPhone}) • Expected Price: <strong className="text-emerald-800">{prop.displayPrice}</strong>
                  </p>
                </div>

                <Link href={`/lawyer/verification/${prop.id}`}>
                  <Button className="bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs shrink-0">
                    Open Verification Workspace →
                  </Button>
                </Link>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
