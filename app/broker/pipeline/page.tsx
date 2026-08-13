'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { StatusBadge } from '@/components/ui/status-badge';
import { useAppState } from '@/context/state-context';
import { Kanban, ArrowRight } from 'lucide-react';

export default function BrokerPipelinePage() {
  const { leads } = useAppState();

  const stages = [
    { id: 'NEW', title: 'New Leads', color: 'border-t-sky-500' },
    { id: 'CONTACTED', title: 'Contacted', color: 'border-t-indigo-500' },
    { id: 'SITE_VISIT_SCHEDULED', title: 'Visit Scheduled', color: 'border-t-amber-500' },
    { id: 'NEGOTIATION', title: 'Negotiation', color: 'border-t-purple-500' },
    { id: 'AGREEMENT', title: 'Agreement Ready', color: 'border-t-teal-500' },
    { id: 'DEAL_CLOSED', title: 'Deal Closed 🎉', color: 'border-t-emerald-500' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Kanban className="w-6 h-6 text-orange-600" />
          Interactive Sales Pipeline Kanban
        </h2>
        <p className="text-sm text-slate-500 mt-1">Track deal movement from inquiry to final agreement and closed sale.</p>
      </div>

      {/* Kanban Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 overflow-x-auto pb-4">
        {stages.map((stage) => {
          const stageLeads = leads.filter((l) => l.status === stage.id);
          return (
            <div key={stage.id} className="space-y-3 min-w-[200px]">
              <div className={`bg-white p-3 rounded-xl border border-slate-200 ${stage.color} border-t-4 shadow-xs flex items-center justify-between`}>
                <span className="font-bold text-xs text-slate-900">{stage.title}</span>
                <span className="text-[10px] font-bold bg-slate-100 px-2 py-0.5 rounded text-slate-600">
                  {stageLeads.length}
                </span>
              </div>

              <div className="space-y-2">
                {stageLeads.map((lead) => (
                  <Card key={lead.id} className="p-3.5 space-y-2 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-900 truncate">{lead.customerName}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 line-clamp-1">{lead.propertyTitle}</p>
                    <span className="text-xs font-bold text-orange-600 block">{lead.budget}</span>
                  </Card>
                ))}

                {stageLeads.length === 0 && (
                  <div className="p-4 rounded-xl border border-dashed border-slate-200 text-center text-[11px] text-slate-400">
                    No active deals
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
