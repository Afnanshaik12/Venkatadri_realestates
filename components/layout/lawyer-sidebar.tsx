'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileCheck,
  ShieldAlert,
  FileSpreadsheet,
  Bell,
  User,
  Compass,
  ArrowLeft,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const LawyerSidebar = () => {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', href: '/lawyer/dashboard', icon: LayoutDashboard },
    { name: 'Assigned Cases', href: '/lawyer/properties', icon: FileCheck, badge: '2' },
    { name: 'Legal Verification Workspace', href: '/lawyer/verification/prop-001', icon: ShieldAlert },
    { name: 'Verification Reports', href: '/lawyer/reports', icon: FileSpreadsheet },
    { name: 'Notifications', href: '/lawyer/notifications', icon: Bell, badge: '1' },
    { name: 'Profile', href: '/lawyer/profile', icon: User },
  ];

  return (
    <aside className="w-64 bg-[#091528] text-slate-200 border-r border-slate-800 flex flex-col h-screen sticky top-0 shrink-0 select-none">
      <div className="p-5 border-b border-slate-800 flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white shadow-md">
          <Compass className="w-5 h-5" />
        </div>
        <div>
          <span className="font-serif font-bold text-lg text-white block leading-none">
            VENKATADRI
          </span>
          <span className="text-[10px] tracking-widest text-emerald-400 font-semibold uppercase block mt-1">
            Lawyer Legal Portal
          </span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all duration-150',
                isActive
                  ? 'bg-emerald-600 text-white shadow-sm font-semibold'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              )}
            >
              <div className="flex items-center gap-3">
                <Icon className={cn('w-4 h-4', isActive ? 'text-white' : 'text-slate-400')} />
                <span>{item.name}</span>
              </div>
              {item.badge && (
                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800 bg-[#070E1C]">
        <Link
          href="/"
          className="flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Exit to Customer Website
        </Link>
      </div>
    </aside>
  );
};
