import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Mail, Linkedin, Github } from 'lucide-react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import RedirectHandler from '@/components/RedirectHandler'

export const metadata: Metadata = {
  title: 'Ganesh Chandrawale | Problem Solving, Technology & Ideas',
  description:
    'Exploring complex problems across business, technology and people. Practical work, lessons and perspectives from Ganesh Chandrawale.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Ganesh Chandrawale | Problem Solving, Technology & Ideas',
    description:
      'Exploring complex problems across business, technology and people. Practical work, lessons and perspectives from Ganesh Chandrawale.',
    url: 'https://ganeshchandrawale.info/',
  },
}

const approachItems = [
  {
    title: 'Understand before solving',
    description: 'Question assumptions and define the real problem.',
  },
  {
    title: 'Connect the dots',
    description: 'Bring business needs, technology realities and human perspectives together.',
  },
  {
    title: 'Make progress practical',
    description: 'Choose useful outcomes over unnecessary complexity.',
  },
]

const selectedWork = [
  {
    theme: 'Clarity from ambiguity',
    title: 'From unclear intent to a billing capability',
    summary: 'Clarifying requirements, responsibilities and financial controls.',
    href: '/projects/billing-transformation/',
  },
  {
    theme: 'Fix causes, not symptoms',
    title: 'Solving the cause, not the ticket',
    summary: 'Automating a recurring issue that accounted for half of L2 support volume.',
    href: '/projects/l2-support-automation/',
  },
  {
    theme: 'Connect people, process and technology',
    title: 'Making recruitment more effective',
    summary: 'Improving assessment consistency and hiring outcomes through process redesign.',
    href: '/projects/recruitment-process-transformation/',
  },
]

const featuredWriting = [
  {
    category: 'Problem Solving',
    title: 'The Requirements Graveyard',
    summary: 'Why delivery problems often begin before code.',
    href: '/blog/the-requirements-graveyard/',
  },
  {
    category: 'AI & Future of Work',
    title: 'Architecture Assurance: Reconciling Intent Across the Distributed Web',
    summary: 'How distributed artefacts drift apart.',
    href: '/ai-insights/architecture_assurance_article/',
  },
  {
    category: 'AI & Future of Work',
    title: 'The Hidden Cost of AI at Work',
    summary: 'When AI shifts the burden to review and verification.',
    href: '/ai-insights/the-hidden-cost-of-ai-at-work-part-1/',
  },
]

