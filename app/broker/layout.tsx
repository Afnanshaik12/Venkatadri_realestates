import React from 'react';
import { BrokerSidebar } from '@/components/layout/broker-sidebar';

export default function BrokerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-100 font-sans">
      <BrokerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-40 shadow-xs">
          <h1 className="text-sm font-semibold text-slate-800 uppercase tracking-wider">
            Venkatadri Broker Network — Rajesh Sharma
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-xs px-2.5 py-1 rounded-full bg-orange-50 text-orange-700 font-medium border border-orange-200">
              Licensed Broker (RERA-TS-2023-8849)
            </span>
            <div className="w-8 h-8 rounded-full bg-orange-600 text-white flex items-center justify-center font-bold text-xs">
              RS
            </div>
          </div>
        </header>
        <main className="p-8 flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
