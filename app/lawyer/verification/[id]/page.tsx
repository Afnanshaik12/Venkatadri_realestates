'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import { MOCK_PROPERTIES, MOCK_VERIFICATIONS } from '@/mock';
import { Scale, FileText, CheckCircle2, ShieldAlert, ArrowLeft, Lock, FileCheck, AlertCircle } from 'lucide-react';
import { LegalChecklist } from '@/types';

export default function LawyerVerificationWorkspacePage() {
  const params = useParams();
  const propertyId = params?.id as string;

  const [properties, setProperties] = useState(MOCK_PROPERTIES);
  const property = properties.find((p) => p.id === propertyId || p.slug === propertyId) || properties[0];

  const initialVerification = MOCK_VERIFICATIONS.find((v) => v.propertyId === property.id) || {
    id: `ver-${property.id}`,
    propertyId: property.id,
    lawyerId: 'lwr-201',
    lawyerName: 'Advocate Suresh Varma',
    assignedDate: '2026-08-01',
    status: 'UNDER_VERIFICATION' as const,
    checklist: {
      ownershipVerified: true,
      clearTitle: true,
      encumbranceFree: true,
      taxPaidUpToDate: true,
      govtApprovalsValid: true,
      reraCompliant: true,
      noLitigationFound: true,
    },
    privateNotes: 'Audited registered link deeds and 30-year EC records.',
    publicSummary: 'Legally verified with clear title deeds and nil encumbrance certificate.',
    documents: [
      { id: 'doc-1', title: 'Original Sale Deed (Doc No. 4812/2024)', type: 'Sale Deed' as const, fileUrl: '#', uploadDate: '2026-07-20', status: 'Verified' as const },
      { id: 'doc-2', title: '30-Year Encumbrance Certificate (EC)', type: 'EC' as const, fileUrl: '#', uploadDate: '2026-07-20', status: 'Verified' as const },
      { id: 'doc-3', title: 'GHMC Building Sanction Plan', type: 'Building Approval' as const, fileUrl: '#', uploadDate: '2026-07-21', status: 'Verified' as const },
    ],
  };

  const [checklist, setChecklist] = useState<LegalChecklist>(initialVerification.checklist);
  const [privateNotes, setPrivateNotes] = useState(initialVerification.privateNotes);
  const [publicSummary, setPublicSummary] = useState(initialVerification.publicSummary);
  const [status, setStatus] = useState(initialVerification.status);
  const [toastMsg, setToastMsg] = useState('');

  const toggleCheckitem = (key: keyof LegalChecklist) => {
    setChecklist((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleApprove = () => {
    setStatus('APPROVED');
    setProperties((prev) =>
      prev.map((p) => (p.id === property.id ? { ...p, status: 'APPROVED', verified: true } : p))
    );
    showToast('Legal Title Approved! Property status updated to APPROVED (Eligible for Admin publishing).');
  };

  const handleHold = () => {
    setStatus('HOLD');
    setProperties((prev) =>
      prev.map((p) => (p.id === property.id ? { ...p, status: 'HOLD' } : p))
    );
    showToast('Case placed on HOLD. Additional documents requested from owner.');
  };

  const handleReject = () => {
    setStatus('REJECTED');
    setProperties((prev) =>
      prev.map((p) => (p.id === property.id ? { ...p, status: 'REJECTED' } : p))
    );
    showToast('Legal title REJECTED due to title defects.');
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <Link href="/lawyer/properties" className="text-xs text-slate-500 hover:text-emerald-700 flex items-center gap-1 font-medium mb-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Assigned Cases
          </Link>
          <div className="flex items-center gap-3">
            <h2 className="font-serif text-2xl font-bold text-slate-900">{property.title}</h2>
            <StatusBadge status={status} />
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Owner: <strong className="text-slate-900">{property.ownerName}</strong> ({property.ownerPhone}) • Locality: {property.location.locality}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button onClick={handleApprove} className="bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs shadow-md">
            <CheckCircle2 className="w-4 h-4 mr-1.5" /> Approve Legal Title
          </Button>

          <Button variant="outline" onClick={handleHold} className="border-amber-400 text-amber-800 text-xs">
            Put On Hold
          </Button>

          <Button variant="danger" onClick={handleReject} className="text-xs">
            Reject Case
          </Button>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-700 text-white text-xs font-semibold shadow-md animate-fadeIn">
          {toastMsg}
        </div>
      )}

      {/* Main Workspace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* PRIVATE DOCUMENTS VIEWER */}
          <Card>
            <CardHeader className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <Lock className="w-4 h-4 text-emerald-700" /> Private Title Deeds & Legal Documents
              </CardTitle>
              <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-bold uppercase">
                Lawyer & Admin Only
              </span>
            </CardHeader>
            <CardContent className="space-y-3">
              {initialVerification.documents.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-emerald-700 shrink-0" />
                    <div>
                      <span className="font-bold text-slate-900 block">{doc.title}</span>
                      <span className="text-[10px] text-slate-500">Type: {doc.type} • Uploaded: {doc.uploadDate}</span>
                    </div>
                  </div>
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">
                    {doc.status}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* 7-POINT LEGAL CHECKLIST */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Scale className="w-5 h-5 text-emerald-700" /> Mandatory 7-Point Legal Audit Checklist
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { key: 'ownershipVerified', label: '1. Registered Ownership & Identity Verified' },
                { key: 'clearTitle', label: '2. 30-Year Clear Link Title Deed Audit' },
                { key: 'encumbranceFree', label: '3. Nil Encumbrance Certificate (EC 1994-2026)' },
                { key: 'taxPaidUpToDate', label: '4. Municipal Property Tax Receipts Paid Up to Date' },
                { key: 'govtApprovalsValid', label: '5. GHMC / HMDA Layout Sanction & Building Approval' },
                { key: 'reraCompliant', label: '6. RERA Registration & Statutory Compliance' },
                { key: 'noLitigationFound', label: '7. Zero Civil/Revenue Litigation Court Disputes Found' },
              ].map((item) => {
                const isChecked = checklist[item.key as keyof LegalChecklist];
                return (
                  <label
                    key={item.key}
                    onClick={() => toggleCheckitem(item.key as keyof LegalChecklist)}
                    className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer select-none text-xs font-semibold ${
                      isChecked
                        ? 'bg-emerald-50 text-emerald-950 border-emerald-300'
                        : 'bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                  >
                    <span>{item.label}</span>
                    <input
                      type="checkbox"
                      checked={isChecked}
                      readOnly
                      className="w-4 h-4 text-emerald-600 rounded cursor-pointer"
                    />
                  </label>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* ADVOCATE NOTES SIDEBAR */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Lock className="w-4 h-4 text-amber-600" /> Advocate Confidential Notes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Internal Remarks (Hidden from Customers)
                </label>
                <textarea
                  rows={4}
                  value={privateNotes}
                  onChange={(e) => setPrivateNotes(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800 focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Public Verification Statement
                </label>
                <textarea
                  rows={3}
                  value={publicSummary}
                  onChange={(e) => setPublicSummary(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800 focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <Button
                size="sm"
                onClick={() => showToast('Advocate notes & public verification statement saved.')}
                className="w-full bg-slate-900 text-white text-xs"
              >
                Save Legal Remarks
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
