'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { STATES, INDUSTRIES, CATEGORIES, COMPLIANCE_RULES, SEVERITY_WEIGHTS, getApplicableRules, calculateComplianceScore, estimateAnnualPenaltyExposure } from '@/lib/compliance-data';
import type { AuditContext, ComplianceRule } from '@/lib/compliance-data';

type Phase = 'profile' | 'questions' | 'results';

function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">🛡️</span>
              <span className="text-xl font-bold text-gray-900">ComplianceIQ</span>
            </Link>
          </div>
          <div className="flex items-center">
            <span className="text-sm text-gray-500">Self-Audit Assessment</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

function ProfileStep({ onComplete }: { onComplete: (ctx: AuditContext) => void }) {
  const [state, setState] = useState('CA');
  const [employees, setEmployees] = useState('25');
  const [industry, setIndustry] = useState('');
  const [hasRemoteWorkers, setHasRemoteWorkers] = useState(false);
  const [handlesChemicals, setHandlesChemicals] = useState(false);
  const [hasMinors, setHasMinors] = useState(false);

  const submit = () => {
    if (!state || !employees || !industry) return;
    onComplete({
      state,
      employees: parseInt(employees),
      industry,
      hasRemoteWorkers,
      servesFood: industry === 'Restaurant / Food Service',
      handlesChemicals: handlesChemicals || ['Construction', 'Manufacturing', 'Cleaning / Janitorial', 'Auto Repair / Dealership'].includes(industry),
      hasMinors,
    });
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Tell us about your business</h1>
        <p className="text-gray-600">We&apos;ll only ask about regulations that apply to your specific situation.</p>
      </div>
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
            <select value={state} onChange={e => setState(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500">
              <option value="">Select...</option>
              {STATES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Number of Employees</label>
            <input type="number" min="1" value={employees} onChange={e => setEmployees(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
          <select value={industry} onChange={e => setIndustry(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500">
            <option value="">Select industry...</option>
            {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
          </select>
        </div>
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">Additional Details</label>
          {[
            { label: 'We have remote / hybrid workers', checked: hasRemoteWorkers, set: setHasRemoteWorkers },
            { label: 'We handle chemicals or hazardous materials', checked: handlesChemicals, set: setHandlesChemicals },
            { label: 'We employ workers under 18', checked: hasMinors, set: setHasMinors },
          ].map(item => (
            <label key={item.label} className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={item.checked} onChange={e => item.set(e.target.checked)} className="w-4 h-4 rounded border-gray-300 text-red-600 focus:ring-red-500" />
              <span className="text-sm text-gray-700">{item.label}</span>
            </label>
          ))}
        </div>
        <button onClick={submit} disabled={!state || !employees || !industry} className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:opacity-50">
          Start Compliance Audit →
        </button>
      </div>
    </div>
  );
}

function QuestionsStep({ rules, onComplete }: { rules: ComplianceRule[]; onComplete: (answers: Record<string, boolean>) => void }) {
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [currentIdx, setCurrentIdx] = useState(0);

  const categories = useMemo(() => {
    const cats: Record<string, ComplianceRule[]> = {};
    for (const rule of rules) {
      if (!cats[rule.category]) cats[rule.category] = [];
      cats[rule.category].push(rule);
    }
    return cats;
  }, [rules]);

  const flatRules = rules;
  const progress = Object.keys(answers).length / flatRules.length * 100;
  const allAnswered = Object.keys(answers).length === flatRules.length;
  const current = flatRules[currentIdx];

  const answer = (value: boolean) => {
    setAnswers(prev => ({ ...prev, [current.id]: value }));
    if (currentIdx < flatRules.length - 1) {
      setCurrentIdx(currentIdx + 1);
    }
  };

  const severityColors: Record<string, string> = {
    critical: 'bg-red-100 text-red-700 border-red-200',
    high: 'bg-amber-100 text-amber-700 border-amber-200',
    medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    low: 'bg-blue-100 text-blue-700 border-blue-200',
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>{Object.keys(answers).length} of {flatRules.length} answered</span>
          <span>{Math.round(progress)}% complete</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-red-600 h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      {/* Current Question */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-2xl">{CATEGORIES[current.category]?.icon}</span>
          <span className="text-sm font-medium text-gray-500">{CATEGORIES[current.category]?.label}</span>
          <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${severityColors[current.severity]}`}>
            {current.severity}
          </span>
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-3">{current.title}</h2>
        <p className="text-gray-600 mb-2">{current.description}</p>
        <p className="text-xs text-gray-400 mb-6">📖 {current.citation}</p>
        
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <p className="text-sm font-medium text-gray-800">{current.question}</p>
        </div>

        <div className="flex gap-4">
          <button onClick={() => answer(true)} className={`flex-1 py-3 rounded-lg font-semibold text-sm border-2 transition-colors ${answers[current.id] === true ? 'bg-green-600 text-white border-green-600' : 'bg-white text-green-700 border-green-300 hover:bg-green-50'}`}>
            ✓ Yes, we do this
          </button>
          <button onClick={() => answer(false)} className={`flex-1 py-3 rounded-lg font-semibold text-sm border-2 transition-colors ${answers[current.id] === false ? 'bg-red-600 text-white border-red-600' : 'bg-white text-red-700 border-red-300 hover:bg-red-50'}`}>
            ✗ No / Not sure
          </button>
        </div>

        {current.penalty && answers[current.id] === false && (
          <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-3">
            <p className="text-sm text-red-700"><strong>⚠️ Penalty exposure:</strong> {current.penalty}</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <button onClick={() => setCurrentIdx(Math.max(0, currentIdx - 1))} disabled={currentIdx === 0} className="text-sm text-gray-500 hover:text-gray-700 disabled:opacity-30">
          ← Previous
        </button>
        <div className="flex gap-1">
          {flatRules.map((r, i) => (
            <button key={r.id} onClick={() => setCurrentIdx(i)} className={`w-2.5 h-2.5 rounded-full transition-colors ${i === currentIdx ? 'bg-red-600' : answers[r.id] === true ? 'bg-green-400' : answers[r.id] === false ? 'bg-red-400' : 'bg-gray-300'}`} />
          ))}
        </div>
        {currentIdx < flatRules.length - 1 ? (
          <button onClick={() => setCurrentIdx(currentIdx + 1)} className="text-sm text-gray-500 hover:text-gray-700">
            Next →
          </button>
        ) : (
          <button onClick={() => allAnswered && onComplete(answers)} disabled={!allAnswered} className="text-sm bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 disabled:opacity-50">
            See Results →
          </button>
        )}
      </div>
    </div>
  );
}

function ResultsStep({ ctx, rules, answers }: { ctx: AuditContext; rules: ComplianceRule[]; answers: Record<string, boolean> }) {
  const score = calculateComplianceScore(answers, rules);
  const failedRules = rules.filter(r => answers[r.id] === false);
  const passedRules = rules.filter(r => answers[r.id] === true);
  const exposure = estimateAnnualPenaltyExposure(failedRules);

  const scoreColor = score >= 80 ? 'text-green-600' : score >= 60 ? 'text-amber-600' : score >= 40 ? 'text-orange-600' : 'text-red-600';
  const scoreLabel = score >= 80 ? 'Strong' : score >= 60 ? 'Moderate Risk' : score >= 40 ? 'High Risk' : 'Critical Risk';
  const scoreBg = score >= 80 ? 'bg-green-50 border-green-200' : score >= 60 ? 'bg-amber-50 border-amber-200' : score >= 40 ? 'bg-orange-50 border-orange-200' : 'bg-red-50 border-red-200';

  // Group failures by category
  const failedByCategory: Record<string, ComplianceRule[]> = {};
  for (const rule of failedRules) {
    if (!failedByCategory[rule.category]) failedByCategory[rule.category] = [];
    failedByCategory[rule.category].push(rule);
  }

  // Sort failures by severity
  const severityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
  const sortedFailed = [...failedRules].sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);

  const [showDocument, setShowDocument] = useState<string | null>(null);

  const printReport = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Score Card */}
      <div className={`rounded-2xl border-2 p-8 mb-8 ${scoreBg}`}>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Your Compliance Scorecard</h1>
            <p className="text-gray-600">{ctx.industry} • {ctx.employees} employees • {ctx.state}</p>
          </div>
          <div className="text-center">
            <div className={`text-6xl font-extrabold ${scoreColor}`}>{score}</div>
            <div className={`text-sm font-semibold ${scoreColor}`}>{scoreLabel}</div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-white/80 rounded-lg p-3 text-center">
            <p className="text-xl font-bold text-gray-900">{rules.length}</p>
            <p className="text-xs text-gray-500">Requirements Checked</p>
          </div>
          <div className="bg-white/80 rounded-lg p-3 text-center">
            <p className="text-xl font-bold text-green-600">{passedRules.length}</p>
            <p className="text-xs text-gray-500">Passing</p>
          </div>
          <div className="bg-white/80 rounded-lg p-3 text-center">
            <p className="text-xl font-bold text-red-600">{failedRules.length}</p>
            <p className="text-xs text-gray-500">Violations Found</p>
          </div>
          <div className="bg-white/80 rounded-lg p-3 text-center">
            <p className="text-xl font-bold text-red-700">${exposure.toLocaleString()}</p>
            <p className="text-xs text-gray-500">Penalty Exposure</p>
          </div>
        </div>
      </div>

      {/* Action Plan */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">🎯 Priority Action Plan</h2>
          <button onClick={printReport} className="text-sm bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors print:hidden">
            🖨️ Print Report
          </button>
        </div>
        <p className="text-sm text-gray-600 mb-6">Fix these in order — critical violations first, then high, then medium.</p>

        <div className="space-y-4">
          {sortedFailed.map((rule, i) => {
            const severityStyles: Record<string, string> = {
              critical: 'border-l-red-600 bg-red-50',
              high: 'border-l-amber-500 bg-amber-50',
              medium: 'border-l-yellow-500 bg-yellow-50',
              low: 'border-l-blue-500 bg-blue-50',
            };
            return (
              <div key={rule.id} className={`border-l-4 rounded-r-lg p-4 ${severityStyles[rule.severity]}`}>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-gray-400">#{i + 1}</span>
                      <span className="text-sm font-semibold text-gray-900">{rule.title}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${rule.severity === 'critical' ? 'bg-red-200 text-red-800' : rule.severity === 'high' ? 'bg-amber-200 text-amber-800' : rule.severity === 'medium' ? 'bg-yellow-200 text-yellow-800' : 'bg-blue-200 text-blue-800'}`}>
                        {rule.severity}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 mb-1">✅ <strong>Fix:</strong> {rule.fixDescription}</p>
                    <p className="text-xs text-gray-500">⚠️ Penalty: {rule.penalty}</p>
                    <p className="text-xs text-gray-400">📖 {rule.citation}</p>
                  </div>
                  {rule.documentType && (
                    <button onClick={() => setShowDocument(showDocument === rule.id ? null : rule.id)} className="shrink-0 text-xs bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors print:hidden">
                      📄 Generate {rule.documentType}
                    </button>
                  )}
                </div>
                {showDocument === rule.id && rule.documentType && (
                  <DocumentPreview rule={rule} ctx={ctx} />
                )}
              </div>
            );
          })}
        </div>

        {failedRules.length === 0 && (
          <div className="text-center py-8">
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="text-xl font-bold text-green-700 mb-2">Excellent Compliance!</h3>
            <p className="text-gray-600">You passed all applicable requirements. Re-audit quarterly to stay on track.</p>
          </div>
        )}
      </div>

      {/* Category Breakdown */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">📊 Category Breakdown</h2>
        <div className="space-y-4">
          {Object.entries(CATEGORIES).map(([key, cat]) => {
            const catRules = rules.filter(r => r.category === key);
            if (catRules.length === 0) return null;
            const catPassed = catRules.filter(r => answers[r.id] === true).length;
            const catPct = Math.round((catPassed / catRules.length) * 100);
            const barColor = catPct >= 80 ? 'bg-green-500' : catPct >= 60 ? 'bg-amber-500' : catPct >= 40 ? 'bg-orange-500' : 'bg-red-500';
            return (
              <div key={key}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-gray-700">{cat.icon} {cat.label}</span>
                  <span className="text-sm text-gray-500">{catPassed}/{catRules.length} passing ({catPct}%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className={`h-2 rounded-full transition-all duration-500 ${barColor}`} style={{ width: `${catPct}%` }}></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Passing Items */}
      <details className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
        <summary className="cursor-pointer text-xl font-bold text-gray-900">✅ Passing Items ({passedRules.length})</summary>
        <div className="mt-4 space-y-2">
          {passedRules.map(rule => (
            <div key={rule.id} className="flex items-center gap-2 text-sm text-gray-600">
              <span className="text-green-500">✓</span>
              <span>{rule.title}</span>
              <span className="text-xs text-gray-400">({CATEGORIES[rule.category]?.label})</span>
            </div>
          ))}
        </div>
      </details>

      {/* CTA */}
      <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center print:hidden">
        <h3 className="text-xl font-bold text-gray-900 mb-2">Track Your Progress</h3>
        <p className="text-gray-600 mb-4">Save your audit, get quarterly reminders to re-assess, and watch your score improve.</p>
        <Link href="/auth/signup" className="inline-block bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors">
          Create Free Account
        </Link>
      </div>
    </div>
  );
}

function DocumentPreview({ rule, ctx }: { rule: ComplianceRule; ctx: AuditContext }) {
  const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  const docs: Record<string, string> = {
    'Anti-Harassment Policy': `
WORKPLACE ANTI-HARASSMENT AND ANTI-DISCRIMINATION POLICY
=========================================================
[Company Name] | ${ctx.state} | Effective: ${today}

1. POLICY STATEMENT
This company is committed to maintaining a workplace free from harassment and discrimination based on race, color, religion, sex (including pregnancy, sexual orientation, and gender identity), national origin, age, disability, genetic information, veteran status, or any other protected class under federal, state, or local law.

2. SCOPE
This policy applies to all employees, contractors, vendors, clients, and visitors in all company locations and work-related events.

3. PROHIBITED CONDUCT
• Sexual harassment (quid pro quo and hostile environment)
• Verbal harassment (slurs, epithets, derogatory comments)
• Physical harassment (unwanted touching, blocking movement)
• Visual harassment (offensive images, gestures, emails)
• Retaliation against anyone who reports harassment or participates in an investigation

4. REPORTING PROCEDURE
Any employee who experiences or witnesses harassment should report it to:
• Their direct supervisor (unless the supervisor is the subject of the complaint)
• Human Resources
• [Designated compliance officer]
Reports may be made verbally or in writing. Anonymous reports will be accepted and investigated.

5. INVESTIGATION PROCESS
All complaints will be investigated promptly, thoroughly, and impartially. The investigation will include interviews with the complainant, the accused, and any witnesses. Confidentiality will be maintained to the extent possible.

6. CORRECTIVE ACTION
Violations of this policy will result in disciplinary action up to and including termination. Corrective action will be proportional to the severity of the offense.

7. NON-RETALIATION
Retaliation against anyone who reports harassment, files a complaint, or participates in an investigation is strictly prohibited and will result in disciplinary action.

8. TRAINING
${ctx.state === 'CA' ? 'Per Cal. Gov. Code § 12950.1, all supervisors will receive 2 hours of harassment prevention training, and all other employees 1 hour, within 6 months of hire and every 2 years thereafter.' : ctx.state === 'NY' ? 'Per NY Labor Law § 201-g, all employees will receive annual interactive anti-harassment training.' : 'All employees will receive anti-harassment training at hire and annually thereafter.'}

9. ACKNOWLEDGMENT
I acknowledge that I have received, read, and understood this Anti-Harassment Policy.

Employee Signature: _________________________  Date: ___________
Employee Name (Print): _________________________

Statutory basis: Title VII of the Civil Rights Act of 1964; ${ctx.state === 'CA' ? 'California Fair Employment and Housing Act (FEHA), Cal. Gov. Code § 12940' : ctx.state === 'NY' ? 'New York State Human Rights Law, NY Exec. Law § 296' : 'applicable state anti-discrimination statutes'}.
    `,
    'Emergency Action Plan': `
EMERGENCY ACTION PLAN
=====================
[Company Name] | ${ctx.state} | Effective: ${today}
Per OSHA 29 CFR 1910.38

1. PURPOSE
This plan establishes procedures to protect employees during workplace emergencies including fires, severe weather, chemical spills, medical emergencies, and other threats.

2. EMERGENCY COORDINATOR
Name: [_________________________]
Phone: [_________________________]
Alternate: [_________________________]

3. EMERGENCY REPORTING
• Call 911 for all life-threatening emergencies
• Activate fire alarm for fire/smoke
• Notify Emergency Coordinator for non-life-threatening incidents

4. EVACUATION PROCEDURES
• PRIMARY EXIT: [_________________________]
• SECONDARY EXIT: [_________________________]
• ASSEMBLY POINT: [_________________________]
• Evacuation monitors for each area:
  - [Area 1]: [Name]
  - [Area 2]: [Name]
  - [Area 3]: [Name]

5. EMPLOYEE ACCOUNTABILITY
• Department supervisors will take headcount at assembly point
• Report missing persons to Emergency Coordinator immediately
• Do NOT re-enter building until "all clear" is given

6. MEDICAL EMERGENCIES
• First aid kit locations: [_________________________]
• AED location: [_________________________]
• Trained first responders: [_________________________]

7. SEVERE WEATHER
• Shelter-in-place location: [_________________________]
• Monitor weather alerts via: [_________________________]

8. TRAINING
All employees will be trained on this plan at hire and annually thereafter. Evacuation drills will be conducted [quarterly/semi-annually].

Regulatory basis: 29 CFR 1910.38 (Emergency Action Plans)
    `,
    'Hazard Communication Program': `
HAZARD COMMUNICATION PROGRAM
=============================
[Company Name] | ${ctx.state} | Effective: ${today}
Per OSHA 29 CFR 1910.1200 (GHS-Aligned)

1. PURPOSE
This written program ensures all employees are informed about chemical hazards in the workplace through proper labeling, Safety Data Sheets (SDS), and training.

2. PROGRAM ADMINISTRATOR
Name: [_________________________]
Phone: [_________________________]

3. CHEMICAL INVENTORY
A complete list of all hazardous chemicals in the workplace is maintained at:
Location: [_________________________]
Updated: [frequency — at least annually]

4. SAFETY DATA SHEETS (SDS)
• SDS for all hazardous chemicals are maintained at: [_________________________]
• SDS are accessible to all employees during all shifts
• New SDS are obtained before any new chemical is introduced
• SDS are maintained in the 16-section GHS format

5. CONTAINER LABELING
All containers must display:
• Product identifier (matching SDS)
• Signal word (Danger or Warning)
• Hazard statement(s)
• Pictogram(s)
• Precautionary statement(s)
• Supplier identification

Secondary/workplace containers must be labeled with product name and hazard warnings unless the employee uses and empties the container in one shift.

6. EMPLOYEE TRAINING
All employees who may be exposed to hazardous chemicals will receive training:
• At time of initial assignment
• When a new chemical hazard is introduced
• Training covers:
  - Location of written HazCom program and SDS
  - How to read SDS and labels
  - Physical and health hazards of chemicals in work area
  - Protective measures (PPE, ventilation, work practices)
  - Emergency procedures for spills and exposure

7. NON-ROUTINE TASKS
Before performing non-routine tasks involving chemical exposure:
• Supervisor will inform employees of hazards
• Specific precautions and PPE will be provided
• SDS for involved chemicals will be reviewed

8. CONTRACTORS
Contractors working on-site will be informed of:
• Chemicals they may encounter
• Location of SDS
• Labeling system in use
• Emergency procedures

Regulatory basis: 29 CFR 1910.1200 (Hazard Communication Standard)
    `,
    'Worker Classification Checklist': `
WORKER CLASSIFICATION ANALYSIS
================================
[Company Name] | ${ctx.state} | Date: ${today}

IRS 20-FACTOR TEST + ${['CA', 'NJ', 'MA'].includes(ctx.state) ? 'ABC TEST' : 'DOL ECONOMIC REALITY TEST'}

Worker Name: _________________________
Engagement Start Date: _________________________

IRS 20-FACTOR BEHAVIORAL & FINANCIAL CONTROL TEST
(Answer each question. More "Yes" answers → more likely an EMPLOYEE)

BEHAVIORAL CONTROL:
□ 1. Do you provide instructions on when, where, and how to work?
□ 2. Do you provide training on how to do the job?
□ 3. Do you set the worker's schedule or hours?
□ 4. Do you require the worker to perform services personally?
□ 5. Do you hire, supervise, or pay assistants for the worker?

FINANCIAL CONTROL:
□ 6. Do you reimburse the worker's business expenses?
□ 7. Do you provide tools, equipment, or materials?
□ 8. Does the worker have a significant investment in their own equipment?
□ 9. Can the worker realize a profit or loss from the engagement?
□ 10. Does the worker provide services to other businesses?

RELATIONSHIP TYPE:
□ 11. Is there a written contract specifying independent contractor status?
□ 12. Do you provide employee-type benefits (insurance, pension, vacation)?
□ 13. Is the relationship expected to be permanent or indefinite?
□ 14. Are the worker's services a key aspect of your regular business?

${['CA', 'NJ', 'MA'].includes(ctx.state) ? `
${ctx.state} ABC TEST (All three must be met for IC status):
A. □ The worker is free from the control and direction of the hiring entity
B. □ The worker performs work outside the usual course of the hiring entity's business
C. □ The worker is customarily engaged in an independently established trade or occupation

⚠️ Under the ABC test, the HIRING ENTITY bears the burden of proof.
Failure to meet ALL THREE prongs = the worker is an EMPLOYEE.
` : ''}

CLASSIFICATION DETERMINATION:
□ Employee  □ Independent Contractor

Determination made by: _________________________
Date: ___________

⚠️ MISCLASSIFICATION PENALTIES:
• IRS: $50/unfiled W-2 + 1.5% of wages + 40% of FICA not withheld
• ${ctx.state === 'CA' ? 'California: $5,000-$25,000 per willful violation (Lab. Code § 226.8)' : ctx.state === 'NY' ? 'New York: $5,000 first offense, $25,000 repeat (Lab. Law § 861-f)' : 'State penalties vary — consult state DOL'}
• Plus: back wages, overtime, benefits, and worker's comp premiums

Statutory basis: IRS Rev. Rul. 87-41; 29 CFR 795 (DOL); ${ctx.state === 'CA' ? 'Cal. Lab. Code § 2750.3 (AB 5)' : 'state employment statutes'}
    `,
    'PPE Hazard Assessment': `
PERSONAL PROTECTIVE EQUIPMENT HAZARD ASSESSMENT
=================================================
[Company Name] | ${ctx.state} | Date: ${today}
Per OSHA 29 CFR 1910.132

WORKPLACE ASSESSED: _________________________
ASSESSED BY: _________________________

HAZARD IDENTIFICATION BY WORK AREA:

Area/Task: _________________________
□ Impact hazards (flying objects, falling tools)
□ Penetration hazards (sharp objects, nails)
□ Compression hazards (roll-over, pinching)
□ Chemical hazards (splashes, fumes, vapors)
□ Temperature hazards (heat, cold, burns)
□ Harmful dust/particles
□ Light/radiation hazards (welding, UV, lasers)
□ Noise hazards (>85 dBA TWA)
□ Electrical hazards
□ Fall hazards

PPE REQUIREMENTS BY HAZARD:

| Body Part | Hazard | Required PPE | Standard |
|-----------|--------|-------------|----------|
| Head | Impact | Hard hat, Type I/II | ANSI Z89.1 |
| Eyes | Splash/Impact | Safety glasses/goggles | ANSI Z87.1 |
| Face | Splash | Face shield | ANSI Z87.1 |
| Hands | Chemical | Chemical-resistant gloves | ANSI/ISEA 105 |
| Feet | Impact/Puncture | Safety-toe boots | ASTM F2413 |
| Hearing | Noise >85 dBA | Earplugs/muffs | ANSI S3.19 |
| Respiratory | Dust/Fumes | Respirator (see 1910.134) | NIOSH-approved |
| Body | Chemical | Coveralls/apron | As specified |

CERTIFICATION:
I certify that a workplace hazard assessment has been performed for the above work area(s) on the date indicated.

Assessor Signature: _________________________
Date: ___________

Regulatory basis: 29 CFR 1910.132(d) — Hazard Assessment and Equipment Selection
    `,
    'I-9 Compliance Checklist': `
I-9 EMPLOYMENT VERIFICATION COMPLIANCE CHECKLIST
===================================================
[Company Name] | ${ctx.state} | Effective: ${today}
Per 8 USC § 1324a; 8 CFR 274a.2

SECTION 1 — EMPLOYEE RESPONSIBILITIES (Day 1 of Employment):
□ Employee completes Section 1 on or before first day of work
□ All fields completed (no blanks)
□ Employee signs and dates

SECTION 2 — EMPLOYER RESPONSIBILITIES (Within 3 business days of hire):
□ Examine original document(s) from List A, or List B + List C
□ Documents appear genuine and relate to the employee
□ Record document information in Section 2
□ Sign and date Section 2

ACCEPTABLE DOCUMENTS:
List A (Identity + Work Authorization):
• U.S. Passport or Passport Card
• Permanent Resident Card (Form I-551)
• Employment Authorization Document (Form I-766)

List B (Identity Only):          List C (Work Authorization Only):
• Driver's license                • Social Security card (unrestricted)
• State-issued ID card           • Birth certificate
• School ID with photo           • Unexpired EAD

REVERIFICATION (Section 3):
□ Track expiration dates for work authorization documents
□ Reverify BEFORE expiration date
□ Do NOT reverify: U.S. citizens, permanent residents, or List B documents

STORAGE REQUIREMENTS:
□ I-9 forms stored separately from personnel files
□ Retain for 3 years from date of hire OR 1 year after termination (whichever is LATER)
□ Forms available for inspection within 3 business days of request

COMMON VIOLATIONS TO AVOID:
✗ Do NOT specify which documents an employee must present
✗ Do NOT reject documents that reasonably appear genuine
✗ Do NOT require more documents than the minimum required
✗ Do NOT require E-Verify before Section 2 is complete (if applicable)
✗ Do NOT photocopy documents unless you do so for ALL employees

PENALTIES:
• Paperwork violations: $281–$2,789 per form
• Knowingly hiring unauthorized: $698–$27,894 per worker
• Document fraud: $548–$5,484 per document

Statutory basis: 8 USC § 1324a (INA § 274A); 8 CFR 274a.2
    `,
  };

  // Generate a generic document if specific one not found
  const content = docs[rule.documentType!] || `
${(rule.documentType || '').toUpperCase()}
${'='.repeat((rule.documentType || '').length)}
[Company Name] | ${ctx.state} | Effective: ${today}

PURPOSE
This document addresses compliance with: ${rule.title}

REGULATORY BASIS
${rule.citation}

REQUIREMENTS
${rule.description}

ACTION ITEMS
${rule.fixDescription}

PENALTY FOR NON-COMPLIANCE
${rule.penalty}

RESPONSIBLE PARTY: _________________________
REVIEW DATE: _________________________

Signature: _________________________  Date: ___________
  `;

  return (
    <div className="mt-4 border border-gray-300 rounded-lg overflow-hidden print:hidden">
      <div className="bg-gray-100 px-4 py-2 flex justify-between items-center">
        <span className="text-sm font-medium text-gray-700">📄 {rule.documentType}</span>
        <button onClick={() => {
          const blob = new Blob([content.trim()], { type: 'text/plain' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${(rule.documentType || 'document').replace(/\s+/g, '-').toLowerCase()}.txt`;
          a.click();
          URL.revokeObjectURL(url);
        }} className="text-xs bg-white border border-gray-300 text-gray-600 px-3 py-1 rounded hover:bg-gray-50">
          ⬇️ Download
        </button>
      </div>
      <pre className="p-4 text-xs text-gray-700 bg-white overflow-x-auto whitespace-pre-wrap max-h-96 overflow-y-auto font-mono leading-relaxed">
        {content.trim()}
      </pre>
    </div>
  );
}

export default function AuditPage() {
  const [phase, setPhase] = useState<Phase>('profile');
  const [ctx, setCtx] = useState<AuditContext | null>(null);
  const [rules, setRules] = useState<ComplianceRule[]>([]);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});

  const handleProfile = (context: AuditContext) => {
    setCtx(context);
    const applicable = getApplicableRules(context);
    setRules(applicable);
    setPhase('questions');
  };

  const handleAnswers = (ans: Record<string, boolean>) => {
    setAnswers(ans);
    setPhase('results');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="py-12 px-4">
        {phase === 'profile' && <ProfileStep onComplete={handleProfile} />}
        {phase === 'questions' && <QuestionsStep rules={rules} onComplete={handleAnswers} />}
        {phase === 'results' && ctx && <ResultsStep ctx={ctx} rules={rules} answers={answers} />}
      </div>
    </div>
  );
}
