import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { THEMES } from '@/lib/themes'

export const metadata: Metadata = {
  title: 'My Thinking — How I Approach Complex Problems',
  description:
    'Understand the situation before committing to a solution. Five principles and four recurring themes across business, technology and people.',
  alternates: { canonical: '/thinking/' },
  openGraph: {
    title: 'My Thinking | Ganesh Chandrawale',
    description:
      'Understand the situation before committing to a solution. Practical principles shaped by 16+ years of delivery.',
    url: 'https://ganeshchandrawale.info/thinking/',
    type: 'website',
  },
}

const principles = [
  {
    number: '01',
    title: 'Understand the problem before proposing a solution.',
    explanation:
      'Many delivery issues start long before code is written — when teams rush from a one-line request into technical design without agreeing what problem is actually being solved or what "ready" looks like.',
    exampleLabel: 'Billing Transformation',
    exampleHref: '/projects/billing-transformation/',
    articleLabel: 'The Requirements Graveyard',
    articleHref: '/blog/the-requirements-graveyard/',
  },
  {
    number: '02',
    title: 'Challenge assumptions, including my own.',
    explanation:
      'Initial plans often rest on inherited assumptions — that a legacy app can simply be lifted and shifted, or that more interviews will fix a hiring bottleneck. Testing assumptions early creates room for better options.',
    exampleLabel: 'Legacy Application Migration to AWS',
    exampleHref: '/projects/aws-legacy-migration/',
    articleLabel: 'The Ferrari Analogy Is Costing You More Than You Think',
    articleHref: '/blog/ferrari-toyota-analogy/',
  },
  {
    number: '03',
    title: 'Connect perspectives and clarify ownership.',
    explanation:
      'Complex work sits across business, operations, compliance, and engineering. Progress depends on making ownership, handoffs, and trade-offs explicit in language everyone in the room can engage with.',
    exampleLabel: 'Settlements Architecture',
    exampleHref: '/projects/settlements-london-market/',
    articleLabel: 'Why Technical Leaders Need to Think Like Storytellers',
    articleHref: '/blog/story-telling/',
  },
  {
    number: '04',
    title: 'Balance practical progress with risk, controls and quality.',
    explanation:
      'Speed without controls creates silent rework; controls without pragmatism create gridlock. Good judgment means choosing proportionate designs that hold up under operational and audit scrutiny.',
    exampleLabel: 'Architecture Assurance article',
    exampleHref: '/ai-insights/architecture_assurance_article/',
    articleLabel: 'The Hidden Cost of AI at Work: Part 1',
    articleHref: '/ai-insights/the-hidden-cost-of-ai-at-work-part-1/',
  },
  {
    number: '05',
    title: 'Leave people and systems better equipped for the next challenge.',
    explanation:
      'Whether automating a recurring support issue, redesigning hiring rubrics, or building an Architecture Guild, the goal is to reduce recurring friction and strengthen the capability of the people doing the work.',
    exampleLabel: 'L2 Support Automation Utility',
    exampleHref: '/projects/l2-support-automation/',
    articleLabel: 'Recruitment Process Transformation',
    articleHref: '/projects/recruitment-process-transformation/',
  },
]

export default function ThinkingPage() {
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
                My Thinking
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#0F4C5C] leading-tight mb-5">
              Understand the situation before committing to a solution.
            </h1>
            <p className="font-body text-base sm:text-lg text-ink-600 max-w-2xl leading-relaxed">
              Across software development, operations, business analysis, and architecture, I have found
              that the hardest part of complex work is rarely choosing a tool. It is making sense of
              ambiguity, connecting different perspectives, and deciding what actually needs to change.
            </p>
          </header>

          {/* Five principles */}
          <section aria-labelledby="principles-heading" className="mb-16">
            <h2
              id="principles-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#0F4C5C] mb-8"
            >
              Five principles I try to work by
            </h2>
            <div className="space-y-6">
              {principles.map((p) => (
                <article
                  key={p.number}
                  className="bg-white border border-ink-200/80 rounded-sm p-6 sm:p-7"
                >
                  <div className="flex items-start gap-4">
                    <span className="font-mono text-sm font-semibold text-[#B85D0E] pt-1 flex-shrink-0">
                      {p.number}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-xl font-bold text-[#0F4C5C] leading-snug mb-2">
                        {p.title}
                      </h3>
                      <p className="font-body text-sm sm:text-base text-ink-700 leading-relaxed mb-4">
                        {p.explanation}
                      </p>
                      <div className="flex flex-wrap gap-x-6 gap-y-2 pt-3 border-t border-ink-100">
                        <Link
                          href={p.exampleHref}
                          className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[#0F4C5C] hover:text-[#B85D0E] transition-colors py-1"
                        >
                          Work example: {p.exampleLabel} <ArrowRight size={12} aria-hidden="true" />
                        </Link>
                        <Link
                          href={p.articleHref}
                          className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[#B85D0E] hover:text-[#0F4C5C] transition-colors py-1"
                        >
                          Related: {p.articleLabel} <ArrowRight size={12} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Four themes */}
          <section aria-labelledby="themes-heading" className="mb-14">
            <h2
              id="themes-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#0F4C5C] mb-3"
            >
              Four recurring themes
            </h2>
            <p className="font-body text-sm sm:text-base text-ink-600 mb-8 max-w-2xl leading-relaxed">
              Rather than separating work by job titles or technologies, most of my case studies and
              articles cluster around four recurring questions.
            </p>
            <div className="grid sm:grid-cols-2 gap-5">
              {THEMES.map((theme) => (
                <div
                  key={theme.id}
                  className="bg-[#FDF9F3] border border-ink-200/80 rounded-sm p-6 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0F4C5C] mb-2">
                      {theme.title}
                    </h3>
                    <p className="font-sans text-xs font-medium text-[#B85D0E] mb-2">
                      {theme.coreQuestion}
                    </p>
                    <p className="font-body text-sm text-ink-700 leading-relaxed">
                      {theme.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Next links */}
          <div className="flex flex-wrap gap-4 pt-6 border-t border-ink-200">
            <Link
              href="/work/"
              className="inline-flex items-center gap-2 bg-[#0F4C5C] text-white font-sans text-sm font-medium px-6 py-3 min-h-[44px] rounded-sm hover:bg-[#1B7A8A] transition-colors"
            >
              Explore Problems &amp; Outcomes <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              href="/writing/"
              className="inline-flex items-center gap-2 border border-[#0F4C5C] text-[#0F4C5C] font-sans text-sm font-medium px-6 py-3 min-h-[44px] rounded-sm hover:bg-[#FDF9F3] transition-colors"
            >
              Read Thinking &amp; Writing <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
