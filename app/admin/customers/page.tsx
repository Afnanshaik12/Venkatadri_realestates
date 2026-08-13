'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Contact, Mail, Phone } from 'lucide-react';
import { MOCK_CUSTOMERS } from '@/mock';

export default function AdminCustomersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Contact className="w-6 h-6 text-indigo-600" /> Customer Management Directory
        </h2>
        <p className="text-sm text-slate-500 mt-1">Registered buyers, investors, and saved wishlist properties.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_CUSTOMERS.map((cust) => (
          <Card key={cust.id} className="p-6">
            <h3 className="font-bold text-slate-900 text-base">{cust.name}</h3>
            <div className="mt-2 text-xs text-slate-600 space-y-1">
              <p className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-slate-400" /> {cust.phone}</p>
              <p className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-slate-400" /> {cust.email}</p>
              <p><strong>Registered:</strong> {cust.registeredAt}</p>
              <p><strong>Saved Wishlist Items:</strong> {cust.savedProperties.length} properties</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
