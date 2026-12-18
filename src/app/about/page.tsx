import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Mail, Linkedin, Github } from 'lucide-react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'About — Story, Career & Cricket Coaching',
  description:
    'The story behind the work: from starting on an unexpected PL/SQL project in Pune to architecture leadership in the UK and coaching youth cricket in Oxfordshire.',
  alternates: { canonical: '/about/' },
  openGraph: {
    title: 'About | Ganesh Chandrawale',
    description:
      "My career didn't follow a plan. It followed curiosity. Narrative chapters, factual role context, and youth cricket coaching.",
    url: 'https://ganeshchandrawale.info/about/',
    type: 'website',
  },
}

const chapters = [
  {
    title: 'Learning by doing',
    periodContext: '2010 – 2013 · Cognizant, Pune, India (Programmer Analyst Trainee, SQL & Java Developer)',
    body: [
      'After completing Java and Spring training, I immediately landed on a PL/SQL project I had not been hired for. Rather than waiting for the "right" assignment, I learned on the job, wrote unit tests and stored procedures, and became one of the trusted juniors on the team.',
      'That first chapter taught me something that has stayed with me ever since: real-world experience is the best teacher, and everyone does better work when they understand what they are working towards — no matter how small their role.',
    ],
  },
  {
    title: 'When things go wrong',
    periodContext: '2013 – 2018 · Cognizant, UK (L3 Engineer, L2 Lead, DevOps, Java Developer, Solution Architect)',
    body: [
      'My first years in the UK were shaped by operational pressure: a vendor transition, 12-hour days documenting everything so knowledge would not disappear, and leading a newly formed L2 support team of 20 people across the UK and India. When a single recurring issue accounted for half our support queue, I built a Java utility in my spare time to detect and resolve it automatically.',
      'When my son was 40 days old, I flew to London to help steady a project that was in the red. Later, when three legacy applications needed migrating to AWS against a hard deadline and lift-and-shift proved incompatible, we pivoted to a targeted modernisation approach and delivered ahead of schedule. When things go wrong, calm diagnosis matters far more than heroics.',
    ],
  },
  {
    title: 'Discovering the business problem',
    periodContext: '2019 – 2022 · Cognizant, UK (Senior Business System Analyst & Integration Architect)',
    body: [
      'Stepping into business analysis and integration work changed how I looked at technology. In a large rail telecoms modernisation programme, I learned what proper requirements management looks like — and saw first-hand that an IT change without a business change is an expensive illusion.',
      'A casual coffee conversation about a weekly manual reporting burden turned into a work management platform that produced 15+ automated reports and was later replicated across other departments. The lesson was simple: the best way to introduce new tools is to solve a real, painful problem for the people doing the work.',
    ],
  },
  {
    title: 'Connecting people and technology',
    periodContext: 'September 2022 – Present · DXC Technology, London (Lead Solution & Data Architect)',
    body: [
      'In my current role on a major London Market insurance transformation programme, the hardest challenges sit at the boundary between domains — where Finance, Claims, Premiums, compliance, and engineering all meet.',
      'Whether shaping a greenfield Billing capability from a one-line intent, designing multi-party settlement controls, redesigning hiring rubrics, or founding a System Architecture Guild of 40+ practitioners, the work is rarely just technical. It is about helping people with different perspectives arrive at a shared, defensible approach.',
    ],
  },
  {
    title: 'Learning never stops',
    periodContext: 'Ongoing · Architecture, Data & AI at Work',
    body: [
      'Today, alongside domain and data architecture work — including modern data platforms and exploring generative AI for legacy code analysis and governance — I write regularly about requirements, delivery trade-offs, leadership, and the practical realities of AI at work.',
      'The tools keep changing, and titles keep shifting. Curiosity about how things actually work, and why they sometimes break, remains the most reliable compass.',
    ],
  },
]

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main className="min-h-screen bg-[#FAF7F2] pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          {/* Header */}
          <header className="mb-14">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#D4791A]" />
              <span className="font-sans text-xs tracking-[0.2em] uppercase text-[#B85D0E] font-medium">
                About
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#0F4C5C] leading-tight mb-5">
              My career didn&apos;t follow a plan. It followed curiosity.
            </h1>
            <p className="font-body text-base sm:text-lg text-ink-600 max-w-2xl leading-relaxed">
              I&apos;m Ganesh Chandrawale — currently working as a Lead Solution &amp; Data Architect at
              DXC Technology on a UK London Market insurance transformation programme, after 12 years
              across engineering, operations, business analysis, and architecture roles at Cognizant.
            </p>
          </header>

          {/* Narrative chapters */}
          <section aria-labelledby="chapters-heading" className="mb-16">
            <h2
              id="chapters-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#0F4C5C] mb-8"
            >
              Chapters along the way
            </h2>
            <div className="space-y-8">
              {chapters.map((chapter) => (
                <article
                  key={chapter.title}
                  className="bg-white border border-ink-200/80 rounded-sm p-6 sm:p-8"
                >
                  <h3 className="font-display text-2xl font-bold text-[#0F4C5C] mb-1">
                    {chapter.title}
                  </h3>
                  <p className="font-sans text-xs text-[#B85D0E] font-medium mb-4">
                    {chapter.periodContext}
                  </p>
                  <div className="space-y-3 font-body text-sm sm:text-base text-ink-700 leading-relaxed">
                    {chapter.body.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Cricket coaching */}
          <section aria-labelledby="cricket-heading" className="mb-16">
            <div className="bg-[#FDF9F3] border border-ink-200/80 rounded-sm p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-px w-8 bg-[#D4791A]" />
                <span className="font-sans text-xs tracking-[0.2em] uppercase text-[#B85D0E] font-medium">
                  Beyond work
                </span>
              </div>
              <h2
                id="cricket-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-[#0F4C5C] mb-4"
              >
                Cricket coaching at Witney Mills Cricket Club
              </h2>
              <div className="grid md:grid-cols-3 gap-8 items-start">
                <div className="md:col-span-2 space-y-3 font-body text-sm sm:text-base text-ink-700 leading-relaxed">
                  <p>
                    Since 2019, I&apos;ve volunteered as a youth cricket coach at Witney Mills Cricket
                    Club in Oxfordshire — starting with 9-year-olds learning their first forward
                    defensive, and now coaching the Under-13s as they begin to read the deeper tactics
                    of the game.
                  </p>
                  <p>
                    Coaching teaches patience, clear communication, and how to help people stay calm
                    under pressure — lessons that carry straight back into technology work. Some of the
                    best problem-solving happens on a cricket field on a Saturday morning.
                  </p>
                </div>
                <div className="bg-white border border-ink-200/80 rounded-sm p-5">
                  <div className="font-sans text-xs uppercase tracking-widest text-[#B85D0E] font-semibold mb-3">
                    Coaching details
                  </div>
                  <dl className="space-y-2 text-xs font-sans text-ink-700 mb-4">
                    <div>
                      <dt className="text-ink-500">Club</dt>
                      <dd className="font-medium text-[#0F4C5C]">Witney Mills Cricket Club</dd>
                    </div>
                    <div>
                      <dt className="text-ink-500">Role</dt>
                      <dd className="font-medium">Youth Cricket Coach (Under-13s, since 2019)</dd>
                    </div>
                  </dl>
                  <div className="pt-3 border-t border-ink-100">
                    <div className="font-sans text-[11px] uppercase tracking-wider text-ink-500 mb-2">
                      Accreditations
                    </div>
                    <ul className="space-y-1 text-xs font-sans text-ink-700">
                      <li>✓ ECB Core Coach (Level 2)</li>
                      <li>✓ Enhanced DBS Checked</li>
                      <li>✓ ECB Safe Hands Certified</li>
                      <li>✓ First Aid Certified</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Current role & Contact */}
          <section className="bg-[#0F4C5C] text-white rounded-sm p-6 sm:p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="font-sans text-xs tracking-widest uppercase text-amber-300 font-medium mb-2">
                  Current role &amp; conversation
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold mb-3">
                  Always glad to compare notes.
                </h2>
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  I&apos;m based in Witney, Oxfordshire, working as a Lead Solution &amp; Data Architect at
                  DXC Technology. If you&apos;d like to discuss architecture, complex delivery, or AI at
                  work, feel free to reach out.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 md:justify-end">
                <a
                  href="mailto:g.chandrawale@gmail.com"
                  className="inline-flex items-center gap-2 bg-white text-[#0F4C5C] font-sans font-medium text-sm px-5 min-h-[44px] rounded-sm hover:bg-amber-100 transition-colors"
                >
                  <Mail size={16} aria-hidden="true" /> Email me
                </a>
                <a
                  href="https://www.linkedin.com/in/ganesh-chandrawale-7b734433/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/35 text-white font-sans font-medium text-sm px-5 min-h-[44px] rounded-sm hover:bg-white/10 transition-colors"
                >
                  <Linkedin size={16} aria-hidden="true" /> LinkedIn
                </a>
                <a
                  href="https://github.com/ganeshchandrawale"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/35 text-white font-sans font-medium text-sm px-5 min-h-[44px] rounded-sm hover:bg-white/10 transition-colors"
                >
                  <Github size={16} aria-hidden="true" /> GitHub
                </a>
              </div>
            </div>
          </section>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/thinking/"
              className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#0F4C5C] hover:text-[#B85D0E] transition-colors py-2"
            >
              Read My Thinking <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link
              href="/work/"
              className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#B85D0E] hover:text-[#0F4C5C] transition-colors py-2"
            >
              Explore Problems &amp; Outcomes <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
