import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Building2, FileCheck, Scale, Users, CalendarCheck, Kanban, Coins } from 'lucide-react';

export default function AdminDashboardPage() {
  const kpis = [
    { title: 'Total Properties', value: '8', icon: Building2, color: 'text-blue-600 bg-blue-50' },
    { title: 'Under Verification', value: '2', icon: Scale, color: 'text-violet-600 bg-violet-50' },
    { title: 'Live Properties', value: '4', icon: FileCheck, color: 'text-emerald-600 bg-emerald-50' },
    { title: 'Active Leads', value: '3', icon: Users, color: 'text-amber-600 bg-amber-50' },
    { title: 'Site Visits Today', value: '1', icon: CalendarCheck, color: 'text-sky-600 bg-sky-50' },
    { title: 'Pipeline Revenue', value: '₹14.5 Cr', icon: Coins, color: 'text-orange-600 bg-orange-50' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold font-serif text-slate-900">Admin Control Dashboard</h2>
        <p className="text-sm text-slate-500 mt-1">
          Real-time overview of property verification, lawyer workflows, broker leads, and sales pipeline.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
