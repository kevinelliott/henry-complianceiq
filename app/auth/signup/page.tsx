'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [company, setCompany] = useState('');
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <span className="text-3xl">🛡️</span>
            <span className="text-2xl font-bold text-gray-900">ComplianceIQ</span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Start your free compliance audit</h1>
          <p className="text-sm text-gray-600 mt-1">No credit card required. See your risks in 5 minutes.</p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
              <input type="text" value={company} onChange={e => setCompany(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500" placeholder="Your Company" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500" placeholder="you@company.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500" placeholder="8+ characters" />
            </div>
            <button className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors">Create Account & Start Audit</button>
          </div>
          <p className="text-sm text-gray-600 text-center mt-4">Already have an account? <Link href="/auth/login" className="text-red-600 font-medium hover:text-red-700">Log in</Link></p>
        </div>
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">By signing up, you agree to our Terms of Service. ComplianceIQ provides compliance information and document templates, not legal advice.</p>
        </div>
      </div>
    </div>
  );
}
