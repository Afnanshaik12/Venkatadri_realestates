'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import { MOCK_PROPERTIES } from '@/mock';
import { Building2, Search, Filter, ShieldCheck, Eye, ArrowUpRight, CheckCircle2, SlidersHorizontal } from 'lucide-react';
import { PropertyStatus } from '@/types';

export default function AdminPropertiesMasterPage() {
  const [properties, setProperties] = useState(MOCK_PROPERTIES);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  const filteredProperties = properties.filter((p) => {
    if (statusFilter !== 'ALL' && p.status !== statusFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchTitle = p.title.toLowerCase().includes(q);
      const matchId = p.id.toLowerCase().includes(q);
      const matchLoc = p.location.locality.toLowerCase().includes(q);
      if (!matchTitle && !matchId && !matchLoc) return false;
    }
    return true;
  });

  const handlePublishProperty = (propId: string) => {
    setProperties((prev) =>
      prev.map((p) =>
        p.id === propId
          ? {
              ...p,
              status: 'PUBLISHED',
              verified: true,
              verificationDate: new Date().toISOString().split('T')[0],
              publishedAt: new Date().toISOString().split('T')[0],
            }
          : p
      )
    );
    showToast('Property published to public marketplace with verified seal!');
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-orange-600" />
            Property Management Workspace
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Master repository of all properties across inspection, lawyer verification, publishing, and sale completion.
          </p>
        </div>

        <Link href="/admin/property-requests">
          <Button variant="outline" className="text-xs">
            Review Submitted Requests ({properties.filter((p) => p.status === 'SUBMITTED').length})
          </Button>
        </Link>
      </div>

      {toastMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold shadow-md animate-fadeIn">
          {toastMsg}
        </div>
      )}

      {/* Filter Toolbar */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by ID (prop-001), Title, Locality..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
            <span className="text-xs font-semibold text-slate-500 uppercase shrink-0">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium cursor-pointer"
            >
              <option value="ALL">All Statuses ({properties.length})</option>
              <option value="SUBMITTED">Submitted</option>
              <option value="INSPECTION_COMPLETED">Inspection Done</option>
              <option value="UNDER_VERIFICATION">Under Verification</option>
              <option value="APPROVED">Legal Approved</option>
              <option value="PUBLISHED">Published</option>
              <option value="SOLD">Sold</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Data Table */}
      <Card className="overflow-hidden">
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="p-4">ID & Title</th>
                <th className="p-4">Type & Area</th>
                <th className="p-4">Price</th>
                <th className="p-4">Workflow Status</th>
                <th className="p-4">Assigned Lawyer</th>
                <th className="p-4">Assigned Broker</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProperties.map((prop) => (
                <tr key={prop.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 font-semibold text-slate-900 max-w-xs">
                    <Link href={`/admin/properties/${prop.id}`} className="hover:text-orange-600 font-bold block">
                      {prop.title}
                    </Link>
                    <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-0.5 font-normal">
                      <span className="font-mono bg-slate-100 px-1 rounded text-slate-700">{prop.id.toUpperCase()}</span>
                      <span>• {prop.location.locality}</span>
                    </div>
                  </td>
                  <td className="p-4 text-slate-700">
                    <span className="font-semibold block">{prop.type}</span>
                    <span className="text-[10px] text-slate-500">{prop.areaSqFt} sq.ft</span>
                  </td>
                  <td className="p-4 font-bold text-slate-900">{prop.displayPrice}</td>
                  <td className="p-4">
                    <StatusBadge status={prop.status} />
                  </td>
                  <td className="p-4 text-slate-600">
                    {prop.assignedLawyerName || <span className="text-slate-400 font-italic">Unassigned</span>}
                  </td>
                  <td className="p-4 text-slate-600">
                    {prop.assignedBrokerName || <span className="text-slate-400 font-italic">Unassigned</span>}
                  </td>
                  <td className="p-4 text-right space-x-2">
                    {prop.status === 'APPROVED' && (
                      <Button
                        size="sm"
                        onClick={() => handlePublishProperty(prop.id)}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] h-8"
                      >
                        Publish Listing
                      </Button>
                    )}

                    <Link href={`/admin/properties/${prop.id}`}>
                      <Button size="sm" variant="outline" className="text-[11px] h-8">
                        Workspace →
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
  );
}
