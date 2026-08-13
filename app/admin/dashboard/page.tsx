'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import {
  MOCK_PROPERTIES,
  MOCK_BROKERS,
  MOCK_LAWYERS,
  MOCK_LEADS,
  MOCK_SITE_VISITS,
  MOCK_ACTIVITY_LOGS,
  MOCK_COMMISSIONS,
} from '@/mock';
import {
  Building2,
  FileCheck,
  Scale,
  Users,
  CalendarCheck,
  Coins,
  FileSearch,
  ArrowUpRight,
  TrendingUp,
  Clock,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const totalProperties = MOCK_PROPERTIES.length;
  const underVerification = MOCK_PROPERTIES.filter((p) => p.status === 'UNDER_VERIFICATION' || p.status === 'LAWYER_ASSIGNED').length;
  const publishedProperties = MOCK_PROPERTIES.filter((p) => p.status === 'PUBLISHED').length;
  const soldProperties = MOCK_PROPERTIES.filter((p) => p.status === 'SOLD').length;
  const newRequests = MOCK_PROPERTIES.filter((p) => p.status === 'SUBMITTED').length;

  const activeLeadsCount = MOCK_LEADS.length;
  const siteVisitsToday = MOCK_SITE_VISITS.filter((sv) => sv.status === 'Upcoming').length;
  const totalBrokerCommission = MOCK_COMMISSIONS.reduce((acc, c) => acc + c.brokerCommissionAmount, 0);

  const kpis = [
    { title: 'Total Properties', value: totalProperties, href: '/admin/properties', icon: Building2, color: 'text-blue-600 bg-blue-50' },
    { title: 'Under Verification', value: underVerification, href: '/admin/properties?status=UNDER_VERIFICATION', icon: Scale, color: 'text-violet-600 bg-violet-50' },
    { title: 'Published Marketplace', value: publishedProperties, href: '/admin/properties?status=PUBLISHED', icon: FileCheck, color: 'text-emerald-600 bg-emerald-50' },
    { title: 'Properties Sold', value: soldProperties, href: '/admin/properties?status=SOLD', icon: ShieldCheck, color: 'text-slate-700 bg-slate-100' },
    { title: 'New Requests Triage', value: newRequests, href: '/admin/property-requests', icon: FileSearch, color: 'text-amber-600 bg-amber-50', badge: 'Action Required' },
    { title: 'Active Buyer Leads', value: activeLeadsCount, href: '/admin/leads', icon: Users, color: 'text-sky-600 bg-sky-50' },
    { title: 'Site Visits Scheduled', value: siteVisitsToday, href: '/admin/site-visits', icon: CalendarCheck, color: 'text-indigo-600 bg-indigo-50' },
    { title: 'Broker Commissions Paid', value: `₹${(totalBrokerCommission / 100000).toFixed(2)} L`, href: '/admin/commissions', icon: Coins, color: 'text-orange-600 bg-orange-50' },
  ];

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
            Admin Control Center
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Platform-wide real estate operations, lawyer title audits, broker assignments, and sales pipeline.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/admin/property-requests">
            <Button className="bg-orange-600 hover:bg-orange-700 text-white font-semibold">
              <FileSearch className="w-4 h-4 mr-2" /> Review New Submissions ({newRequests})
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Link key={kpi.title} href={kpi.href}>
              <Card className="hover:border-orange-500/50 hover:shadow-md transition-all cursor-pointer">
                <CardContent className="p-5 flex items-start justify-between">
                  <div>
                    <span className="text-xs font-semibold uppercase text-slate-500 tracking-wider block">
                      {kpi.title}
                    </span>
                    <span className="text-2xl font-bold text-slate-900 mt-1 block">
                      {kpi.value}
                    </span>
                    {kpi.badge && (
                      <span className="inline-block mt-2 text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                        {kpi.badge}
                      </span>
                    )}
                  </div>
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${kpi.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Analytics Charts & Metrics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Property Submissions Queue */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <Building2 className="w-5 h-5 text-orange-600" />
                Recent Property Workspace Statuses
              </CardTitle>
              <Link href="/admin/properties" className="text-xs font-semibold text-orange-600 hover:underline">
                View All Properties →
              </Link>
            </CardHeader>
            <CardContent className="p-0 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-100">
                  <tr>
                    <th className="p-4">Property</th>
                    <th className="p-4">Type</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Lawyer</th>
                    <th className="p-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {MOCK_PROPERTIES.slice(0, 5).map((prop) => (
                    <tr key={prop.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-4 font-semibold text-slate-900 max-w-xs truncate">
                        <Link href={`/admin/properties/${prop.id}`} className="hover:text-orange-600">
                          {prop.title}
                        </Link>
                        <span className="text-[10px] text-slate-400 block font-normal">{prop.location.locality}</span>
                      </td>
                      <td className="p-4 text-slate-600">{prop.type}</td>
                      <td className="p-4 font-bold text-slate-900">{prop.displayPrice}</td>
                      <td className="p-4">
                        <StatusBadge status={prop.status} />
                      </td>
                      <td className="p-4 text-slate-600">
                        {prop.assignedLawyerName || <span className="text-slate-400 font-italic">Unassigned</span>}
                      </td>
                      <td className="p-4 text-right">
                        <Link href={`/admin/properties/${prop.id}`}>
                          <Button size="sm" variant="outline" className="text-[11px] h-8 px-2.5">
                            Manage →
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </div>

        {/* Live Activity Audit Stream */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Clock className="w-5 h-5 text-emerald-600" />
                Live Platform Activity
              </CardTitle>
            </CardHeader>
            <CardContent className="p-5 space-y-4">
              {MOCK_ACTIVITY_LOGS.map((act) => (
                <div key={act.id} className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100 text-xs">
                  <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold shrink-0">
                    {act.actorName.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{act.actorName}</span>
                      <span className="text-[10px] bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded font-semibold">
                        {act.actorRole}
                      </span>
                    </div>
                    <p className="text-slate-600 mt-1">{act.description}</p>
                    <span className="text-[10px] text-slate-400 block mt-1">{act.timestamp}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
