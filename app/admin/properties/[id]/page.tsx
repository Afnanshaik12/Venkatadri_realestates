'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import {
  MOCK_PROPERTIES,
  MOCK_INSPECTIONS,
  MOCK_VERIFICATIONS,
  MOCK_BROKERS,
  MOCK_LAWYERS,
  MOCK_LEADS,
  MOCK_SITE_VISITS,
  MOCK_ACTIVITY_LOGS,
} from '@/mock';
import {
  Building2,
  ClipboardCheck,
  Scale,
  UserCheck,
  Users,
  CalendarCheck,
  Coins,
  FileText,
  Clock,
  ShieldCheck,
  ArrowLeft,
  CheckCircle2,
  MapPin,
  Maximize2,
  Bed,
  Bath,
  Phone,
  User,
  Plus,
  Lock,
} from 'lucide-react';

export default function AdminPropertyWorkspacePage() {
  const params = useParams();
  const propertyId = params?.id as string;

  const [properties, setProperties] = useState(MOCK_PROPERTIES);
  const property = properties.find((p) => p.id === propertyId || p.slug === propertyId) || properties[0];

  const inspection = MOCK_INSPECTIONS.find((i) => i.propertyId === property.id);
  const verification = MOCK_VERIFICATIONS.find((v) => v.propertyId === property.id);
  const propertyLeads = MOCK_LEADS.filter((l) => l.propertyId === property.id);
  const propertyVisits = MOCK_SITE_VISITS.filter((sv) => sv.propertyId === property.id);

  const [activeTab, setActiveTab] = useState<
    'overview' | 'inspection' | 'media' | 'documents' | 'legal' | 'broker' | 'leads' | 'visits' | 'sales' | 'activity'
  >('overview');

  const [toastMsg, setToastMsg] = useState('');
  const [selectedLawyerId, setSelectedLawyerId] = useState(property.assignedLawyerId || 'lwr-201');
  const [selectedBrokerId, setSelectedBrokerId] = useState(property.assignedBrokerId || 'brk-101');

  const handleUpdateStatus = (newStatus: any) => {
    setProperties((prev) =>
      prev.map((p) =>
        p.id === property.id
          ? {
              ...p,
              status: newStatus,
              verified: newStatus === 'PUBLISHED' || newStatus === 'APPROVED' || p.verified,
              publishedAt: newStatus === 'PUBLISHED' ? new Date().toISOString().split('T')[0] : p.publishedAt,
            }
          : p
      )
    );
    showToast(`Property status updated to ${newStatus}`);
  };

  const handleAssignLawyer = () => {
    const lwr = MOCK_LAWYERS.find((l) => l.id === selectedLawyerId);
    setProperties((prev) =>
      prev.map((p) =>
        p.id === property.id
          ? { ...p, assignedLawyerId: selectedLawyerId, assignedLawyerName: lwr?.name, status: 'UNDER_VERIFICATION' }
          : p
      )
    );
    showToast(`Lawyer ${lwr?.name} assigned for legal title audit.`);
  };

  const handleAssignBroker = () => {
    const brk = MOCK_BROKERS.find((b) => b.id === selectedBrokerId);
    setProperties((prev) =>
      prev.map((p) =>
        p.id === property.id ? { ...p, assignedBrokerId: selectedBrokerId, assignedBrokerName: brk?.name } : p
      )
    );
    showToast(`Broker agent ${brk?.name} assigned to lead management.`);
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Building2 },
    { id: 'inspection', label: 'Inspection', icon: ClipboardCheck },
    { id: 'media', label: 'Media Gallery', icon: FileText },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'legal', label: 'Legal Audit', icon: Scale },
    { id: 'broker', label: 'Broker Assignment', icon: UserCheck },
    { id: 'leads', label: `Leads (${propertyLeads.length})`, icon: Users },
    { id: 'visits', label: `Site Visits (${propertyVisits.length})`, icon: CalendarCheck },
    { id: 'activity', label: 'Audit Trail', icon: Clock },
  ];

  return (
    <div className="space-y-6">
      {/* Top Header & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <Link href="/admin/properties" className="text-xs text-slate-500 hover:text-orange-600 flex items-center gap-1 font-medium mb-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Property Master List
          </Link>
          <div className="flex items-center gap-3">
            <h2 className="font-serif text-2xl font-bold text-slate-900">{property.title}</h2>
            <StatusBadge status={property.status} />
          </div>
          <p className="text-xs text-slate-500 mt-1">
            ID: <span className="font-mono font-bold text-slate-700">{property.id.toUpperCase()}</span> • {property.location.locality}, {property.location.city}
          </p>
        </div>

        {/* Primary Workspace Quick Actions */}
        <div className="flex items-center gap-2">
          {property.status === 'APPROVED' && (
            <Button
              size="sm"
              onClick={() => handleUpdateStatus('PUBLISHED')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-md"
            >
              Publish to Marketplace
            </Button>
          )}

          {property.status === 'PUBLISHED' && (
            <Button
              size="sm"
              onClick={() => handleUpdateStatus('SOLD')}
              className="bg-slate-900 text-white text-xs"
            >
              Mark Property SOLD
            </Button>
          )}

          <Link href={`/property/${property.id}`} target="_blank">
            <Button size="sm" variant="outline" className="text-xs">
              View Public Page ↗
            </Button>
          </Link>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold shadow-md animate-fadeIn">
          {toastMsg}
        </div>
      )}

      {/* Tabs Bar */}
      <div className="flex items-center gap-1 bg-white p-1.5 rounded-xl border border-slate-200 overflow-x-auto shadow-xs">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-all shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-orange-600 text-white shadow-xs font-semibold'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT PANELS */}
      {/* 1. OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Property Specifications & Owner Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 block">Selling Price</span>
                    <span className="font-bold text-slate-900 text-base">{property.displayPrice}</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 block">Built-Up Area</span>
                    <span className="font-bold text-slate-900 text-base">{property.areaSqFt} sq.ft</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 block">Type</span>
                    <span className="font-bold text-slate-900 text-base">{property.type}</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 block">Facing</span>
                    <span className="font-bold text-slate-900 text-base">{property.facing || 'East'}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2">
                  <h4 className="font-bold text-xs text-slate-900 uppercase tracking-wider">Owner Contact</h4>
                  <div className="p-3 bg-slate-50 rounded-lg text-xs space-y-1">
                    <p><strong>Name:</strong> {property.ownerName}</p>
                    <p><strong>Phone:</strong> {property.ownerPhone}</p>
                    <p><strong>Email:</strong> {property.ownerEmail || 'N/A'}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Assignments */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Scale className="w-4 h-4 text-violet-600" /> Legal Panel Advocate
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-xs text-slate-600">
                  Current Advocate: <strong>{property.assignedLawyerName || 'None Assigned'}</strong>
                </p>
                <select
                  value={selectedLawyerId}
                  onChange={(e) => setSelectedLawyerId(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg"
                >
                  {MOCK_LAWYERS.map((l) => (
                    <option key={l.id} value={l.id}>{l.name}</option>
                  ))}
                </select>
                <Button size="sm" onClick={handleAssignLawyer} className="w-full bg-violet-600 text-white text-xs">
                  Re-assign Advocate
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-orange-600" /> Responsible Broker Agent
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-xs text-slate-600">
                  Current Agent: <strong>{property.assignedBrokerName || 'None Assigned'}</strong>
                </p>
                <select
                  value={selectedBrokerId}
                  onChange={(e) => setSelectedBrokerId(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg"
                >
                  {MOCK_BROKERS.map((b) => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
                <Button size="sm" onClick={handleAssignBroker} className="w-full bg-orange-600 text-white text-xs">
                  Re-assign Broker
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* 2. INSPECTION TAB */}
      {activeTab === 'inspection' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 text-indigo-600" /> Physical Field Inspection Audit
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {inspection ? (
              <div className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2">
                  <p><strong>Auditor Name:</strong> {inspection.inspectorName}</p>
                  <p><strong>Scheduled Date:</strong> {inspection.scheduledDate}</p>
                  <p><strong>Audit Status:</strong> <span className="font-bold text-emerald-600">{inspection.status}</span></p>
                  <p><strong>Inspector Notes:</strong> {inspection.notes}</p>
                </div>

                <h4 className="font-bold text-xs uppercase text-slate-700 tracking-wider">Physical Checklist</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  <div className="flex items-center gap-2 p-2 bg-emerald-50 text-emerald-800 rounded border border-emerald-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> GPS Tagged Coordinates
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-emerald-50 text-emerald-800 rounded border border-emerald-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Physical Dimensions Measured
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-emerald-50 text-emerald-800 rounded border border-emerald-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Owner Interview Conducted
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-6 text-center text-slate-500 text-xs">
                No physical inspection report filed yet.
                <div className="mt-3">
                  <Button size="sm" onClick={() => handleUpdateStatus('INSPECTION_SCHEDULED')}>
                    Schedule Inspection Audit
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* 3. LEGAL AUDIT TAB */}
      {activeTab === 'legal' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Scale className="w-5 h-5 text-violet-600" /> Advocate Legal Title Verification Report
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {verification ? (
              <div className="space-y-6">
                <div className="p-4 bg-violet-50/80 rounded-xl border border-violet-200 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-violet-950 text-sm">Assigned Advocate: {verification.lawyerName}</span>
                    <span className="font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-200">
                      {verification.status}
                    </span>
                  </div>
                  <p className="text-slate-700"><strong>Audit Completion Date:</strong> {verification.completedDate || 'In Progress'}</p>
                  <p className="text-slate-700"><strong>Advocate Notes (Confidential):</strong> {verification.privateNotes}</p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-bold text-xs uppercase text-slate-700 tracking-wider">30-Year Title Search Checklist</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-2 p-2.5 bg-slate-50 rounded border border-slate-200">
                      <CheckCircle2 className={`w-4 h-4 ${verification.checklist.clearTitle ? 'text-emerald-600' : 'text-slate-300'}`} />
                      <span>30-Year Clear Link Title Deed</span>
                    </div>
                    <div className="flex items-center gap-2 p-2.5 bg-slate-50 rounded border border-slate-200">
                      <CheckCircle2 className={`w-4 h-4 ${verification.checklist.encumbranceFree ? 'text-emerald-600' : 'text-slate-300'}`} />
                      <span>Nil Encumbrance Certificate (EC 1994-2026)</span>
                    </div>
                    <div className="flex items-center gap-2 p-2.5 bg-slate-50 rounded border border-slate-200">
                      <CheckCircle2 className={`w-4 h-4 ${verification.checklist.govtApprovalsValid ? 'text-emerald-600' : 'text-slate-300'}`} />
                      <span>GHMC / HMDA Sanctioned Layout Permit</span>
                    </div>
                    <div className="flex items-center gap-2 p-2.5 bg-slate-50 rounded border border-slate-200">
                      <CheckCircle2 className={`w-4 h-4 ${verification.checklist.noLitigationFound ? 'text-emerald-600' : 'text-slate-300'}`} />
                      <span>Zero Civil Litigation Disputes Found</span>
                    </div>
                  </div>
                </div>

                {property.status !== 'APPROVED' && property.status !== 'PUBLISHED' && (
                  <div className="pt-2">
                    <Button
                      size="sm"
                      onClick={() => handleUpdateStatus('APPROVED')}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs"
                    >
                      Approve Legal Title (Eligible for Publishing)
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-6 text-center text-slate-500 text-xs">
                No legal verification assigned yet.
                <div className="mt-3">
                  <Button size="sm" onClick={handleAssignLawyer}>
                    Assign Panel Advocate
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* 4. LEADS TAB */}
      {activeTab === 'leads' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Customer Enquiries & Buyer Leads ({propertyLeads.length})</CardTitle>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Lead Status</th>
                  <th className="p-4">Budget</th>
                  <th className="p-4">Assigned Broker</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {propertyLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-slate-50">
                    <td className="p-4 font-bold text-slate-900">{lead.customerName}</td>
                    <td className="p-4 text-slate-600">{lead.customerPhone}</td>
                    <td className="p-4"><StatusBadge status={lead.status} /></td>
                    <td className="p-4 font-semibold text-slate-800">{lead.budget}</td>
                    <td className="p-4 text-slate-600">{lead.brokerName}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
