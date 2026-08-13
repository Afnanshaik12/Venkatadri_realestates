'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import { MOCK_PROPERTIES, MOCK_LAWYERS } from '@/mock';
import { FileSearch, Calendar, Scale, CheckCircle2, XCircle, Phone, User, MapPin, Building2 } from 'lucide-react';

export default function AdminPropertyRequestsPage() {
  const [properties, setProperties] = useState(MOCK_PROPERTIES);
  const [selectedLawyer, setSelectedLawyer] = useState('lwr-201');
  const [toastMsg, setToastMsg] = useState('');

  const pendingRequests = properties.filter(
    (p) => p.status === 'SUBMITTED' || p.status === 'INSPECTION_SCHEDULED'
  );

  const handleScheduleInspection = (propId: string) => {
    setProperties((prev) =>
      prev.map((p) => (p.id === propId ? { ...p, status: 'INSPECTION_SCHEDULED' } : p))
    );
    showToast('Field inspection scheduled with auditor Kiran Kumar.');
  };

  const handleAssignLawyer = (propId: string) => {
    const lawyerObj = MOCK_LAWYERS.find((l) => l.id === selectedLawyer);
    setProperties((prev) =>
      prev.map((p) =>
        p.id === propId
          ? {
              ...p,
              status: 'UNDER_VERIFICATION',
              assignedLawyerId: selectedLawyer,
              assignedLawyerName: lawyerObj?.name || 'Advocate Suresh Varma',
            }
          : p
      )
    );
    showToast(`Assigned ${lawyerObj?.name || 'Advocate'} for legal title verification.`);
  };

  const handleRejectRequest = (propId: string) => {
    setProperties((prev) =>
      prev.map((p) => (p.id === propId ? { ...p, status: 'REJECTED' } : p))
    );
    showToast('Property request rejected due to insufficient documentation.');
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center gap-2">
            <FileSearch className="w-6 h-6 text-orange-600" />
            Property Requests Triage
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Review incoming property submissions from owners & brokers before scheduling physical inspections.
          </p>
        </div>

        <span className="text-xs bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1.5 rounded-full font-semibold">
          {pendingRequests.length} Submissions Pending Review
        </span>
      </div>

      {toastMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold shadow-md animate-fadeIn">
          {toastMsg}
        </div>
      )}

      {/* List of Submitted Requests */}
      <div className="space-y-4">
        {pendingRequests.length > 0 ? (
          pendingRequests.map((prop) => (
            <Card key={prop.id} className="overflow-hidden">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  {/* Property & Owner Info */}
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex items-center gap-2 flex-wrap">
                      <StatusBadge status={prop.status} />
                      <span className="text-xs font-mono font-bold text-slate-400">ID: {prop.id.toUpperCase()}</span>
                      <span className="text-xs text-slate-500">Submitted: {prop.submittedAt}</span>
                    </div>

                    <h3 className="font-serif text-xl font-bold text-slate-900">
                      <Link href={`/admin/properties/${prop.id}`} className="hover:text-orange-600">
                        {prop.title}
                      </Link>
                    </h3>

                    <p className="text-xs text-slate-600 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      {prop.location.address}, {prop.location.locality}
                    </p>

                    <div className="flex items-center gap-6 pt-2 text-xs text-slate-700">
                      <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded border border-slate-200">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        <span>Owner: <strong className="text-slate-900">{prop.ownerName}</strong></span>
                      </div>

                      <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded border border-slate-200">
                        <Phone className="w-3.5 h-3.5 text-slate-400" />
                        <span>Phone: <strong className="text-slate-900">{prop.ownerPhone}</strong></span>
                      </div>

                      <div className="bg-orange-50 text-orange-700 px-2.5 py-1 rounded border border-orange-200 font-bold">
                        Expected: {prop.displayPrice}
                      </div>
                    </div>
                  </div>

                  {/* Triage Action Panel */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col gap-2.5 min-w-[240px]">
                    <span className="text-[11px] font-bold uppercase text-slate-500 tracking-wider">
                      Admin Triage Actions
                    </span>

                    {prop.status === 'SUBMITTED' && (
                      <Button
                        size="sm"
                        onClick={() => handleScheduleInspection(prop.id)}
                        className="bg-blue-600 hover:bg-blue-700 text-white text-xs"
                      >
                        <Calendar className="w-3.5 h-3.5 mr-1" /> Schedule Inspection
                      </Button>
                    )}

                    <div className="space-y-1">
                      <select
                        value={selectedLawyer}
                        onChange={(e) => setSelectedLawyer(e.target.value)}
                        className="w-full px-2 py-1.5 text-xs bg-white border border-slate-300 rounded focus:ring-1 focus:ring-orange-500"
                      >
                        {MOCK_LAWYERS.map((l) => (
                          <option key={l.id} value={l.id}>{l.name}</option>
                        ))}
                      </select>

                      <Button
                        size="sm"
                        onClick={() => handleAssignLawyer(prop.id)}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs"
                      >
                        <Scale className="w-3.5 h-3.5 mr-1" /> Assign Legal Review
                      </Button>
                    </div>

                    <div className="flex gap-2 pt-1">
                      <Link href={`/admin/properties/${prop.id}`} className="flex-1">
                        <Button size="sm" variant="outline" className="w-full text-xs">
                          Full Workspace
                        </Button>
                      </Link>

                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => handleRejectRequest(prop.id)}
                        className="text-xs"
                      >
                        Reject
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="p-12 text-center text-slate-500 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h3 className="font-serif text-lg font-bold text-slate-900">All Property Requests Processed!</h3>
            <p className="text-xs">No pending owner submissions in triage queue.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
