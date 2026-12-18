import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import WritingIndexClient from '@/components/WritingIndexClient'
import { getAllPosts } from '@/lib/posts'
import {
  WRITING_CATEGORIES,
  WRITING_CATEGORY_MAP,
  type WritingCategoryId,
} from '@/lib/themes'

export async function generateStaticParams() {
  return WRITING_CATEGORIES.map((c) => ({ category: c.id }))
}

export async function generateMetadata({
  params,
}: {
  params: { category: string }
}): Promise<Metadata> {
  const cat = WRITING_CATEGORY_MAP[params.category as WritingCategoryId]
  if (!cat) return {}
  return {
    title: `${cat.label} — Thinking & Writing`,
    description: cat.description,
    alternates: { canonical: `/writing/${cat.id}/` },
    openGraph: {
      title: `${cat.label} | Ganesh Chandrawale`,
      description: cat.description,
      url: `https://ganeshchandrawale.info/writing/${cat.id}/`,
      type: 'website',
    },
  }
}

export default function WritingCategoryPage({
  params,
}: {
  params: { category: string }
}) {
  const cat = WRITING_CATEGORY_MAP[params.category as WritingCategoryId]
  if (!cat) notFound()

  const posts = getAllPosts()

  return (
    <>
      <Nav />
      <main className="min-h-screen bg-[#FAF7F2] pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          <header className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#D4791A]" />
              <span className="font-sans text-xs tracking-[0.2em] uppercase text-[#B85D0E] font-medium">
                Writing · {cat.label}
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#0F4C5C] leading-tight mb-4">
              Thinking &amp; Writing
            </h1>
            <p className="font-body text-base text-ink-600 max-w-2xl leading-relaxed">
              {cat.description}
            </p>
          </header>

          <WritingIndexClient posts={posts} initialCategory={cat.id} />
        </div>
      </main>
      <Footer />
    </>
  )
}
