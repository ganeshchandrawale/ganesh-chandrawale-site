import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { parseMarkdown } from '@/lib/markdown'
import { CASE_STUDIES, getCaseStudyBySlug } from '@/lib/projects'
import { THEME_MAP } from '@/lib/themes'

const BASE_URL = 'https://ganeshchandrawale.info'

export async function generateStaticParams() {
  return CASE_STUDIES.map((project) => ({
    slug: project.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const project = getCaseStudyBySlug(params.slug)
  if (!project) return {}

  return {
    title: `${project.title} — Problems & Outcomes`,
    description: project.subtitle,
    alternates: { canonical: `/projects/${project.slug}/` },
    openGraph: {
      title: `${project.title} | Ganesh Chandrawale`,
      description: project.subtitle,
      url: `${BASE_URL}/projects/${project.slug}/`,
      type: 'article',
    },
  }
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getCaseStudyBySlug(params.slug)
  if (!project) notFound()

  const theme = THEME_MAP[project.primaryTheme]

  return (
    <>
      <Nav />
      <main className="min-h-screen bg-[#FAF7F2] pt-24 pb-20">
        <article className="max-w-2xl mx-auto px-6">
          <Link
            href="/work/"
            className="inline-flex items-center gap-2 font-sans text-sm font-medium text-[#B85D0E] hover:text-[#0F4C5C] transition-colors mb-8 py-2"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to Problems &amp; Outcomes
          </Link>

          {/* Header block */}
          <header className="mb-8">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
              <span className="font-sans text-xs font-semibold text-[#B85D0E]">
                {theme.title}
              </span>
              <span className="font-sans text-xs text-ink-500">
                {project.context} · {project.period}
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#0F4C5C] leading-tight mb-4">
              {project.title}
            </h1>
            <p className="font-body text-lg sm:text-xl text-ink-700 leading-relaxed mb-5 border-l-4 border-[#D4791A] pl-4">
              {project.subtitle}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.secondaryTags.map((tag) => (
                <span
                  key={tag}
                  className="font-sans text-xs text-ink-600 bg-white border border-ink-200 px-2.5 py-1 rounded-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-10" aria-hidden="true">
            <div className="h-px flex-1 bg-ink-200" />
            <div className="w-2 h-2 rounded-full bg-[#D4791A]" />
            <div className="h-px flex-1 bg-ink-200" />
          </div>

          {/* Standardised case study body */}
          <div
            className="prose-article"
            dangerouslySetInnerHTML={{ __html: parseMarkdown(project.content) }}
          />
        </article>
      </main>
      <Footer />
    </>
  )
}
