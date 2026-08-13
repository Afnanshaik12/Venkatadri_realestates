'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileSearch,
  Building,
  ClipboardCheck,
  UserCheck,
  Scale,
  Users,
  CalendarCheck,
  Kanban,
  Coins,
  Contact,
  BarChart3,
  Bell,
  Settings,
  Compass,
  ArrowLeft,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const AdminSidebar = () => {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Property Requests', href: '/admin/property-requests', icon: FileSearch, badge: '2' },
    { name: 'Property Management', href: '/admin/properties', icon: Building },
    { name: 'Inspections', href: '/admin/inspections', icon: ClipboardCheck },
    { name: 'Broker Management', href: '/admin/brokers', icon: UserCheck },
    { name: 'Lawyer Management', href: '/admin/lawyers', icon: Scale },
    { name: 'Customer Leads', href: '/admin/leads', icon: Users },
    { name: 'Site Visits', href: '/admin/site-visits', icon: CalendarCheck },
    { name: 'Sales Pipeline', href: '/admin/sales', icon: Kanban },
    { name: 'Commissions', href: '/admin/commissions', icon: Coins },
    { name: 'Customers', href: '/admin/customers', icon: Contact },
    { name: 'Reports & Analytics', href: '/admin/reports', icon: BarChart3 },
    { name: 'Notifications', href: '/admin/notifications', icon: Bell, badge: '3' },
    { name: 'Settings', href: '/admin/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-[#0B192C] text-slate-200 border-r border-slate-800 flex flex-col h-screen sticky top-0 shrink-0 select-none">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-md">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <span className="font-serif font-bold text-lg text-white block leading-none">
              VENKATADRI
            </span>
            <span className="text-[10px] tracking-widest text-amber-400 font-semibold uppercase block mt-1">
              Admin Portal
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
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
                  ? 'bg-orange-600 text-white shadow-sm font-semibold'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              )}
            >
              <div className="flex items-center gap-3">
                <Icon className={cn('w-4 h-4', isActive ? 'text-white' : 'text-slate-400')} />
                <span>{item.name}</span>
              </div>
              {item.badge && (
                <span
                  className={cn(
                    'px-1.5 py-0.5 rounded-full text-[10px] font-bold',
                    isActive ? 'bg-white text-orange-600' : 'bg-slate-800 text-amber-400 border border-slate-700'
                  )}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer Switcher */}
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