export default function Home() {
  return (
    <>
      <RedirectHandler />
      <Nav />
      <main>
        {/* 1. Compact Hero */}
        <section className="bg-[#FAF7F2] pt-24 pb-12 sm:pt-28 sm:pb-16 border-b border-ink-200/60">
          <div className="max-w-5xl mx-auto px-6">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-[#D4791A]" />
                <span className="font-sans text-xs tracking-[0.18em] uppercase text-[#B85D0E] font-medium">
                  Curiosity · Clarity · Practical impact
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#0F4C5C] leading-[1.12] mb-5">
                Complex problems rarely come with clear instructions.
              </h1>

              <p className="font-body text-base sm:text-lg text-ink-700 leading-relaxed mb-7 max-w-2xl">
                I&apos;ve spent my career navigating uncertainty, connecting business and technology
                perspectives, and finding practical ways forward. This is where I share the
                problems, ideas and experiences that have shaped how I think.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/work/"
                  className="inline-flex items-center gap-2 bg-[#0F4C5C] text-white font-sans font-medium text-sm px-6 min-h-[44px] rounded-sm hover:bg-[#1B7A8A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4791A]"
                >
                  Explore my work <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link
                  href="/writing/"
                  className="inline-flex items-center gap-2 border border-[#0F4C5C] text-[#0F4C5C] bg-white font-sans font-medium text-sm px-6 min-h-[44px] rounded-sm hover:bg-[#FDF9F3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C]"
                >
                  Read my thinking
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2. How I approach problems */}
        <section aria-labelledby="approach-heading" className="bg-[#FDF9F3] py-14 sm:py-16 border-b border-ink-200/60">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
              <div>
                <h2
                  id="approach-heading"
                  className="font-display text-2xl sm:text-3xl font-bold text-[#0F4C5C]"
                >
                  How I approach problems
                </h2>
              </div>
              <Link
                href="/thinking/"
                className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#B85D0E] hover:text-[#0F4C5C] transition-colors py-1"
              >
                More about my approach <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {approachItems.map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-ink-200/80 rounded-sm p-6"
                >
                  <h3 className="font-display text-lg font-bold text-[#0F4C5C] mb-2">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm text-ink-700 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Selected work */}
        <section aria-labelledby="selected-work-heading" className="bg-[#FAF7F2] py-14 sm:py-16 border-b border-ink-200/60">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
              <h2
                id="selected-work-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-[#0F4C5C]"
              >
                Selected work
              </h2>
              <Link
                href="/work/"
                className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#B85D0E] hover:text-[#0F4C5C] transition-colors py-1"
              >
                All work <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {selectedWork.map((work) => (
                <Link
                  key={work.href}
                  href={work.href}
                  className="group bg-white border border-ink-200/80 rounded-sm p-6 flex flex-col card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C]"
                >
                  <span className="font-sans text-xs font-semibold text-[#B85D0E] mb-2">
                    {work.theme}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0F4C5C] leading-snug mb-2 group-hover:text-[#1B7A8A] transition-colors">
                    {work.title}
                  </h3>
                  <p className="font-body text-sm text-ink-700 leading-relaxed mb-4 flex-1">
                    {work.summary}
                  </p>
                  <span className="inline-flex items-center gap-1 font-sans text-xs font-medium text-[#0F4C5C]">
                    Read case study <ArrowRight size={12} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Ideas & perspectives */}
        <section aria-labelledby="ideas-heading" className="bg-white py-14 sm:py-16 border-b border-ink-200/60">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
              <h2
                id="ideas-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-[#0F4C5C]"
              >
                Ideas &amp; perspectives
              </h2>
              <div className="flex flex-wrap gap-5">
                <Link
                  href="/writing/"
                  className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#0F4C5C] hover:text-[#B85D0E] transition-colors py-1"
                >
                  Explore all writing <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <Link
                  href="/writing/ai-future-of-work/"
                  className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#B85D0E] hover:text-[#0F4C5C] transition-colors py-1"
                >
                  Read AI insights <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {featuredWriting.map((article) => (
                <Link
                  key={article.href}
                  href={article.href}
                  className="group bg-[#FAF7F2] border border-ink-200/80 rounded-sm p-6 flex flex-col card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C]"
                >
                  <span className="font-sans text-xs font-semibold text-[#B85D0E] mb-2">
                    {article.category}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0F4C5C] leading-snug mb-2 group-hover:text-[#1B7A8A] transition-colors">
                    {article.title}
                  </h3>
                  <p className="font-body text-sm text-ink-700 leading-relaxed mb-4 flex-1">
                    {article.summary}
                  </p>
                  <span className="inline-flex items-center gap-1 font-sans text-xs font-medium text-[#0F4C5C]">
                    Read article <ArrowRight size={12} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Brief personal closing and contact */}
        <section id="contact" aria-labelledby="closing-heading" className="bg-[#0F4C5C] text-white py-14 sm:py-16">
          <div className="max-w-5xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2
                  id="closing-heading"
                  className="font-display text-2xl sm:text-3xl font-bold mb-3"
                >
                  More than a job title.
                </h2>
                <p className="font-body text-sm sm:text-base text-white/85 leading-relaxed">
                  I&apos;m Ganesh. A curious problem solver, lifelong learner and cricket coach. My
                  career has crossed roles and industries, but the most interesting part has always
                  been the challenge in front of me and the people working through it together.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 md:justify-end">
                <Link
                  href="/about/"
                  className="inline-flex items-center gap-2 border border-white/40 text-white font-sans font-medium text-sm px-5 min-h-[44px] rounded-sm hover:bg-white/10 transition-colors"
                >
                  My story <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <a
                  href="mailto:g.chandrawale@gmail.com"
                  className="inline-flex items-center gap-2 bg-white text-[#0F4C5C] font-sans font-medium text-sm px-5 min-h-[44px] rounded-sm hover:bg-amber-100 transition-colors"
                >
                  <Mail size={15} aria-hidden="true" /> Get in touch
                </a>
                <a
                  href="https://www.linkedin.com/in/ganesh-chandrawale-7b734433/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center justify-center border border-white/35 text-white min-w-[44px] min-h-[44px] rounded-sm hover:bg-white/10 transition-colors"
                >
                  <Linkedin size={16} aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/ganeshchandrawale"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center justify-center border border-white/35 text-white min-w-[44px] min-h-[44px] rounded-sm hover:bg-white/10 transition-colors"
                >
                  <Github size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
