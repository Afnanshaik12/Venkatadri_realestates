import React from 'react';
import { cn } from '@/lib/utils';

export const Table: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => (
  <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
    <table className={cn('w-full text-sm', className)}>{children}</table>
  </div>
);

export const TableHeader: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <thead className="bg-slate-50 border-b border-slate-200">{children}</thead>
);

export const TableBody: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <tbody className="divide-y divide-slate-100">{children}</tbody>
);

export const TableRow: React.FC<{ children: React.ReactNode; className?: string; onClick?: () => void }> = ({
  children,
  className,
  onClick,
}) => (
  <tr
    onClick={onClick}
    className={cn('hover:bg-slate-50/80 transition-colors', onClick && 'cursor-pointer', className)}
  >
    {children}
  </tr>
);

export const TableHead: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => (
  <th
    className={cn(
      'px-4 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider',
      className
    )}
  >
    {children}
  </th>
);

export const TableCell: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => <td className={cn('px-4 py-3 text-slate-700', className)}>{children}</td>;
