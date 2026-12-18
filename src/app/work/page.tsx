import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import WorkIndexClient from '@/components/WorkIndexClient'
import { CASE_STUDIES } from '@/lib/projects'

export const metadata: Metadata = {
  title: 'Problems & Outcomes — Work',
  description:
    'Selected case studies by Ganesh Chandrawale, organised by problem-solving themes across billing, settlements, automation, cloud migration, and hiring.',
  alternates: { canonical: '/work/' },
  openGraph: {
    title: 'Problems & Outcomes | Ganesh Chandrawale',
    description:
      'Case studies examining the situation, real problem, approach, outcomes, and trade-offs.',
    url: 'https://ganeshchandrawale.info/work/',
    type: 'website',
  },
}

export default function WorkPage() {
  return (
    <>
      <Nav />
      <main className="min-h-screen bg-[#FAF7F2] pt-24 pb-20">
        <div className="max-w-5xl mx-auto px-6">
          <header className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#D4791A]" />
              <span className="font-sans text-xs tracking-[0.2em] uppercase text-[#B85D0E] font-medium">
                Work
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#0F4C5C] leading-tight mb-4">
              Problems &amp; Outcomes
            </h1>
            <p className="font-body text-base text-ink-600 max-w-2xl leading-relaxed">
              Each piece below looks at the context, what needed to be challenged, how the work was
              approached, and what changed — separating measured milestones from qualitative outcomes.
            </p>
          </header>

          <WorkIndexClient caseStudies={CASE_STUDIES} />
        </div>
      </main>
      <Footer />
    </>
  )
}
