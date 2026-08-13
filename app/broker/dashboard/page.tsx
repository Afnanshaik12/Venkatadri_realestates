import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Building2, Users, Calendar, Coins, ArrowUpRight } from 'lucide-react';

export default function BrokerDashboardPage() {
  const kpis = [
    { title: 'My Active Properties', value: '5', icon: Building2, color: 'text-orange-600 bg-orange-50' },
    { title: 'Active Customer Leads', value: '2', icon: Users, color: 'text-sky-600 bg-sky-50' },
    { title: 'Site Visits Scheduled', value: '1', icon: Calendar, color: 'text-amber-600 bg-amber-50' },
    { title: 'Earned Commission', value: '₹9.10 Lakhs', icon: Coins, color: 'text-emerald-600 bg-emerald-50' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold font-serif text-slate-900">Broker Agent Dashboard</h2>
        <p className="text-sm text-slate-500 mt-1">
          Manage assigned listings, accept buyer inquiries, schedule site visits, and track closed deal commissions.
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
