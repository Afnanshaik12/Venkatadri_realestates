'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import { useAppState } from '@/context/state-context';
import { Building2, Users, Calendar, Coins, PlusCircle, MessageCircle } from 'lucide-react';

export default function BrokerDashboardPage() {
  const { properties, leads, siteVisits, commissions } = useAppState();

  const brokerId = 'brk-101'; // Rajesh Sharma
  const brokerProperties = properties.filter((p) => p.assignedBrokerId === brokerId || p.status === 'PUBLISHED');
  const brokerLeads = leads.filter((l) => l.brokerId === brokerId || !l.brokerId);
  const brokerVisits = siteVisits.filter((sv) => sv.brokerId === brokerId || !sv.brokerId);
  const brokerCommissions = commissions.filter((c) => c.brokerId === brokerId);

  const totalEarned = brokerCommissions.reduce((acc, c) => acc + c.brokerCommissionAmount, 0);

  const kpis = [
    { title: 'My Active Properties', value: brokerProperties.length, href: '/broker/properties', icon: Building2, color: 'text-orange-600 bg-orange-50' },
    { title: 'Active Customer Leads', value: brokerLeads.length, href: '/broker/leads', icon: Users, color: 'text-sky-600 bg-sky-50', badge: 'Action Needed' },
    { title: 'Site Visits Today', value: brokerVisits.length, href: '/broker/site-visits', icon: Calendar, color: 'text-amber-600 bg-amber-50' },
    { title: 'Earned Commission', value: `₹${(totalEarned / 100000).toFixed(2)} L`, href: '/broker/commission', icon: Coins, color: 'text-emerald-600 bg-emerald-50' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
            Broker Agent Workspace — Rajesh Sharma
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Manage assigned listings, buyer enquiries, site visit schedules, and sales commission payouts.
          </p>
        </div>

        <Link href="/broker/submit-property">
          <Button className="bg-orange-600 hover:bg-orange-700 text-white font-semibold text-xs shadow-md">
            <PlusCircle className="w-4 h-4 mr-2" /> Submit Property Opportunity
          </Button>
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Link key={kpi.title} href={kpi.href}>
              <Card className="hover:border-orange-500/50 hover:shadow-md transition-all cursor-pointer">
                <CardContent className="p-5 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold uppercase text-slate-500 tracking-wider block">
                      {kpi.title}
                    </span>
                    <span className="text-2xl font-bold text-slate-900 mt-1 block">
                      {kpi.value}
                    </span>
                    {kpi.badge && (
                      <span className="inline-block mt-1 text-[10px] font-bold text-orange-700 bg-orange-50 px-2 py-0.5 rounded border border-orange-200">
                        {kpi.badge}
                      </span>
                    )}
                  </div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${kpi.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Active Buyer Leads Queue */}
      <Card>
        <CardHeader className="flex items-center justify-between">
          <CardTitle className="text-base flex items-center gap-2">
            <Users className="w-5 h-5 text-orange-600" />
            Customer Buyer Leads Needing Action ({brokerLeads.length})
          </CardTitle>
          <Link href="/broker/leads" className="text-xs font-semibold text-orange-600 hover:underline">
            View All Leads →
          </Link>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="p-4">Customer Name</th>
                <th className="p-4">Property</th>
                <th className="p-4">Budget</th>
                <th className="p-4">Lead Status</th>
                <th className="p-4 text-right">Quick Contact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {brokerLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">
                    {lead.customerName}
                    <span className="text-[10px] text-slate-400 block font-mono font-normal">{lead.customerPhone}</span>
                  </td>
                  <td className="p-4 text-slate-700 max-w-xs truncate font-medium">{lead.propertyTitle}</td>
                  <td className="p-4 font-bold text-slate-900">{lead.budget}</td>
                  <td className="p-4">
                    <StatusBadge status={lead.status} />
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <a
                      href={`https://api.whatsapp.com/send?phone=${encodeURIComponent(lead.customerPhone)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] h-8 px-2.5">
                        <MessageCircle className="w-3.5 h-3.5 mr-1" /> WhatsApp
                      </Button>
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
