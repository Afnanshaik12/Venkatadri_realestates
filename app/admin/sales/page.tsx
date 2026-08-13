'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Kanban, Coins, CheckCircle2 } from 'lucide-react';
import { MOCK_SALES, MOCK_COMMISSIONS } from '@/mock';

export default function AdminSalesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Kanban className="w-6 h-6 text-emerald-600" /> Closed Sales & Transactions
        </h2>
        <p className="text-sm text-slate-500 mt-1">Confirmed property deals, agreement archives, and commission distributions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_SALES.map((sale) => (
          <Card key={sale.id} className="p-6 border-l-4 border-l-emerald-600">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
              <span className="font-bold text-slate-900 text-base">{sale.propertyTitle}</span>
              <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded">
                {sale.status}
              </span>
            </div>
            <div className="text-xs space-y-1.5 text-slate-600">
              <p><strong>Buyer:</strong> {sale.customerName} ({sale.customerPhone})</p>
              <p><strong>Broker:</strong> {sale.brokerName}</p>
              <p><strong>Final Sale Price:</strong> <strong className="text-slate-900 text-sm">{sale.displayPrice}</strong></p>
              <p><strong>Closed Date:</strong> {sale.saleDate}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
