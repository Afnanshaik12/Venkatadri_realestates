import React from 'react';
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, className }) => (
  <nav className={cn('flex items-center gap-1 text-xs text-slate-500', className)}>
    <Link href="/" className="hover:text-orange-600 transition-colors">
      <Home className="w-3.5 h-3.5" />
    </Link>
    {items.map((item, i) => (
      <React.Fragment key={i}>
        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
        {item.href ? (
          <Link href={item.href} className="hover:text-orange-600 transition-colors font-medium">
            {item.label}
          </Link>
        ) : (
          <span className="text-slate-800 font-semibold">{item.label}</span>
        )}
      </React.Fragment>
    ))}
  </nav>
);
