import { Lawyer } from '@/types';

export const MOCK_LAWYERS: Lawyer[] = [
  {
    id: 'lwr-201',
    name: 'Advocate Suresh Varma',
    email: 'suresh.varma@venkatadrilaw.in',
    phone: '+91 94401 55667',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    firmName: 'Varma & Associates Legal Consultancy',
    barCouncilNumber: 'TS/1049/2012',
    assignedCasesCount: 3,
    completedVerificationsCount: 42,
    avgVerificationDays: 3.5,
    status: 'Active',
  },
  {
    id: 'lwr-202',
    name: 'Advocate Ananya Deshmukh',
    email: 'ananya.deshmukh@venkatadrilaw.in',
    phone: '+91 93902 88990',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
    firmName: 'Apex Property Legal Advisors',
    barCouncilNumber: 'TS/2841/2015',
    assignedCasesCount: 2,
    completedVerificationsCount: 35,
    avgVerificationDays: 2.8,
    status: 'Active',
  },
];
