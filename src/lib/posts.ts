import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type { ThemeId, WritingCategoryId } from './themes'

export type PostMeta = {
  slug: string
  title: string
  date: string
  excerpt: string
  category: 'blog' | 'ai-insights'
  writingCategory: WritingCategoryId
  primaryTheme: ThemeId
  secondaryTags: string[]
  readTime?: string
  linkedinPost?: boolean
  image?: string
}

export type Post = PostMeta & {
  content: string
}

type ArticleClassification = {
  writingCategory: WritingCategoryId
  primaryTheme: ThemeId
  secondaryTags: string[]
}

const ARTICLE_CLASSIFICATIONS: Record<string, ArticleClassification> = {
  // Blog posts
  'the-requirements-graveyard': {
    writingCategory: 'problem-solving',
    primaryTheme: 'clarity-from-ambiguity',
    secondaryTags: ['Architecture', 'Delivery'],
  },
  'why-projects-fail': {
    writingCategory: 'problem-solving',
    primaryTheme: 'fix-causes-not-symptoms',
    secondaryTags: ['Delivery', 'Business & Tech'],
  },
  'generic-vs-specific-api': {
    writingCategory: 'business-technology',
    primaryTheme: 'practical-change-sound-judgment',
    secondaryTags: ['Architecture', 'API Design'],
  },
  'ferrari-toyota-analogy': {
    writingCategory: 'business-technology',
    primaryTheme: 'practical-change-sound-judgment',
    secondaryTags: ['Architecture', 'Trade-offs'],
  },
  'waterfall-agile-specdriven': {
    writingCategory: 'business-technology',
    primaryTheme: 'practical-change-sound-judgment',
    secondaryTags: ['Delivery', 'Regulated Industries'],
  },
  'hiring-smarter-not-harder': {
    writingCategory: 'leadership-people',
    primaryTheme: 'connect-people-process-tech',
    secondaryTags: ['Leadership', 'Hiring'],
  },
  'story-telling': {
    writingCategory: 'leadership-people',
    primaryTheme: 'connect-people-process-tech',
    secondaryTags: ['Leadership', 'Communication'],
  },
  'cricket-leadership': {
    writingCategory: 'leadership-people',
    primaryTheme: 'connect-people-process-tech',
    secondaryTags: ['Leadership', 'Continuous Learning'],
  },
  'imposter-syndrome-vs-delivery': {
    writingCategory: 'personal-reflections',
    primaryTheme: 'clarity-from-ambiguity',
    secondaryTags: ['Continuous Learning', 'Leadership'],
  },
  'which-architect-am-i-exactly': {
    writingCategory: 'personal-reflections',
    primaryTheme: 'connect-people-process-tech',
    secondaryTags: ['Architecture', 'Leadership'],
  },
  'it-uncertainty-2026': {
    writingCategory: 'personal-reflections',
    primaryTheme: 'practical-change-sound-judgment',
    secondaryTags: ['Continuous Learning', 'Leadership'],
  },

  // AI Insights
  'the-hidden-cost-of-ai-at-work-part-2': {
    writingCategory: 'ai-future-of-work',
    primaryTheme: 'connect-people-process-tech',
    secondaryTags: ['AI', 'Communication'],
  },
  'the-hidden-cost-of-ai-at-work-part-1': {
    writingCategory: 'ai-future-of-work',
    primaryTheme: 'practical-change-sound-judgment',
    secondaryTags: ['AI', 'Delivery'],
  },
  'metadata-management': {
    writingCategory: 'ai-future-of-work',
    primaryTheme: 'fix-causes-not-symptoms',
    secondaryTags: ['AI', 'Architecture'],
  },
  'enterprise-ai-architectures-2026': {
    writingCategory: 'ai-future-of-work',
    primaryTheme: 'practical-change-sound-judgment',
    secondaryTags: ['AI', 'Architecture'],
  },
  'ai-job-evolution': {
    writingCategory: 'ai-future-of-work',
    primaryTheme: 'connect-people-process-tech',
    secondaryTags: ['AI', 'Leadership'],
  },
  'ai_enabled_api_governance': {
    writingCategory: 'ai-future-of-work',
    primaryTheme: 'fix-causes-not-symptoms',
    secondaryTags: ['AI', 'Architecture'],
  },
  'architecture_assurance_article': {
    writingCategory: 'ai-future-of-work',
    primaryTheme: 'practical-change-sound-judgment',
    secondaryTags: ['AI', 'Architecture'],
  },
  'page-views-to-purpose': {
    writingCategory: 'ai-future-of-work',
    primaryTheme: 'clarity-from-ambiguity',
    secondaryTags: ['AI', 'Business & Tech'],
  },
  'architectural-audit-amazon-kiro': {
    writingCategory: 'ai-future-of-work',
    primaryTheme: 'fix-causes-not-symptoms',
    secondaryTags: ['AI', 'Architecture'],
  },
  'ai-industry-indian-road': {
    writingCategory: 'ai-future-of-work',
    primaryTheme: 'clarity-from-ambiguity',
    secondaryTags: ['AI', 'Continuous Learning'],
  },
  'riding-technology-waves': {
    writingCategory: 'ai-future-of-work',
    primaryTheme: 'practical-change-sound-judgment',
    secondaryTags: ['AI', 'Continuous Learning'],
  },
}

