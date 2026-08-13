import React from 'react';
import { cn } from '@/lib/utils';
import { PropertyStatus, LeadStatus, SiteVisitStatus } from '@/types';

interface StatusBadgeProps {
  status: PropertyStatus | LeadStatus | SiteVisitStatus | string;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className }) => {
  let styles = 'bg-slate-100 text-slate-700 border-slate-200';
  let label: string = status;

  switch (status) {
    // Property Workflow Statuses
    case 'SUBMITTED':
      styles = 'bg-amber-50 text-amber-700 border-amber-200/60';
      label = 'Submitted';
      break;
    case 'INSPECTION_SCHEDULED':
      styles = 'bg-blue-50 text-blue-700 border-blue-200/60';
      label = 'Inspection Scheduled';
      break;
    case 'INSPECTION_COMPLETED':
      styles = 'bg-indigo-50 text-indigo-700 border-indigo-200/60';
      label = 'Inspection Done';
      break;
    case 'DOCUMENTS_COLLECTED':
      styles = 'bg-sky-50 text-sky-700 border-sky-200/60';
      label = 'Docs Collected';
      break;
    case 'LAWYER_ASSIGNED':
      styles = 'bg-purple-50 text-purple-700 border-purple-200/60';
      label = 'Lawyer Assigned';
      break;
    case 'UNDER_VERIFICATION':
      styles = 'bg-violet-50 text-violet-700 border-violet-200/60 animate-pulse';
      label = 'Under Verification';
      break;
    case 'APPROVED':
      styles = 'bg-emerald-50 text-emerald-700 border-emerald-200/60';
      label = 'Legal Approved';
      break;
    case 'PUBLISHED':
      styles = 'bg-emerald-600 text-white border-emerald-600 shadow-sm font-semibold';
      label = 'Published & Verified';
      break;
    case 'REJECTED':
      styles = 'bg-rose-50 text-rose-700 border-rose-200/60';
      label = 'Rejected';
      break;
    case 'HOLD':
      styles = 'bg-orange-50 text-orange-700 border-orange-200/60';
      label = 'On Hold';
      break;
    case 'SOLD':
      styles = 'bg-slate-900 text-white border-slate-900 font-semibold';
      label = 'SOLD';
      break;

    // Lead Statuses
    case 'NEW':
      styles = 'bg-sky-50 text-sky-700 border-sky-200';
      label = 'New Lead';
      break;
    case 'ACCEPTED':
      styles = 'bg-blue-50 text-blue-700 border-blue-200';
      label = 'Accepted';
      break;
    case 'CONTACTED':
      styles = 'bg-indigo-50 text-indigo-700 border-indigo-200';
      label = 'Contacted';
      break;
    case 'SITE_VISIT_SCHEDULED':
    case 'Upcoming':
      styles = 'bg-amber-50 text-amber-800 border-amber-200 font-medium';
      label = status === 'Upcoming' ? 'Upcoming Visit' : 'Visit Scheduled';
      break;
    case 'SITE_VISIT_COMPLETED':
    case 'Completed':
      styles = 'bg-emerald-50 text-emerald-700 border-emerald-200';
      label = status === 'Completed' ? 'Visit Completed' : 'Visit Completed';
      break;
    case 'INTERESTED':
      styles = 'bg-teal-50 text-teal-700 border-teal-200';
      label = 'Interested';
      break;
    case 'NEGOTIATION':
      styles = 'bg-purple-50 text-purple-700 border-purple-200 font-semibold';
      label = 'In Negotiation';
      break;
    case 'AGREEMENT':
      styles = 'bg-indigo-600 text-white border-indigo-600 font-semibold';
      label = 'Agreement Ready';
      break;
    case 'DEAL_CLOSED':
      styles = 'bg-emerald-600 text-white border-emerald-600 font-bold';
      label = 'Deal Closed';
      break;
    case 'DEAL_LOST':
    case 'Cancelled':
      styles = 'bg-slate-100 text-slate-500 border-slate-200';
      label = status === 'Cancelled' ? 'Cancelled' : 'Deal Lost';
      break;
    default:
      label = status;
      break;
  }

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border tracking-wide',
        styles,
        className
      )}
    >
      {label}
    </span>
  );
};
