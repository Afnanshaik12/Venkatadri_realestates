import React from 'react';
import { LawyerSidebar } from '@/components/layout/lawyer-sidebar';

export default function LawyerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-100 font-sans">
      <LawyerSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-40 shadow-xs">
          <h1 className="text-sm font-semibold text-slate-800 uppercase tracking-wider">
            Legal Title Verification Portal — Advocate Suresh Varma
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-medium border border-emerald-200">
              Senior Panel Advocate (TS/1049/2012)
            </span>
            <div className="w-8 h-8 rounded-full bg-emerald-700 text-white flex items-center justify-center font-bold text-xs">
              SV
            </div>
          </div>
        </header>
        <main className="p-8 flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
