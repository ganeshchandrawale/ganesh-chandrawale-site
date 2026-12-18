import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import WritingIndexClient from '@/components/WritingIndexClient'
import { getAllPosts } from '@/lib/posts'

export const metadata: Metadata = {
  title: 'Thinking & Writing',
  description:
    'Articles and reflections by Ganesh Chandrawale on problem solving, business and technology, leadership, and AI and the future of work.',
  alternates: { canonical: '/writing/' },
  openGraph: {
    title: 'Thinking & Writing | Ganesh Chandrawale',
    description:
      'Essays and practical notes on problem solving, architecture, leadership, and AI at work.',
    url: 'https://ganeshchandrawale.info/writing/',
    type: 'website',
  },
}

export default function WritingPage() {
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
                Writing
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#0F4C5C] leading-tight mb-4">
              Thinking &amp; Writing
            </h1>
            <p className="font-body text-base text-ink-600 max-w-2xl leading-relaxed">
              Notes from the field on problem solving, business and technology trade-offs,
              leadership, and how AI is changing everyday work.
            </p>
          </header>

          <WritingIndexClient posts={posts} initialCategory="all" />
        </div>
      </main>
      <Footer />
    </>
  )
}
