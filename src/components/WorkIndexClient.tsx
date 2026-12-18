'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { THEMES, THEME_MAP, type ThemeId } from '@/lib/themes'
import type { CaseStudy } from '@/lib/projects'

export default function WorkIndexClient({
  caseStudies,
}: {
  caseStudies: CaseStudy[]
}) {
  const [selectedTheme, setSelectedTheme] = useState<ThemeId | 'all'>('all')

  const filtered =
    selectedTheme === 'all'
      ? caseStudies
      : caseStudies.filter((c) => c.primaryTheme === selectedTheme)

  return (
    <div>
      {/* Thematic filter bar */}
      <div
        role="group"
        aria-label="Filter case studies by theme"
        className="flex flex-wrap gap-2 mb-10"
      >
        <button
          type="button"
          onClick={() => setSelectedTheme('all')}
          aria-pressed={selectedTheme === 'all'}
          className={`font-sans text-xs sm:text-sm font-medium px-4 min-h-[44px] rounded-sm border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C] ${
            selectedTheme === 'all'
              ? 'bg-[#0F4C5C] text-white border-[#0F4C5C]'
              : 'bg-white text-ink-700 border-ink-200 hover:border-[#0F4C5C]'
          }`}
        >
          All themes ({caseStudies.length})
        </button>
        {THEMES.map((theme) => {
          const count = caseStudies.filter((c) => c.primaryTheme === theme.id).length
          const active = selectedTheme === theme.id
          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => setSelectedTheme(theme.id)}
              aria-pressed={active}
              className={`font-sans text-xs sm:text-sm font-medium px-4 min-h-[44px] rounded-sm border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C] ${
                active
                  ? 'bg-[#0F4C5C] text-white border-[#0F4C5C]'
                  : 'bg-white text-ink-700 border-ink-200 hover:border-[#0F4C5C]'
              }`}
            >
              {theme.title} ({count})
            </button>
          )
        })}
      </div>

      {/* Case study grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {filtered.map((study) => {
          const theme = THEME_MAP[study.primaryTheme]
          return (
            <Link
              key={study.slug}
              href={`/projects/${study.slug}/`}
              className="group bg-white border border-ink-200/80 rounded-sm p-6 sm:p-7 flex flex-col card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C]"
            >
              <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                <span className="font-sans text-xs font-semibold text-[#B85D0E]">
                  {theme.title}
                </span>
                <span className="font-sans text-xs text-ink-500">{study.period}</span>
              </div>

              <h2 className="font-display text-xl font-bold text-[#0F4C5C] leading-snug mb-1 group-hover:text-[#1B7A8A] transition-colors">
                {study.title}
              </h2>
              <div className="font-sans text-xs text-ink-500 mb-3">{study.context}</div>

              <p className="font-body text-sm text-ink-700 leading-relaxed mb-5 flex-1">
                {study.summary}
              </p>

              {/* Secondary tags */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {study.secondaryTags.map((tag) => (
                  <span
                    key={tag}
                    className="font-sans text-[11px] text-ink-600 bg-[#FAF7F2] border border-ink-200 px-2 py-0.5 rounded-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-1.5 font-sans text-xs font-medium text-[#B85D0E]">
                Read case study <ArrowRight size={12} aria-hidden="true" />
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
