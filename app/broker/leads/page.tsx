'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import { MOCK_LEADS, MOCK_SALES, MOCK_COMMISSIONS } from '@/mock';
import { Users, Phone, MessageCircle, Calendar, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { LeadStatus } from '@/types';

export default function BrokerLeadsPage() {
  const [leads, setLeads] = useState(MOCK_LEADS);
  const [toastMsg, setToastMsg] = useState('');

  const handleUpdateStatus = (leadId: string, newStatus: LeadStatus) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, status: newStatus } : l))
    );

    if (newStatus === 'DEAL_CLOSED') {
      const targetLead = leads.find((l) => l.id === leadId);
      if (targetLead) {
        MOCK_SALES.unshift({
          id: `sale-${Math.floor(100 + Math.random() * 900)}`,
          propertyId: targetLead.propertyId,
          propertyTitle: targetLead.propertyTitle,
          customerName: targetLead.customerName,
          customerPhone: targetLead.customerPhone,
          brokerId: 'brk-101',
          brokerName: 'Rajesh Sharma',
          finalSalePrice: 145000000,
          displayPrice: targetLead.propertyPrice,
          saleDate: new Date().toISOString().split('T')[0],
          status: 'Confirmed',
        });

        MOCK_COMMISSIONS.unshift({
          id: `comm-${Math.floor(1000 + Math.random() * 9000)}`,
          saleId: `sale-${Date.now()}`,
          propertyId: targetLead.propertyId,
          propertyTitle: targetLead.propertyTitle,
          brokerId: 'brk-101',
          brokerName: 'Rajesh Sharma',
          salePrice: 145000000,
          companyCommissionPct: 2.0,
          companyCommissionAmount: 2900000,
          brokerCommissionPct: 1.0,
          brokerCommissionAmount: 1450000,
          paymentStatus: 'Approved',
          payoutDate: new Date().toISOString().split('T')[0],
        });
      }
    }

    showToast(`Lead status updated to ${newStatus.replace(/_/g, ' ')}`);
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Users className="w-6 h-6 text-sky-600" /> Customer Buyer Leads Engine
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Accept buyer inquiries, schedule site visits, advance negotiations, and close sales.
          </p>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold shadow-md animate-fadeIn">
          {toastMsg}
        </div>
      )}

      <div className="space-y-4">
        {leads.map((lead) => (
          <Card key={lead.id} className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <StatusBadge status={lead.status} />
                  <span className="text-xs font-mono text-slate-400">LEAD ID: {lead.id.toUpperCase()}</span>
                  <span className="text-xs text-slate-500">• Created: {lead.createdAt}</span>
                </div>

                <h3 className="font-bold text-slate-900 text-lg">{lead.customerName}</h3>
                <p className="text-xs text-slate-600">
                  Target Property: <strong className="text-slate-900">{lead.propertyTitle}</strong> ({lead.propertyPrice})
                </p>

                <div className="p-3 bg-slate-50 rounded-lg text-xs text-slate-600 space-y-1 max-w-xl">
                  <p><strong>Mobile:</strong> {lead.customerPhone} {lead.customerEmail && `• ${lead.customerEmail}`}</p>
                  <p><strong>Budget Range:</strong> {lead.budget}</p>
                  {lead.preferredVisitDate && <p><strong>Preferred Visit:</strong> {lead.preferredVisitDate} at {lead.preferredTime}</p>}
                  {lead.notes && <p><strong>Notes:</strong> {lead.notes}</p>}
                </div>
              </div>

              {/* Lead Actions */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col gap-2.5 shrink-0 min-w-[240px]">
                <span className="text-[11px] font-bold uppercase text-slate-500 tracking-wider">
                  Lead Status Control
                </span>

                <div className="flex gap-2">
                  <a
                    href={`https://api.whatsapp.com/send?phone=${encodeURIComponent(lead.customerPhone)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button size="sm" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs">
                      <MessageCircle className="w-3.5 h-3.5 mr-1" /> WhatsApp
                    </Button>
                  </a>
                  <a href={`tel:${lead.customerPhone}`} className="flex-1">
                    <Button size="sm" variant="outline" className="w-full text-xs">
                      <Phone className="w-3.5 h-3.5 mr-1" /> Call
                    </Button>
                  </a>
                </div>

                <select
                  value={lead.status}
                  onChange={(e) => handleUpdateStatus(lead.id, e.target.value as LeadStatus)}
                  className="w-full px-2.5 py-2 text-xs bg-white border border-slate-300 rounded-lg font-semibold"
                >
                  <option value="NEW">Status: New Lead</option>
                  <option value="ACCEPTED">Status: Accepted</option>
                  <option value="CONTACTED">Status: Contacted</option>
                  <option value="SITE_VISIT_SCHEDULED">Status: Visit Scheduled</option>
                  <option value="SITE_VISIT_COMPLETED">Status: Visit Completed</option>
                  <option value="INTERESTED">Status: Interested</option>
                  <option value="NEGOTIATION">Status: In Negotiation</option>
                  <option value="AGREEMENT">Status: Agreement Ready</option>
                  <option value="DEAL_CLOSED">Status: DEAL CLOSED 🎉</option>
                  <option value="DEAL_LOST">Status: Deal Lost</option>
                </select>

                {lead.status !== 'DEAL_CLOSED' && (
                  <Button
                    size="sm"
                    onClick={() => handleUpdateStatus(lead.id, 'DEAL_CLOSED')}
                    className="bg-slate-900 hover:bg-slate-950 text-white text-xs font-bold py-2"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-400" /> Close Deal & Claim Commission
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
