// Real compliance requirements with actual penalties and statutory citations

export interface ComplianceRule {
  id: string;
  category: 'osha' | 'wage-hour' | 'anti-discrimination' | 'leave' | 'safety' | 'documentation' | 'training' | 'posting';
  title: string;
  description: string;
  question: string;
  applies: (ctx: AuditContext) => boolean;
  severity: 'critical' | 'high' | 'medium' | 'low';
  penalty: string;
  citation: string;
  fixDescription: string;
  documentType?: string; // if this rule has a generated document
}

export interface AuditContext {
  state: string;
  employees: number;
  industry: string;
  hasRemoteWorkers: boolean;
  servesFood: boolean;
  handlesChemicals: boolean;
  hasMinors: boolean;
}

export const STATES = [
  'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA',
  'KS','KY','LA','ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ',
  'NM','NY','NC','ND','OH','OK','OR','PA','RI','SC','SD','TN','TX','UT','VT',
  'VA','WA','WV','WI','WY','DC'
];

export const INDUSTRIES = [
  'Construction',
  'Manufacturing',
  'Healthcare',
  'Restaurant / Food Service',
  'Retail',
  'Professional Services',
  'Technology',
  'Transportation / Logistics',
  'Real Estate',
  'Education',
  'Agriculture',
  'Hospitality / Hotels',
  'Auto Repair / Dealership',
  'Cleaning / Janitorial',
  'Landscaping',
  'Other',
];

export const CATEGORIES: Record<string, { label: string; icon: string; color: string }> = {
  'osha': { label: 'OSHA / Workplace Safety', icon: '🦺', color: 'red' },
  'wage-hour': { label: 'Wage & Hour', icon: '💰', color: 'amber' },
  'anti-discrimination': { label: 'Anti-Discrimination / EEO', icon: '⚖️', color: 'purple' },
  'leave': { label: 'Leave & Benefits', icon: '🏖️', color: 'blue' },
  'safety': { label: 'Industry Safety', icon: '🔒', color: 'orange' },
  'documentation': { label: 'Documentation & Records', icon: '📋', color: 'green' },
  'training': { label: 'Required Training', icon: '🎓', color: 'indigo' },
  'posting': { label: 'Required Postings', icon: '📌', color: 'teal' },
};

