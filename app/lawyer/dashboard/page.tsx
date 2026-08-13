'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import { useAppState } from '@/context/state-context';
import { Scale, FileCheck, ShieldAlert, Clock, CheckCircle2, FileText, ArrowRight } from 'lucide-react';

export default function LawyerDashboardPage() {
  const { verifications, properties } = useAppState();

  const lawyerVerifications = verifications.filter((v) => v.lawyerId === 'lwr-201' || !v.lawyerId);

  const pendingCount = lawyerVerifications.filter((v) => v.status === 'UNDER_VERIFICATION').length;
  const approvedCount = lawyerVerifications.filter((v) => v.status === 'APPROVED').length;

  const kpis = [
    { title: 'Pending Legal Audit', value: pendingCount, icon: ShieldAlert, color: 'text-amber-600 bg-amber-50' },
    { title: 'Title Approved Cases', value: approvedCount, icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50' },
    { title: 'Total Verified Historic', value: '42 Properties', icon: FileCheck, color: 'text-violet-600 bg-violet-50' },
    { title: 'Avg Audit Velocity', value: '3.5 Days', icon: Clock, color: 'text-blue-600 bg-blue-50' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Scale className="w-7 h-7 text-emerald-700" />
            Legal Title Verification Portal
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Panel Advocate Suresh Varma — 30-Year Encumbrance Certificate & Link Title Deed Audit Suite.
          </p>
        </div>

        <Link href="/lawyer/properties">
          <Button className="bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs">
            View Assigned Cases ({lawyerVerifications.length})
          </Button>
        </Link>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.title}>
              <CardContent className="p-5 flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${kpi.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase text-slate-500 tracking-wider">
                    {kpi.title}
                  </span>
                  <p className="text-2xl font-bold text-slate-900 mt-0.5">{kpi.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Assigned Cases Queue */}
      <Card>
        <CardHeader className="flex items-center justify-between">
          <CardTitle className="text-base flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-700" />
            Assigned Verification Cases Queue
          </CardTitle>
          <Link href="/lawyer/properties" className="text-xs font-semibold text-emerald-700 hover:underline">
            View All Cases →
          </Link>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="p-4">Property</th>
                <th className="p-4">Owner</th>
                <th className="p-4">Assigned Date</th>
                <th className="p-4">Audit Status</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {lawyerVerifications.map((ver) => {
                const prop = properties.find((p) => p.id === ver.propertyId) || properties[0];
                return (
                  <tr key={ver.id} className="hover:bg-slate-50">
                    <td className="p-4 font-bold text-slate-900 max-w-xs truncate">
                      <Link href={`/lawyer/verification/${prop.id}`} className="hover:text-emerald-700">
                        {prop.title}
                      </Link>
                      <span className="text-[10px] text-slate-400 block font-normal">{prop.location.locality}</span>
                    </td>
                    <td className="p-4 text-slate-700 font-medium">{prop.ownerName}</td>
                    <td className="p-4 text-slate-600">{ver.assignedDate}</td>
                    <td className="p-4">
                      <StatusBadge status={prop.status || ver.status} />
                    </td>
                    <td className="p-4 text-right">
                      <Link href={`/lawyer/verification/${prop.id}`}>
                        <Button size="sm" className="bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] h-8">
                          Open Legal Audit Workspace →
                        </Button>
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
