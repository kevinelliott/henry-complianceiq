'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DemoPage() {
  const router = useRouter();
  
  useEffect(() => {
    // Redirect to audit with demo flag
    router.push('/audit');
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="text-4xl mb-4">🛡️</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Loading Demo...</h1>
        <p className="text-gray-600">Starting a sample compliance audit for a 25-employee construction company in California.</p>
      </div>
    </div>
  );
}
