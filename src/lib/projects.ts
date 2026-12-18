import type { ThemeId } from './themes'

export type CaseStudy = {
  slug: string
  title: string
  cardTitle: string
  subtitle: string
  context: string
  period: string
  primaryTheme: ThemeId
  secondaryTags: string[]
  tag: string
  colour: string
  summary: string
  measuredOutcomes: string[]
  qualitativeOutcomes: string[]
  content: string
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'billing-transformation',
    title: 'Billing Transformation',
    cardTitle: 'From unclear intent to a billing capability',
    subtitle:
      'Clarifying requirements, responsibilities and financial controls for a greenfield capability.',
    context: 'Regulated Industry, UK',
    period: '2023 – Present',
    primaryTheme: 'clarity-from-ambiguity',
    secondaryTags: ['Cross-domain Architecture', 'Financial Controls'],
    tag: 'Domain Architecture · Financial Controls · AWS',
    colour: '#0F4C5C',
    summary:
      'Took a greenfield billing capability from a one-line business intent to a cross-domain, governance-approved design — working alongside business analysts to bring requirements to readiness and rebuilding stakeholder confidence.',
    measuredOutcomes: [
      'First-time Technical Design Authority (TDA) approval achieved through structured governance',
    ],
    qualitativeOutcomes: [
      'Requirements brought to a testable definition of ready before solution design began',
      'Cross-domain dependencies and integration contracts made explicit across adjacent domains',
      'Stakeholder confidence rebuilt through structured, Finance-language walkthroughs',
    ],
    content: `
## 1. Situation

Billing is a Finance-critical capability. In a regulated multi-party market, if billing is wrong, everything downstream becomes noisy: reconciliation, reporting, controls, and stakeholder confidence.

I joined the programme to help shape a **greenfield Billing capability**. At the outset, the starting point was minimal — effectively a one-line statement of business intent — while multiple adjacent domains (policy, claims, finance, reporting, controls) were evolving in parallel.

---

## 2. Real problem

Billing is often approached as a "system problem": pick a workflow engine, wire up APIs, and automate invoices. In reality, it is a **domain and operating-model problem** first:

- What is being billed, and when does a liability become billable?
- What triggers billing events, and who owns the decision?
- What evidence and audit trail does Finance require?
- How do exceptions resolve without breaking controls or creating manual workarounds?

Without answers to those questions, automation simply accelerates confusion.

---

## 3. What I noticed / challenged

At an earlier stage, there was genuine concern among stakeholders that the emerging design was drifting away from what the business actually needed. Looking closely, two upstream gaps stood out:

- **Requirements were not ready for design.** One-line statements ("we need a billing capability") left non-functional expectations, control points, and edge cases implicit.
- **Cross-domain boundaries were blurred.** Billing does not sit in isolation; treating it as a self-contained service risked misalignment with upstream triggers and downstream financial reporting.

I challenged the push to jump straight into technical design before the domain rules, ownership, and definition of "ready" were agreed.

---

## 4. My contribution and approach

Working alongside business analysts, domain leads, and engineering teams, my contribution focused on four areas:

- **Upstream requirements readiness:** Partnered with business analysts to refine ambiguous statements into testable requirements, make non-functional and control expectations explicit, and establish a shared definition of "done" before design began.
- **Operating model before automation:** Mapped ownership, approvals, exception handling, and control points so straight-through processing kept accountability visible at every step.
- **Cross-domain coherence:** Mapped dependencies and data flows across adjacent domains so integration contracts were explicit and defensible to domain owners outside billing as well as within it.
- **Rebuilding confidence in Finance terms:** Replaced system-centric diagrams with structured walkthroughs framed in Finance language — showing what the capability decides, what it does not, and how each design choice traces back to business intent.

---

## 5. What changed

**Measured / verifiable milestone:**
- Achieved **first-time Technical Design Authority (TDA) approval**, progressing from business intent through UAT and into production.

**Qualitative outcomes:**
- Requirements reached a clear definition of ready before build, reducing downstream ambiguity.
- Finance and business stakeholders regained confidence because decisions were traceable and explainable without translating technical jargon.
- Exceptions and controls were designed into the workflow rather than bolted on afterwards.

---

## 6. Trade-offs and lessons

- **Slowing down early saves rework later:** Spending time on requirements readiness under delivery pressure can feel slow, but skipping it creates expensive misalignment during build and UAT.
- **Clarity beats cleverness:** In financial capabilities, a design that Finance can explain and audit is far more valuable than an abstractly elegant architecture nobody outside engineering trusts.
`,
  },
  {
    slug: 'l2-support-automation',
    title: 'L2 Support Automation Utility',
    cardTitle: 'Solving the cause, not the ticket',
    subtitle:
      'Automating a recurring operational issue that accounted for half of L2 support volume.',
    context: 'Telecoms, UK',
    period: '2015',
    primaryTheme: 'fix-causes-not-symptoms',
    secondaryTags: ['Automation', 'IT Operations'],
    tag: 'Java · Automation · IT Ops',
    colour: '#D4791A',
    summary:
      'Identified that a single recurring ticket category made up 50% of L2 support volume with the same root cause and fix. Built a proactive Java utility in spare time that detected and resolved the issue automatically.',
    measuredOutcomes: [
      '50% reduction in L2 support ticket volume within weeks of deployment (from the single recurring category)',
    ],
    qualitativeOutcomes: [
      'Freed support team capacity for higher-value investigative work',
      'Shifted the team from reactive ticket-clearing to proactive detection',
    ],
    content: `
## 1. Situation

While leading a newly formed L2 application support team in a telecoms environment, the team was handling continuous 24x7 ticket queues across multiple client applications.

---

## 2. Real problem

Looking at the ticket patterns, the team was spending half its time on a single recurring category of incident. Every time it appeared, the root cause was identical and the manual resolution steps were identical — yet the team kept treating each ticket as an isolated piece of work.

---

## 3. What I noticed / challenged

The prevailing assumption in support was that high ticket volume simply needed faster triage or more hands. I challenged that framing: if 50% of our queue is the same predictable failure with the same deterministic fix, the problem isn't triage speed — it's that we are asking people to do a machine's job repeatedly.

---

## 4. My contribution and approach

- Analysed the recurring ticket logs to confirm the exact failure signature and safe remediation conditions.
- Built a lightweight Java utility in my spare time that detected the condition proactively and applied the resolution automatically before users or queues were impacted.
- Demonstrated the utility to stakeholders with clear guardrails and logging, then worked with the team to deploy it into production within weeks.

---

## 5. What changed

**Measured outcomes:**
- **50% reduction in support ticket volume** within weeks of deployment, directly eliminating the single largest recurring category.

**Qualitative outcomes:**
- Freed team capacity to focus on genuine incidents, documentation, and service improvements.
- Encouraged a culture within the support team of looking for root causes rather than accepting repetitive manual toil.

---

## 6. Trade-offs and lessons

- **Safety before speed:** Automating remediation in production carries risk if detection is noisy. Keeping the trigger narrow, deterministic, and well-logged made it safe to approve and trust.
- **Show, don't just propose:** Building a working proof-of-concept made the conversation concrete and shortened the path to approval.
`,
  },
  {
    slug: 'recruitment-process-transformation',
    title: 'Recruitment Process Transformation',
    cardTitle: 'Making recruitment more effective',
    subtitle:
      'Improving assessment consistency and hiring outcomes through structured process redesign.',
    context: 'Enterprise IT, London',
    period: '2023',
    primaryTheme: 'connect-people-process-tech',
    secondaryTags: ['Leadership', 'Hiring'],
    tag: 'Hiring · Process Design · Leadership',
    colour: '#1B7A8A',
    summary:
      'Inherited a hiring process with high CV volume, inconsistent screening, and poor interview conversion. Redesigned job descriptions, introduced a structured interview matrix, aligned recruitment partners, and founded an Architecture Guild for onboarding.',
    measuredOutcomes: [
      'Founded and grew a System Architecture Guild of 40+ practitioners',
      'Interview conversion rate more than doubled while total interview volume dropped',
    ],
    qualitativeOutcomes: [
      'Consistent, defensible evaluation criteria across interviewers',
      'Stronger onboarding and peer community for new joiners',
    ],
    content: `
## 1. Situation

On a large-scale enterprise transformation programme in London, the architecture function needed to scale its capability. However, the existing hiring pipeline was generating high CV volume, low relevance, and exhausting rounds of interviews with poor conversion.

---

## 2. Real problem

The bottleneck wasn't a lack of candidates in the market. It was misalignment across the hiring chain:

- Job descriptions did not accurately reflect the day-to-day responsibilities of the role.
- Recruitment partners were screening against generic keywords rather than real problem-solving context.
- Interviewers lacked a shared rubric, making assessments inconsistent and hard to compare.
- New joiners had no structured community to help them land well once hired.

---

## 3. What I noticed / challenged

Hiring harder — simply scheduling more interviews — was burning engineering and architecture time without improving outcomes. I challenged the assumption that volume was the answer and focused on fixing the signal-to-noise ratio before interviews even happened.

---

## 4. My contribution and approach

- **Rewrote job descriptions** around actual responsibilities, domain context, and day-to-day expectations rather than generic wish-lists.
- **Built a structured interview matrix** so every candidate was assessed consistently against clear criteria, with space to explore how they think through ambiguity.
- **Aligned recruitment partners** directly on what good looked like and calibrated early CVs together.
- **Founded a Capability / System Architecture Guild** (growing to 40+ practitioners) to support onboarding, shared design patterns, and peer learning after hiring.

---

## 5. What changed

**Measured outcomes:**
- **Interview success rate more than doubled** alongside a substantial reduction in unproductive interviews.
- **Architecture Guild grew to 40+ practitioners**, establishing shared governance standards and onboarding support.

**Qualitative outcomes:**
- Noticeable drop in irrelevant CV volume and higher confidence in hiring decisions.
- Less interviewer fatigue and a clearer, fairer experience for candidates.

---

## 6. Trade-offs and lessons

- **Clarity at the start saves hours at the end:** Investing time with recruiters and rewriting role specs felt like extra admin initially, but it immediately cut wasted interview hours.
- **Hiring doesn't end at the offer:** Without an onboarding community, strong hires struggle in complex programmes. The Guild turned individual hires into a cohesive practice.
`,
  },
  {
    slug: 'settlements-london-market',
    title: 'Settlements Architecture',
    cardTitle: 'Financial certainty in multi-party settlements',
    subtitle:
      'Making multi-party financial flows defensible, auditable, and scalable without breaking market practice.',
    context: 'London Market Insurance',
    period: '2023 – Present',
    primaryTheme: 'connect-people-process-tech',
    secondaryTags: ['Regulated Industries', 'Financial Controls'],
    tag: 'Domain Architecture · Financial Controls',
    colour: '#1B7A8A',
    summary:
      'Domain-level architectural work across multi-party settlement flows — clarifying ownership, control points, and exception escalation so financial outcomes remain traceable and auditable.',
    measuredOutcomes: [
      'Delivered centralised, automated sanctions-check enablement replacing manual checks within core workflows',
    ],
    qualitativeOutcomes: [
      'Clearer ownership and escalation paths across multi-party settlement exceptions',
      'Audit-ready traceability from agreement and instruction through to reconciliation',
    ],
    content: `
## 1. Situation

Settlements in regulated financial markets sit at the intersection of **financial risk, market practice, and regulatory scrutiny**. They are not simply "payments" — they are the point at which obligations become real, cash moves across parties, and exceptions become visible across Claims, Premiums, and Finance.

---

## 2. Real problem

Multi-party settlement flows are inherently **exception-heavy**. They involve multiple counterparties across borders and time zones, where timing, evidence, sanctions compliance, and responsibility all matter.

Treating exceptions as rare edge cases — or automating workflows before the operating model is clear — creates brittle systems where operational teams fall back on manual workarounds.

---

## 3. What I noticed / challenged

The most valuable architectural improvements rarely come from adding more technology. They come from challenging ambiguity around:

- **Who owns each decision** and when
- **What evidence is required** for settlement finality and audit
- **Where controls must exist** (such as sanctions checks) versus where straight-through processing is safe
- **How exceptions escalate** without losing accountability

---

## 4. My contribution and approach

Working at domain architecture level alongside business, compliance, and delivery teams:

- Mapped the operating model — roles, responsibilities, handoffs, and approvals — before proposing automation or integration changes.
- Designed end-to-end settlement flows from agreement to instruction, execution, and reconciliation, including recoveries and exception handling.
- Designed a centralised, automated sanctions-check enablement service so compliance controls were embedded directly into core workflows rather than handled manually.
- Served as a design escalation point to keep cross-functional delivery teams aligned with how the market actually processes accounting and settlement activities.

---

## 5. What changed

**Measured / verifiable delivery:**
- Replaced manual sanctions-check steps with a **centralised, automated sanctions-check enablement service** embedded into core workflows.

**Qualitative outcomes:**
- Settlement outcomes became more defensible through explicit decision rationale, ownership, and escalation paths.
- Auditability improved through end-to-end traceability of inputs, decisions, and outcomes, reducing reliance on tribal memory.

---

## 6. Trade-offs and lessons

- **Reduce friction without removing accountability:** Straight-through processing only works when control points and exception ownership are explicit.
- **Design around exceptions, not just the happy path:** In multi-party financial flows, exceptions are part of the core workload, not an afterthought.
`,
  },
  {
    slug: 'aws-legacy-migration',
    title: 'Legacy Application Migration to AWS',
    cardTitle: 'Migrating legacy apps under a hard deadline',
    subtitle:
      'Replacing a blocked lift-and-shift plan with a pragmatic modernisation approach.',
    context: 'Telecoms, UK',
    period: '2018',
    primaryTheme: 'practical-change-sound-judgment',
    secondaryTags: ['AWS', 'Cloud Migration'],
    tag: 'AWS · Legacy Migration · DevOps',
    colour: '#D4791A',
    summary:
      'Three legacy applications needed migrating from ageing data centres to AWS against a hard contractual deadline. Discovered lift-and-shift was incompatible, proposed an alternative modernisation path, and delivered all three ahead of deadline.',
    measuredOutcomes: [
      'All 3 legacy applications migrated and penetration-tested ahead of the contractual deadline (with 3 days to spare)',
    ],
    qualitativeOutcomes: [
      'Avoided significant legacy licence cost exposure',
      'Achieved full technology and security compliance on the target platform',
    ],
    content: `
## 1. Situation

Three legacy applications needed to be migrated out of ageing on-premise data centres to AWS against a hard contractual deadline, with significant licence cost exposure if the deadline was missed.

---

## 2. Real problem

The initial assumption was that the applications could be moved via a straightforward lift-and-shift. Once we inspected the dependencies and runtime constraints in detail, it became clear they were incompatible with lift-and-shift on the target environment.

---

## 3. What I noticed / challenged

Continuing to force a lift-and-shift approach would have stalled late in the timeline when remediation options were narrowest. I challenged the original migration plan early, laid out why lift-and-shift would fail compliance and runtime checks, and proposed a targeted modernisation path to microservices on AWS.

---

## 4. My contribution and approach

- Assessed the three applications' dependencies, security posture, and operational constraints to identify the minimum viable modernisation needed.
- Presented clear solution options and trade-offs to the Enterprise Architect and programme leadership to secure approval for the revised approach.
- Worked with engineering and DevOps to migrate and containerise/modernise the workloads on AWS, including automated build/deployment pipelines and full penetration testing.

---

## 5. What changed

**Measured outcomes:**
- **All three legacy applications delivered to AWS ahead of the contractual deadline** (completing with 3 days to spare), with penetration testing signed off.

**Qualitative outcomes:**
- Avoided significant ongoing legacy licence cost exposure.
- Left the applications in a compliant, maintainable state rather than carrying old operational debt into the cloud.

---

## 6. Trade-offs and lessons

- **Pragmatic modernisation over purism:** Under a hard deadline, the goal wasn't rewriting everything from scratch — it was modernising just enough to be secure, compliant, and operable on AWS.
- **Surface blockers early:** Discovering lift-and-shift incompatibility early gave us the runway to pivot safely.
`,
  },
  {
    slug: 'work-management-platform',
    title: 'Work Management Platform',
    cardTitle: 'Replacing manual reporting with a shared workflow',
    subtitle:
      'Turning a coffee conversation about reporting pain into a platform adopted across departments.',
    context: 'Infrastructure, UK',
    period: '2020 – 2021',
    primaryTheme: 'fix-causes-not-symptoms',
    secondaryTags: ['Process Automation', 'Business Analysis'],
    tag: 'BPM · Process Automation · UX',
    colour: '#1B7A8A',
    summary:
      'In a change-resistant environment, a conversation about weekly manual reporting became a full work management platform producing 15+ automated reports — increasing team capacity and later replicated by other departments.',
    measuredOutcomes: [
      'Produced 15+ automated reports, replacing hours of weekly manual compilation',
    ],
    qualitativeOutcomes: [
      'Replaced fragmented email-based work tracking with a single structured workflow',
      'Enabled the team to take on significantly more work with the same headcount',
      'Model replicated across additional departments',
    ],
    content: `
## 1. Situation

During a large infrastructure IT modernisation programme, teams were working in a traditionally change-resistant environment where work requests, approvals, and status tracking lived largely in emails and spreadsheets.

---

## 2. Real problem

Each week, staff spent hours manually compiling progress and management reports from scattered email threads. Beyond the wasted time, there was no single source of truth for incoming work, priorities, or bottlenecks.

---

## 3. What I noticed / challenged

Past attempts to introduce new tools top-down had met resistance because they felt disconnected from daily pain. Instead of pitching a platform first, I listened during a casual coffee conversation to what was genuinely frustrating one team — their weekly reporting burden — and started there.

---

## 4. My contribution and approach

- Mapped the team's actual end-to-end intake, review, and reporting workflow alongside the people doing the work.
- Designed and delivered a structured work management platform that replaced email handoffs with clear states, ownership, and automated reporting.
- Ran show-and-tells, training sessions, and UAT directly with users so adoption felt like relief rather than extra process.

---

## 5. What changed

**Measured outcomes:**
- **15+ automated reports** generated directly from live workflow data, eliminating hours of weekly manual reporting.

**Qualitative outcomes:**
- The team was able to handle significantly more work with the same headcount.
- Because the solution solved a visible, everyday problem, other departments asked to replicate the approach.

---

## 6. Trade-offs and lessons

- **An IT change without a business change is an illusion:** Tools only stick when they remove real friction for the people using them.
- **Start with one real problem:** Solving one team's concrete pain built more credibility than any enterprise-wide mandate.
`,
  },
]

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug)
}
