'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LawyerVerificationIndexPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/lawyer/verification/prop-001');
  }, [router]);

  return (
    <div className="p-8 text-center text-sm text-slate-500">
      Loading Legal Verification Workspace...
    </div>
  );
}
