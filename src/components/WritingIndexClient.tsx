'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import {
  WRITING_CATEGORIES,
  WRITING_CATEGORY_MAP,
  THEME_MAP,
  type WritingCategoryId,
} from '@/lib/themes'
import type { PostMeta } from '@/lib/posts'

const INITIAL_PAGE_SIZE = 10

export default function WritingIndexClient({
  posts,
  initialCategory = 'all',
}: {
  posts: PostMeta[]
  initialCategory?: WritingCategoryId | 'all'
}) {
  const [activeCategory, setActiveCategory] = useState<WritingCategoryId | 'all'>(initialCategory)
  const [showAll, setShowAll] = useState(initialCategory !== 'all')

  const filtered =
    activeCategory === 'all'
      ? posts
      : posts.filter((p) => p.writingCategory === activeCategory)

  const visiblePosts = showAll ? filtered : filtered.slice(0, INITIAL_PAGE_SIZE)
  const hasMore = filtered.length > visiblePosts.length

  const handleSelect = (
    e: React.MouseEvent<HTMLAnchorElement>,
    category: WritingCategoryId | 'all',
    href: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    setActiveCategory(category)
    setShowAll(category !== 'all')
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', href)
    }
  }

  return (
    <div>
      {/* Category filter chips — real links for no-JS support, client-filtered when JS is active */}
      <nav aria-label="Filter writing by category" className="flex flex-wrap gap-2 mb-10">
        <Link
          href="/writing/"
          onClick={(e) => handleSelect(e, 'all', '/writing/')}
          aria-current={activeCategory === 'all' ? 'page' : undefined}
          className={`inline-flex items-center font-sans text-xs sm:text-sm font-medium px-4 min-h-[44px] rounded-sm border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C] ${
            activeCategory === 'all'
              ? 'bg-[#0F4C5C] text-white border-[#0F4C5C]'
              : 'bg-white text-ink-700 border-ink-200 hover:border-[#0F4C5C]'
          }`}
        >
          All ({posts.length})
        </Link>

        {WRITING_CATEGORIES.map((cat) => {
          const count = posts.filter((p) => p.writingCategory === cat.id).length
          const active = activeCategory === cat.id
          const href = `/writing/${cat.id}/`
          return (
            <Link
              key={cat.id}
              href={href}
              onClick={(e) => handleSelect(e, cat.id, href)}
              aria-current={active ? 'page' : undefined}
              className={`inline-flex items-center font-sans text-xs sm:text-sm font-medium px-4 min-h-[44px] rounded-sm border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C] ${
                active
                  ? 'bg-[#0F4C5C] text-white border-[#0F4C5C]'
                  : 'bg-white text-ink-700 border-ink-200 hover:border-[#0F4C5C]'
              }`}
            >
              {cat.label} ({count})
            </Link>
          )
        })}
      </nav>

      {/* Active category description */}
      {activeCategory !== 'all' && (
        <p className="font-body text-sm text-ink-600 mb-6 bg-[#FDF9F3] border-l-2 border-[#D4791A] px-4 py-2.5">
          {WRITING_CATEGORY_MAP[activeCategory].description}
        </p>
      )}

      {/* Article list */}
      <div className="space-y-5">
        {visiblePosts.map((post) => {
          const catLabel = WRITING_CATEGORY_MAP[post.writingCategory].label
          const themeLabel = THEME_MAP[post.primaryTheme].title
          const href = `/${post.category}/${post.slug}/`
          return (
            <Link
              key={`${post.category}-${post.slug}`}
              href={href}
              className="group block bg-white border border-ink-200/80 rounded-sm p-6 sm:p-7 card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C]"
            >
              <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                <div className="flex items-center flex-wrap gap-2">
                  <span className="font-sans text-xs font-semibold text-[#B85D0E]">
                    {catLabel}
                  </span>
                  <span className="text-ink-300" aria-hidden="true">·</span>
                  <span className="font-sans text-xs text-ink-500">{themeLabel}</span>
                </div>
                <div className="flex items-center gap-3 font-sans text-xs text-ink-500">
                  <time dateTime={post.date} className="font-mono">
                    {post.date}
                  </time>
                  {post.readTime && <span>{post.readTime}</span>}
                </div>
              </div>

              <h2 className="font-display text-xl font-bold text-[#0F4C5C] leading-snug mb-2 group-hover:text-[#1B7A8A] transition-colors">
                {post.title}
              </h2>

              <p className="font-body text-sm text-ink-700 leading-relaxed mb-4">
                {post.excerpt}
              </p>

              <div className="flex items-center gap-1.5 font-sans text-xs font-medium text-[#B85D0E]">
                Read article <ArrowRight size={12} aria-hidden="true" />
              </div>
            </Link>
          )
        })}
      </div>

      {/* Progressive reveal */}
      {hasMore && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="inline-flex items-center justify-center border border-[#0F4C5C] text-[#0F4C5C] font-sans text-sm font-medium px-6 min-h-[44px] rounded-sm hover:bg-[#0F4C5C] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C]"
          >
            Show all {filtered.length} articles
          </button>
        </div>
      )}
    </div>
  )
}
