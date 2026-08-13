import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { FileCheck, ShieldAlert, Clock, CheckCircle } from 'lucide-react';

export default function LawyerDashboardPage() {
  const kpis = [
    { title: 'Pending Verification Requests', value: '1', icon: ShieldAlert, color: 'text-amber-600 bg-amber-50' },
    { title: 'Under Active Review', value: '1', icon: Clock, color: 'text-violet-600 bg-violet-50' },
    { title: 'Verified Properties Total', value: '42', icon: CheckCircle, color: 'text-emerald-600 bg-emerald-50' },
    { title: 'Avg. Verification Time', value: '3.5 Days', icon: FileCheck, color: 'text-blue-600 bg-blue-50' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold font-serif text-slate-900">Legal Verification Dashboard</h2>
        <p className="text-sm text-slate-500 mt-1">
          Review private title deeds, encumbrance certificates, master layout sanctions, and complete mandatory legal checklists.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.title}>
              <CardContent className="flex items-center gap-4 p-6">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${kpi.color}`}>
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
    </div>
  );
}