const blogDir = path.join(process.cwd(), 'content/blog')
const aiDir = path.join(process.cwd(), 'content/ai-insights')

function getPostsFromDir(dir: string, category: 'blog' | 'ai-insights'): PostMeta[] {
  if (!fs.existsSync(dir)) return []
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md'))
  return files
    .map((file) => {
      const slug = file.replace(/\.md$/, '')
      const raw = fs.readFileSync(path.join(dir, file), 'utf8')
      const { data } = matter(raw)
      const classification = ARTICLE_CLASSIFICATIONS[slug] || {
        writingCategory: category === 'ai-insights' ? 'ai-future-of-work' : 'problem-solving',
        primaryTheme: 'clarity-from-ambiguity',
        secondaryTags: [],
      }
      return {
        slug,
        title: data.title || slug,
        date: data.date || '',
        excerpt: data.excerpt || '',
        category,
        writingCategory: classification.writingCategory,
        primaryTheme: classification.primaryTheme,
        secondaryTags: classification.secondaryTags,
        readTime: data.readTime || '3 min read',
        linkedinPost: data.linkedinPost || false,
        image: data.image || null,
      }
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getAllBlogPosts(): PostMeta[] {
  return getPostsFromDir(blogDir, 'blog')
}

export function getAllAIInsights(): PostMeta[] {
  return getPostsFromDir(aiDir, 'ai-insights')
}

export function getAllPosts(): PostMeta[] {
  return [...getAllBlogPosts(), ...getAllAIInsights()].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )
}

export function getPostHref(post: Pick<PostMeta, 'slug' | 'category'>): string {
  return `/${post.category}/${post.slug}/`
}

export function getPost(slug: string, category: 'blog' | 'ai-insights'): Post | null {
  const dir = category === 'blog' ? blogDir : aiDir
  const filePath = path.join(dir, `${slug}.md`)
  if (!fs.existsSync(filePath)) return null
  const raw = fs.readFileSync(filePath, 'utf8')
  const { data, content } = matter(raw)
  const classification = ARTICLE_CLASSIFICATIONS[slug] || {
    writingCategory: category === 'ai-insights' ? 'ai-future-of-work' : 'problem-solving',
    primaryTheme: 'clarity-from-ambiguity',
    secondaryTags: [],
  }
  return {
    slug,
    title: data.title || slug,
    date: data.date || '',
    excerpt: data.excerpt || '',
    category,
    writingCategory: classification.writingCategory,
    primaryTheme: classification.primaryTheme,
    secondaryTags: classification.secondaryTags,
    readTime: data.readTime || '3 min read',
    linkedinPost: data.linkedinPost || false,
    image: data.image || null,
    content,
  }
}