export const COMPLIANCE_RULES: ComplianceRule[] = [
  // === OSHA / WORKPLACE SAFETY ===
  {
    id: 'osha-300-log',
    category: 'osha',
    title: 'OSHA 300 Log',
    description: 'Employers with 11+ employees must maintain OSHA Form 300 (Log of Work-Related Injuries and Illnesses) and post the 300A Summary annually from Feb 1–Apr 30.',
    question: 'Do you maintain an OSHA 300 Log and post the annual 300A Summary?',
    applies: (ctx) => ctx.employees >= 11,
    severity: 'critical',
    penalty: 'Up to $16,131 per violation (OSHA serious); $161,323 for willful/repeat',
    citation: '29 CFR 1904.5–1904.32 (OSHA Recordkeeping)',
    fixDescription: 'Set up OSHA Form 300 log. Record all workplace injuries/illnesses. Post 300A Summary Feb 1–Apr 30.',
    documentType: 'OSHA 300A Annual Summary Template',
  },
  {
    id: 'osha-hazcom',
    category: 'osha',
    title: 'Hazard Communication (HazCom)',
    description: 'All employers with hazardous chemicals must have a written HazCom program, maintain Safety Data Sheets (SDS), and train employees. GHS-aligned labeling required.',
    question: 'Do you have a written Hazard Communication program with Safety Data Sheets accessible to all employees?',
    applies: (ctx) => ctx.handlesChemicals || ['Construction', 'Manufacturing', 'Cleaning / Janitorial', 'Auto Repair / Dealership', 'Agriculture'].includes(ctx.industry),
    severity: 'critical',
    penalty: 'Up to $16,131 per serious violation; most-cited OSHA standard',
    citation: '29 CFR 1910.1200 (HazCom Standard / GHS)',
    fixDescription: 'Create written HazCom program. Collect SDS for all chemicals. Label all containers. Train all exposed employees.',
    documentType: 'Hazard Communication Program',
  },
  {
    id: 'osha-emergency-plan',
    category: 'osha',
    title: 'Emergency Action Plan',
    description: 'Employers with 11+ employees must have a written Emergency Action Plan covering evacuation routes, procedures, and emergency contacts.',
    question: 'Do you have a written Emergency Action Plan with evacuation routes and procedures?',
    applies: (ctx) => ctx.employees >= 11,
    severity: 'high',
    penalty: 'Up to $16,131 per violation',
    citation: '29 CFR 1910.38 (Emergency Action Plans)',
    fixDescription: 'Create written Emergency Action Plan with evacuation routes, assembly points, procedures, and responsible personnel. Post and train annually.',
    documentType: 'Emergency Action Plan',
  },
  {
    id: 'osha-fire-prevention',
    category: 'osha',
    title: 'Fire Prevention Plan',
    description: 'Required for workplaces with fire hazards. Must include fire hazard identification, handling procedures, and maintenance of fire protection equipment.',
    question: 'Do you have a written Fire Prevention Plan?',
    applies: (ctx) => ctx.employees >= 11,
    severity: 'high',
    penalty: 'Up to $16,131 per violation',
    citation: '29 CFR 1910.39 (Fire Prevention Plans)',
    fixDescription: 'Create Fire Prevention Plan identifying workplace fire hazards, proper handling/storage of flammable materials, and fire equipment maintenance schedule.',
    documentType: 'Fire Prevention Plan',
  },
  {
    id: 'osha-ppe',
    category: 'safety',
    title: 'Personal Protective Equipment (PPE)',
    description: 'Employers must assess workplace hazards, provide PPE at no cost, and train employees on proper use, care, and limitations.',
    question: 'Have you completed a PPE hazard assessment and provided required PPE to all employees?',
    applies: (ctx) => ['Construction', 'Manufacturing', 'Healthcare', 'Cleaning / Janitorial', 'Auto Repair / Dealership', 'Agriculture', 'Landscaping'].includes(ctx.industry),
    severity: 'high',
    penalty: 'Up to $16,131 per serious violation',
    citation: '29 CFR 1910.132–138 (PPE Standards)',
    fixDescription: 'Conduct workplace hazard assessment. Document findings. Provide appropriate PPE. Train all employees on use and maintenance.',
    documentType: 'PPE Hazard Assessment',
  },
  
  // === WAGE & HOUR ===
  {
    id: 'flsa-overtime',
    category: 'wage-hour',
    title: 'Overtime Pay Compliance',
    description: 'Non-exempt employees must receive 1.5x regular pay for hours over 40/week. California also requires daily overtime after 8 hours.',
    question: 'Do you pay non-exempt employees 1.5x for all overtime hours (and daily OT if in California)?',
    applies: () => true,
    severity: 'critical',
    penalty: 'Back wages + equal amount in liquidated damages + attorney fees. DOL civil penalty up to $2,374 per violation.',
    citation: '29 USC § 207 (FLSA); Cal. Lab. Code § 510',
    fixDescription: 'Audit all employee classifications. Ensure non-exempt employees receive 1.5x for hours over 40/week. In CA: also for hours over 8/day and 2x over 12/day.',
  },
  {
    id: 'flsa-classification',
    category: 'wage-hour',
    title: 'Employee vs. Contractor Classification',
    description: 'Misclassifying employees as independent contractors violates FLSA, IRS rules, and state laws. The IRS 20-factor test and DOL economic reality test apply.',
    question: 'Have you verified that all independent contractors meet classification tests (IRS 20-factor, DOL economic reality, state ABC test)?',
    applies: () => true,
    severity: 'critical',
    penalty: 'Back taxes + 100% penalty + state fines ($5K-$25K per worker in CA). IRS penalty: $50/W-2 not filed + 1.5% of wages + 40% of FICA.',
    citation: 'IRS Rev. Rul. 87-41 (20-Factor); 29 CFR 795 (DOL); Cal. Lab. Code § 2750.3 (ABC Test)',
    fixDescription: 'Review all contractor relationships. Apply IRS 20-factor test. For CA/NJ/MA: apply ABC test. Reclassify anyone who fails. File corrected 1099s/W-2s.',
    documentType: 'Worker Classification Checklist',
  },
  {
    id: 'flsa-minimum-wage',
    category: 'wage-hour',
    title: 'Minimum Wage Compliance',
    description: 'Federal minimum wage is $7.25/hr but 30+ states have higher minimums. Employers must pay the highest applicable rate (federal, state, or local).',
    question: 'Do you pay at least the applicable minimum wage (federal, state, AND local — whichever is highest)?',
    applies: () => true,
    severity: 'critical',
    penalty: 'Back wages + liquidated damages (2x). Willful violations: up to $11,524 per employee.',
    citation: '29 USC § 206 (FLSA); state minimum wage statutes vary',
    fixDescription: 'Check your state and city minimum wage rates. Compare to what you pay. Adjust any rates below the highest applicable minimum. Document the comparison.',
  },
  {
    id: 'meal-break',
    category: 'wage-hour',
    title: 'Meal & Rest Break Requirements',
    description: 'Many states require meal breaks (typically 30 min for 5+ hour shifts) and rest breaks (10 min per 4 hours in CA). Federal FLSA has no break requirement but break time rules apply.',
    question: 'Do you provide required meal and rest breaks per your state law?',
    applies: (ctx) => ['CA','CO','CT','DE','IL','KY','ME','MA','MN','NE','NV','NH','NY','ND','OR','RI','TN','VT','WA','WV','WI'].includes(ctx.state),
    severity: 'high',
    penalty: 'CA: 1 hour premium pay per missed break per day. Other states: $500-$10,000 per violation.',
    citation: 'Cal. Lab. Code § 512 (CA); varies by state',
    fixDescription: 'Post break schedule. Ensure 30-min meal break before 5th hour. In CA: also 10-min rest break per 4 hours. Document all waivers in writing.',
  },
  {
    id: 'child-labor',
    category: 'wage-hour',
    title: 'Child Labor Compliance',
    description: 'Workers under 18 face restrictions on hours, times of day, and types of work. Permits often required. Varies significantly by state.',
    question: 'Do you comply with all federal and state child labor restrictions (hours, work types, permits)?',
    applies: (ctx) => ctx.hasMinors,
    severity: 'critical',
    penalty: 'Up to $15,138 per minor per violation. Criminal penalties for willful violations.',
    citation: '29 USC § 212 (FLSA Child Labor); 29 CFR Part 570',
    fixDescription: 'Obtain work permits for all minors. Post maximum hours by age. Restrict hazardous occupations. Maintain separate time records for minor employees.',
    documentType: 'Minor Employment Compliance Sheet',
  },
  
  // === ANTI-DISCRIMINATION / EEO ===
  {
    id: 'anti-harassment-policy',
    category: 'anti-discrimination',
    title: 'Anti-Harassment / Anti-Discrimination Policy',
    description: 'All employers should have a written anti-harassment policy. Many states require it (CA: 5+ employees, NY: all employers, IL: all employers).',
    question: 'Do you have a written anti-harassment and anti-discrimination policy distributed to all employees?',
    applies: () => true,
    severity: 'high',
    penalty: 'Lack of policy can increase damages in harassment lawsuits. EEOC compensatory damages up to $300K for 500+ employees.',
    citation: 'Title VII, 42 USC § 2000e; Cal. Gov. Code § 12950.1; NY Labor Law § 201-g',
    fixDescription: 'Create comprehensive anti-harassment policy. Include reporting procedures, investigation process, non-retaliation pledge. Distribute to all employees. Get signed acknowledgments.',
    documentType: 'Anti-Harassment Policy',
  },
  {
    id: 'eeo-posting',
    category: 'posting',
    title: 'EEO "Know Your Rights" Poster',
    description: 'All employers with 15+ employees must display the "Know Your Rights: Workplace Discrimination is Illegal" poster (updated 2023).',
    question: 'Do you display the current EEOC "Know Your Rights" poster in a visible location?',
    applies: (ctx) => ctx.employees >= 15,
    severity: 'medium',
    penalty: 'Up to $659 per violation',
    citation: '29 CFR 1601.30 (EEOC Posting Requirement)',
    fixDescription: 'Download and print the current "Know Your Rights" poster from eeoc.gov. Post in a conspicuous location accessible to all employees and applicants.',
  },
  {
    id: 'ada-accommodations',
    category: 'anti-discrimination',
    title: 'ADA Reasonable Accommodation Process',
    description: 'Employers with 15+ employees must engage in an interactive process to provide reasonable accommodations for qualified individuals with disabilities.',
    question: 'Do you have a documented process for handling ADA reasonable accommodation requests?',
    applies: (ctx) => ctx.employees >= 15,
    severity: 'high',
    penalty: 'EEOC damages up to $300K. Failure to engage in interactive process = independent violation.',
    citation: '42 USC § 12112 (ADA Title I); 29 CFR 1630.9',
    fixDescription: 'Create ADA accommodation request form and interactive process flowchart. Train managers. Document all accommodation requests, discussions, and outcomes.',
    documentType: 'ADA Accommodation Process Guide',
  },
  
  // === LEAVE ===
  {
    id: 'fmla-compliance',
    category: 'leave',
    title: 'FMLA Leave Administration',
    description: 'Employers with 50+ employees within 75 miles must provide 12 weeks unpaid leave for qualifying reasons. Many states have additional/different requirements.',
    question: 'Do you have FMLA procedures in place, including proper notice forms and leave tracking?',
    applies: (ctx) => ctx.employees >= 50,
    severity: 'critical',
    penalty: 'Back pay, benefits, attorney fees. Liquidated damages (2x) for willful violations.',
    citation: '29 USC § 2601–2654 (FMLA); 29 CFR Part 825',
    fixDescription: 'Create FMLA policy. Use DOL-approved forms (WH-380/381/382/384/385). Track leave hours used. Post FMLA poster. Train supervisors.',
    documentType: 'FMLA Policy & Procedures',
  },
  {
    id: 'paid-sick-leave',
    category: 'leave',
    title: 'Paid Sick Leave',
    description: 'Many states and cities require paid sick leave. Accrual rates, caps, carryover, and qualifying reasons vary significantly.',
    question: 'Do you provide paid sick leave per your state/local requirements?',
    applies: (ctx) => ['AZ','CA','CO','CT','IL','ME','MD','MA','MI','MN','NJ','NM','NY','OR','RI','VT','WA','DC'].includes(ctx.state),
    severity: 'high',
    penalty: 'Varies: CA up to $10,000; NY up to $2,500; most states: back pay + penalties per violation.',
    citation: 'Varies by state (e.g., Cal. Lab. Code § 245–249; NY Labor Law § 196-b)',
    fixDescription: 'Check your state/city sick leave requirements. Set up accrual tracking (typically 1 hr per 30 hrs worked). Update employee handbook. Provide written notice of rights.',
  },

  // === DOCUMENTATION ===
  {
    id: 'i9-verification',
    category: 'documentation',
    title: 'I-9 Employment Verification',
    description: 'Every employer must complete Form I-9 for each employee within 3 business days of hire. Must retain for 3 years from hire or 1 year after termination (whichever is later).',
    question: 'Do you complete I-9 forms for all employees within 3 business days of hire and retain them properly?',
    applies: () => true,
    severity: 'critical',
    penalty: '$281–$2,789 per form for paperwork violations. $698–$27,894 per worker for knowingly hiring unauthorized workers.',
    citation: '8 USC § 1324a (INA); 8 CFR 274a.2',
    fixDescription: 'Audit all I-9 files. Complete missing forms. Set up onboarding checklist with I-9 deadline. Store separately from personnel files. Set retention schedule.',
    documentType: 'I-9 Compliance Checklist',
  },
  {
    id: 'personnel-records',
    category: 'documentation',
    title: 'Personnel File Maintenance',
    description: 'Most states require employers to maintain and provide access to personnel files. Retention periods vary (typically 3–7 years after termination).',
    question: 'Do you maintain organized personnel files and provide employee access when requested?',
    applies: () => true,
    severity: 'medium',
    penalty: 'Varies by state: CA $750/violation; penalties for destruction of records during pending claims.',
    citation: 'Cal. Lab. Code § 1198.5; varies by state',
    fixDescription: 'Set up personnel file system (physical or digital). Include: application, offer letter, W-4, I-9 (separate), performance reviews, disciplinary actions. Establish access procedure.',
  },
  {
    id: 'time-records',
    category: 'documentation',
    title: 'Time & Pay Records',
    description: 'FLSA requires employers to keep accurate time and pay records for non-exempt employees for at least 3 years. Many states require longer.',
    question: 'Do you maintain accurate time records for all non-exempt employees?',
    applies: () => true,
    severity: 'high',
    penalty: 'Without records, court presumes employee\'s claimed hours. Liquidated damages (2x back pay).',
    citation: '29 USC § 211(c); 29 CFR Part 516',
    fixDescription: 'Implement timekeeping system for all non-exempt employees. Record daily hours, weekly totals, pay rate, deductions, and net pay. Retain records for 3+ years.',
  },

  // === REQUIRED TRAINING ===
  {
    id: 'harassment-training',
    category: 'training',
    title: 'Sexual Harassment Prevention Training',
    description: 'Required in CA (all 5+ employee employers, 2hrs supervisors/1hr employees, every 2 years), NY (all employers annually), CT (3+ employees), IL (all employers), DE (50+), ME (15+).',
    question: 'Do you provide required sexual harassment prevention training per your state requirements?',
    applies: (ctx) => ['CA','NY','CT','IL','DE','ME','DC'].includes(ctx.state) || ctx.employees >= 50,
    severity: 'high',
    penalty: 'CA: $500–$10,000 per violation. NY: creates liability presumption in lawsuits. CT: additional damages.',
    citation: 'Cal. Gov. Code § 12950.1; NY Labor Law § 201-g; CT Gen. Stat. § 46a-54',
    fixDescription: 'Identify your state requirements. Schedule training sessions. Use compliant curriculum (many states specify content). Document attendance. Set recurring calendar.',
    documentType: 'Training Completion Log',
  },
  {
    id: 'safety-training',
    category: 'training',
    title: 'Workplace Safety Training',
    description: 'OSHA requires training for hazards specific to your industry. Construction requires OSHA 10/30. Many states (CA, NY, TX) have additional training mandates.',
    question: 'Have all employees received required safety training for their specific job hazards?',
    applies: (ctx) => ['Construction','Manufacturing','Healthcare','Restaurant / Food Service','Cleaning / Janitorial','Auto Repair / Dealership','Agriculture','Landscaping'].includes(ctx.industry),
    severity: 'high',
    penalty: 'Up to $16,131 per employee not trained; $161,323 for willful failure',
    citation: '29 CFR 1926.21 (Construction); 29 CFR 1910.132 (General Industry)',
    fixDescription: 'Identify required training per job role. Complete all initial training before job assignment. Schedule annual refreshers. Document all training with sign-off sheets.',
    documentType: 'Safety Training Plan',
  },

  // === REQUIRED POSTINGS ===
  {
    id: 'flsa-poster',
    category: 'posting',
    title: 'Federal Minimum Wage Poster',
    description: 'All employers covered by FLSA must display the federal minimum wage poster (WHD Publication 1088).',
    question: 'Do you display the federal minimum wage poster?',
    applies: () => true,
    severity: 'low',
    penalty: 'Up to $207 per violation',
    citation: '29 CFR 516.4 (FLSA Posting)',
    fixDescription: 'Download the current federal minimum wage poster from dol.gov. Display in a conspicuous location. Check annually for updates.',
  },
  {
    id: 'osha-poster',
    category: 'posting',
    title: 'OSHA "Job Safety and Health" Poster',
    description: 'All employers covered by OSHA must display the "Job Safety and Health: It\'s the Law" poster (OSHA 3165).',
    question: 'Do you display the OSHA workplace safety poster?',
    applies: () => true,
    severity: 'low',
    penalty: 'Up to $16,131 per violation',
    citation: '29 CFR 1903.2 (OSHA Posting)',
    fixDescription: 'Download OSHA poster 3165 from osha.gov. Display in a conspicuous area. Available in English and Spanish.',
  },
  {
    id: 'state-postings',
    category: 'posting',
    title: 'State-Required Workplace Posters',
    description: 'Every state has its own required postings (state minimum wage, workers\' comp, unemployment insurance, anti-discrimination, etc.). Failure to post is a separate violation per poster.',
    question: 'Do you display all required state workplace posters for your state?',
    applies: () => true,
    severity: 'medium',
    penalty: 'Varies: $100–$10,000 per missing poster depending on state and poster type.',
    citation: 'Varies by state — check your state DOL website',
    fixDescription: 'Visit your state\'s Department of Labor website. Download all required posters. Display in a conspicuous location. Update whenever laws change (typically annually).',
  },
  {
    id: 'workers-comp',
    category: 'posting',
    title: "Workers' Compensation Coverage & Posting",
    description: "Most states require employers to carry workers' comp insurance (exceptions: TX, some in AL/NJ). Required to post notice of coverage.",
    question: "Do you carry workers' compensation insurance and post notice of coverage?",
    applies: (ctx) => ctx.state !== 'TX',
    severity: 'critical',
    penalty: 'Criminal misdemeanor in many states. CA: $10,000+ fine + $100,000 penalty. NY: felony. Personally liable for all medical costs and lost wages.',
    citation: 'Varies by state (e.g., Cal. Lab. Code § 3700; NY WCL § 50)',
    fixDescription: "Verify workers' comp coverage with your insurance carrier. Post the notice of coverage as required by your state. Keep certificate of insurance on file.",
  },
];

// Scoring weights by severity
export const SEVERITY_WEIGHTS: Record<string, number> = {
  critical: 25,
  high: 15,
  medium: 8,
  low: 3,
};

export function calculateComplianceScore(answers: Record<string, boolean>, applicableRules: ComplianceRule[]): number {
  if (applicableRules.length === 0) return 100;
  
  const totalWeight = applicableRules.reduce((sum, rule) => sum + SEVERITY_WEIGHTS[rule.severity], 0);
  const passedWeight = applicableRules
    .filter(rule => answers[rule.id] === true)
    .reduce((sum, rule) => sum + SEVERITY_WEIGHTS[rule.severity], 0);
  
  return Math.round((passedWeight / totalWeight) * 100);
}

export function getApplicableRules(ctx: AuditContext): ComplianceRule[] {
  return COMPLIANCE_RULES.filter(rule => rule.applies(ctx));
}

export function estimateAnnualPenaltyExposure(failedRules: ComplianceRule[]): number {
  let total = 0;
  for (const rule of failedRules) {
    switch (rule.severity) {
      case 'critical': total += 25000; break;
      case 'high': total += 12000; break;
      case 'medium': total += 5000; break;
      case 'low': total += 1000; break;
    }
  }
  return total;
}
