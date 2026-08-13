'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Settings, ShieldCheck, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Settings className="w-6 h-6 text-slate-700" /> Platform & Security Settings
        </h2>
        <p className="text-sm text-slate-500 mt-1">Configure legal audit rules, RERA compliance requirements, and commission split ratios.</p>
      </div>

      <Card className="p-6 space-y-4 max-w-xl">
        <h3 className="font-bold text-slate-900 text-sm">Commission Split Rules</h3>
        <div className="space-y-3 text-xs">
          <div>
            <label className="block text-slate-500 mb-1">Company Standard Commission (%)</label>
            <input type="number" defaultValue="2.0" className="w-full p-2 bg-slate-50 border border-slate-300 rounded" />
          </div>
          <div>
            <label className="block text-slate-500 mb-1">Broker Payout Share (%)</label>
            <input type="number" defaultValue="1.0" className="w-full p-2 bg-slate-50 border border-slate-300 rounded" />
          </div>
          <Button size="sm" className="bg-orange-600 text-white">Save Settings</Button>
        </div>
      </Card>
    </div>
  );
}
