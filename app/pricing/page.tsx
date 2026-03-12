import Link from 'next/link';

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center gap-2">
                <span className="text-2xl">🛡️</span>
                <span className="text-xl font-bold text-gray-900">ComplianceIQ</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">One OSHA violation costs more than a year of ComplianceIQ</h1>
            <p className="text-xl text-gray-600">Average serious violation penalty: $16,131. ComplianceIQ Pro: $348/year.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Free */}
            <div className="border border-gray-200 rounded-2xl p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-1">Free</h2>
              <p className="text-4xl font-extrabold text-gray-900 mb-1">$0</p>
              <p className="text-sm text-gray-500 mb-6">forever</p>
              <ul className="space-y-3 text-sm text-gray-600 mb-8">
                <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> Full compliance self-audit</li>
                <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> Compliance score (0–100)</li>
                <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> Risk exposure report</li>
                <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> Priority action plan</li>
                <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> 5 document generations</li>
                <li className="flex items-start gap-2"><span className="text-gray-300 mt-0.5">–</span><span className="text-gray-400"> Quarterly re-audit reminders</span></li>
                <li className="flex items-start gap-2"><span className="text-gray-300 mt-0.5">–</span><span className="text-gray-400"> Progress tracking</span></li>
              </ul>
              <Link href="/audit" className="block text-center border border-gray-300 text-gray-700 px-6 py-3 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors">
                Start Free Audit
              </Link>
            </div>

            {/* Pro */}
            <div className="border-2 border-red-600 rounded-2xl p-8 relative shadow-lg">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs px-4 py-1 rounded-full font-semibold">MOST POPULAR</div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">Pro</h2>
              <p className="text-4xl font-extrabold text-gray-900 mb-1">$29<span className="text-lg font-normal text-gray-500">/mo</span></p>
              <p className="text-sm text-gray-500 mb-6">billed monthly</p>
              <ul className="space-y-3 text-sm text-gray-600 mb-8">
                <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> Everything in Free</li>
                <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> <strong>Unlimited</strong> document generation</li>
                <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> Quarterly re-audit with reminders</li>
                <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> Score progress tracking over time</li>
                <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> Email alerts for regulation changes</li>
                <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> Print-ready PDF export</li>
                <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> Team sharing (up to 3 users)</li>
              </ul>
              <Link href="/auth/signup" className="block text-center bg-red-600 text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-red-700 transition-colors">
                Start 14-Day Free Trial
              </Link>
              <p className="text-xs text-gray-500 text-center mt-2">No credit card required</p>
            </div>

            {/* Consultant */}
            <div className="border border-gray-200 rounded-2xl p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-1">Consultant</h2>
              <p className="text-4xl font-extrabold text-gray-900 mb-1">$99<span className="text-lg font-normal text-gray-500">/mo</span></p>
              <p className="text-sm text-gray-500 mb-6">per seat</p>
              <ul className="space-y-3 text-sm text-gray-600 mb-8">
                <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> Everything in Pro</li>
                <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> <strong>Unlimited clients</strong></li>
                <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> Multi-client dashboard</li>
                <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> White-label reports (your branding)</li>
                <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> Bulk audit (CSV import)</li>
                <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> API access</li>
                <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> Priority support</li>
              </ul>
              <Link href="/auth/signup" className="block text-center border border-gray-300 text-gray-700 px-6 py-3 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors">
                Start Consultant Trial
              </Link>
            </div>
          </div>

          {/* Comparison */}
          <div className="bg-red-50 border border-red-200 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">What You&apos;d Pay Without ComplianceIQ</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">HR Compliance Consultant</p>
                <p className="text-3xl font-bold text-gray-900">$5,000–$15,000</p>
                <p className="text-xs text-gray-500">one-time audit</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">Employment Attorney</p>
                <p className="text-3xl font-bold text-gray-900">$300–$500/hr</p>
                <p className="text-xs text-gray-500">policy review</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">Average OSHA Penalty</p>
                <p className="text-3xl font-bold text-red-600">$16,131</p>
                <p className="text-xs text-gray-500">per serious violation</p>
              </div>
            </div>
            <div className="text-center mt-6 pt-6 border-t border-red-200">
              <p className="text-sm text-gray-600 mb-1">ComplianceIQ Pro (annual)</p>
              <p className="text-4xl font-extrabold text-red-600">$348</p>
              <p className="text-xs text-gray-500">unlimited audits, unlimited documents, unlimited peace of mind</p>
            </div>
          </div>

          {/* FAQ */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h3>
            <div className="space-y-6 max-w-3xl mx-auto">
              {[
                { q: 'Is ComplianceIQ legal advice?', a: 'No. ComplianceIQ provides compliance information and document templates based on published federal and state regulations. It is not legal advice. For legal questions specific to your situation, consult a qualified attorney.' },
                { q: 'How accurate are the compliance rules?', a: 'Our rules are based on current federal OSHA, FLSA, EEOC, and state-specific regulations with real statutory citations. We update rules when regulations change. However, compliance is complex and situation-specific — always verify with your state agency or legal counsel.' },
                { q: 'Can I use the generated documents as-is?', a: 'Our documents are professional templates that cover required elements per the cited regulations. You should customize them with your company-specific information (names, locations, procedures) and have them reviewed by legal counsel before implementation.' },
                { q: 'How often should I re-audit?', a: 'We recommend quarterly. Regulations change, employees join/leave, and your business evolves. Pro plans include quarterly reminders and score tracking so you can see improvement over time.' },
                { q: 'Is the Consultant plan right for me?', a: 'If you\'re an HR consultant, employment attorney, safety consultant, or insurance broker who serves multiple business clients, the Consultant plan lets you run audits for all your clients, generate white-label reports with your branding, and track their compliance progress.' },
              ].map(faq => (
                <details key={faq.q} className="border border-gray-200 rounded-lg overflow-hidden">
                  <summary className="px-6 py-4 cursor-pointer text-sm font-medium text-gray-900 hover:bg-gray-50">{faq.q}</summary>
                  <div className="px-6 pb-4 text-sm text-gray-600">{faq.a}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
