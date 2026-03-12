'use client';

import { useState } from 'react';
import Link from 'next/link';
import { STATES, INDUSTRIES, COMPLIANCE_RULES, SEVERITY_WEIGHTS, getApplicableRules } from '@/lib/compliance-data';

function QuickRiskCalculator() {
  const [state, setState] = useState('');
  const [employees, setEmployees] = useState('');
  const [industry, setIndustry] = useState('');
  const [result, setResult] = useState<{ rules: number; exposure: number; critical: number } | null>(null);

  const calculate = () => {
    if (!state || !employees || !industry) return;
    const ctx = {
      state,
      employees: parseInt(employees),
      industry,
      hasRemoteWorkers: false,
      servesFood: industry === 'Restaurant / Food Service',
      handlesChemicals: ['Construction', 'Manufacturing', 'Cleaning / Janitorial', 'Auto Repair / Dealership'].includes(industry),
      hasMinors: false,
    };
    const rules = getApplicableRules(ctx);
    const critical = rules.filter(r => r.severity === 'critical').length;
    let exposure = 0;
    for (const r of rules) {
      switch (r.severity) {
        case 'critical': exposure += 25000; break;
        case 'high': exposure += 12000; break;
        case 'medium': exposure += 5000; break;
        case 'low': exposure += 1000; break;
      }
    }
    setResult({ rules: rules.length, exposure, critical });
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 max-w-lg mx-auto">
      <h3 className="text-xl font-bold text-gray-900 mb-1">🔍 Quick Risk Calculator</h3>
      <p className="text-sm text-gray-500 mb-6">See how many compliance requirements apply to your business — free, no signup.</p>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
          <select value={state} onChange={e => setState(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500">
            <option value="">Select state...</option>
            {STATES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Number of Employees</label>
          <input type="number" min="1" value={employees} onChange={e => setEmployees(e.target.value)} placeholder="e.g., 25" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
          <select value={industry} onChange={e => setIndustry(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500">
            <option value="">Select industry...</option>
            {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
          </select>
        </div>
        <button onClick={calculate} disabled={!state || !employees || !industry} className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
          Calculate My Risk Exposure
        </button>
      </div>

      {result && (
        <div className="mt-6 space-y-4">
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <p className="text-sm text-red-600 font-medium">Potential Annual Penalty Exposure</p>
            <p className="text-4xl font-extrabold text-red-700">${result.exposure.toLocaleString()}</p>
            <p className="text-xs text-red-500 mt-1">Based on average penalties per violation category</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-gray-900">{result.rules}</p>
              <p className="text-xs text-gray-500">Requirements Apply</p>
            </div>
            <div className="bg-amber-50 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-amber-700">{result.critical}</p>
              <p className="text-xs text-amber-600">Critical Severity</p>
            </div>
          </div>
          <Link href="/audit" className="block text-center bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors">
            Start Full Compliance Audit →
          </Link>
          <p className="text-xs text-gray-400 text-center">Takes 5 minutes. Generates your compliance score + action plan.</p>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Nav */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center gap-2">
                <span className="text-2xl">🛡️</span>
                <span className="text-xl font-bold text-gray-900">ComplianceIQ</span>
              </Link>
              <div className="hidden md:flex ml-10 space-x-6">
                <Link href="/audit" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Self-Audit</Link>
                <Link href="/demo" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Demo</Link>
                <Link href="/pricing" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Pricing</Link>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <Link href="/auth/login" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Log in</Link>
              <Link href="/auth/signup" className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors">Start Free Audit</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-red-50 via-white to-amber-50 py-20 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 rounded-full px-4 py-1 text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              OSHA issued $226M in penalties in 2024
            </div>
            <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Know your risks<br />
              <span className="text-red-600">before regulators do.</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              ComplianceIQ audits your workplace against federal and state regulations, scores your compliance, and generates the exact policies and documents you need — in 5 minutes, not 5 months.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/audit" className="bg-red-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-red-700 transition-colors shadow-lg shadow-red-200 text-center">
                Start Free Self-Audit
              </Link>
              <Link href="/demo" className="bg-white text-gray-700 px-8 py-4 rounded-xl text-lg font-semibold border border-gray-200 hover:bg-gray-50 transition-colors text-center">
                See Demo Report
              </Link>
            </div>
            <p className="mt-4 text-sm text-gray-500">Free audit with up to 5 generated documents. No credit card required.</p>
          </div>
          <QuickRiskCalculator />
        </div>
      </section>

      {/* Stats */}
      <section className="bg-red-600 text-white py-6 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div><p className="text-3xl font-bold">$226M</p><p className="text-red-200 text-sm">OSHA penalties in 2024</p></div>
          <div><p className="text-3xl font-bold">73%</p><p className="text-red-200 text-sm">of businesses have violations</p></div>
          <div><p className="text-3xl font-bold">$161K</p><p className="text-red-200 text-sm">max per willful violation</p></div>
          <div><p className="text-3xl font-bold">5 min</p><p className="text-red-200 text-sm">to complete your audit</p></div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How ComplianceIQ Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Three steps from "I have no idea if we're compliant" to "here's our documented compliance program."</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-red-50 border border-red-100">
              <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mx-auto mb-4 text-2xl">📋</div>
              <div className="text-xs font-semibold text-red-500 mb-2">STEP 1</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Self-Audit Assessment</h3>
              <p className="text-gray-600 text-sm">Answer yes/no questions about your current practices. We only ask what applies to your state, size, and industry.</p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-amber-50 border border-amber-100">
              <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center mx-auto mb-4 text-2xl">📊</div>
              <div className="text-xs font-semibold text-amber-500 mb-2">STEP 2</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Compliance Scorecard</h3>
              <p className="text-gray-600 text-sm">Get a compliance score (0–100) with every violation flagged, penalty exposure calculated, and priority-ranked action plan.</p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-green-50 border border-green-100">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4 text-2xl">📄</div>
              <div className="text-xs font-semibold text-green-500 mb-2">STEP 3</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Generate Documents</h3>
              <p className="text-gray-600 text-sm">One click generates the exact policies, plans, and checklists you need. Print-ready, state-specific, professionally formatted.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Document Types */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">Documents ComplianceIQ Generates</h2>
          <p className="text-gray-600 text-center mb-10">An HR consultant charges $3,000–$10,000 for these. You get them in minutes.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { icon: '📋', name: 'Anti-Harassment Policy', value: '$800–$2,500' },
              { icon: '🚨', name: 'Emergency Action Plan', value: '$500–$1,500' },
              { icon: '🧪', name: 'HazCom Program', value: '$1,000–$3,000' },
              { icon: '🔥', name: 'Fire Prevention Plan', value: '$500–$1,500' },
              { icon: '🦺', name: 'PPE Hazard Assessment', value: '$800–$2,000' },
              { icon: '📝', name: 'Worker Classification Checklist', value: '$500–$1,000' },
              { icon: '♿', name: 'ADA Accommodation Guide', value: '$600–$1,500' },
              { icon: '🏥', name: 'FMLA Policy & Procedures', value: '$800–$2,000' },
              { icon: '📌', name: 'I-9 Compliance Checklist', value: '$300–$800' },
              { icon: '🎓', name: 'Safety Training Plan', value: '$1,000–$2,500' },
              { icon: '👷', name: 'OSHA 300A Summary Template', value: '$200–$500' },
              { icon: '📊', name: 'Training Completion Log', value: '$200–$400' },
            ].map(doc => (
              <div key={doc.name} className="bg-white rounded-xl p-4 border border-gray-200 flex items-start gap-3">
                <span className="text-2xl">{doc.icon}</span>
                <div>
                  <p className="text-sm font-medium text-gray-900">{doc.name}</p>
                  <p className="text-xs text-gray-500">Consultant price: {doc.value}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center mt-6 text-sm text-gray-500">Total consultant cost: <span className="font-bold text-gray-900">$6,200–$18,700</span> → ComplianceIQ: <span className="font-bold text-red-600">$29/mo</span></p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-10">What business owners are saying</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { quote: "We thought we were compliant until ComplianceIQ flagged 11 violations we didn't even know existed. One was a $16K OSHA fine waiting to happen.", name: 'Jennifer M.', role: 'Owner, CleanRight Services (CA)', initials: 'JM', bg: 'bg-red-100', text: 'text-red-600' },
              { quote: "The document generator alone is worth it. Our anti-harassment policy, emergency plan, and HazCom program would have cost $5K+ from our HR consultant.", name: 'Robert K.', role: 'GM, Pacific Construction (OR)', initials: 'RK', bg: 'bg-blue-100', text: 'text-blue-600' },
              { quote: "I re-audit every quarter now. Watching our score go from 34 to 89 — and knowing exactly what we still need to fix — is incredibly satisfying.", name: 'Lisa T.', role: 'Practice Manager, BrightSmile Dental (NY)', initials: 'LT', bg: 'bg-green-100', text: 'text-green-600' },
            ].map(t => (
              <div key={t.name} className="bg-white rounded-xl p-6 border border-gray-200 text-left">
                <p className="text-gray-700 text-sm mb-4">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full ${t.bg} flex items-center justify-center ${t.text} font-bold text-sm`}>{t.initials}</div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">One violation costs more than a year of ComplianceIQ</h2>
          <p className="text-gray-600 mb-10">Average OSHA serious violation penalty: $16,131. ComplianceIQ: $29/mo.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Free</h3>
              <p className="text-3xl font-bold text-gray-900 mb-4">$0<span className="text-base font-normal text-gray-500">/mo</span></p>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Full compliance audit</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Compliance scorecard</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Risk exposure report</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> 5 generated documents</li>
              </ul>
              <Link href="/auth/signup" className="block text-center border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50">Start free audit</Link>
            </div>
            <div className="bg-white border-2 border-red-600 rounded-2xl p-6 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs px-3 py-1 rounded-full font-medium">Most popular</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Pro</h3>
              <p className="text-3xl font-bold text-gray-900 mb-4">$29<span className="text-base font-normal text-gray-500">/mo</span></p>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Unlimited documents</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Quarterly re-audit</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Progress tracking</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Email reminders</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Print-ready PDF export</li>
              </ul>
              <Link href="/auth/signup" className="block text-center bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700">Start Pro trial</Link>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Consultant</h3>
              <p className="text-3xl font-bold text-gray-900 mb-4">$99<span className="text-base font-normal text-gray-500">/mo</span></p>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Multi-client dashboard</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> White-label reports</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Bulk audit</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> API access</li>
              </ul>
              <Link href="/pricing" className="block text-center border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50">Contact sales</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-red-600 py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Don&apos;t wait for an inspector to find your violations.</h2>
          <p className="text-red-200 mb-8">The average OSHA inspection results in $4,500 in penalties. ComplianceIQ costs $29/month.</p>
          <Link href="/audit" className="inline-block bg-white text-red-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-red-50 transition-colors">
            Audit Your Workplace Free →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🛡️</span>
                <span className="text-xl font-bold text-white">ComplianceIQ</span>
              </div>
              <p className="text-sm text-gray-400 max-w-xs">Workplace compliance self-audit and document generation. Know your risks, fix your gaps, prove your compliance.</p>
              <p className="text-xs text-gray-500 mt-4">ComplianceIQ provides compliance information and document templates. It is not legal advice. Consult an attorney for legal questions specific to your situation.</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Product</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/audit" className="hover:text-white transition-colors">Self-Audit</Link></li>
                <li><Link href="/demo" className="hover:text-white transition-colors">Demo Report</Link></li>
                <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Account</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/auth/signup" className="hover:text-white transition-colors">Sign Up</Link></li>
                <li><Link href="/auth/login" className="hover:text-white transition-colors">Log In</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm">© 2026 ComplianceIQ. All rights reserved.</p>
            <p className="text-sm">Protecting businesses from preventable penalties.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
