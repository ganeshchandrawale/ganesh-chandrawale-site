export type ThemeId =
  | 'clarity-from-ambiguity'
  | 'fix-causes-not-symptoms'
  | 'connect-people-process-tech'
  | 'practical-change-sound-judgment'

export type Theme = {
  id: ThemeId
  title: string
  coreQuestion: string
  summary: string
  colour: string
}

export const THEMES: Theme[] = [
  {
    id: 'clarity-from-ambiguity',
    title: 'Clarity from ambiguity',
    coreQuestion: 'What is the real problem, and what needs to be understood first?',
    summary:
      'Turning vague intent and half-formed requirements into testable, shared understanding before design or code begins.',
    colour: '#0F4C5C',
  },
  {
    id: 'fix-causes-not-symptoms',
    title: 'Fix causes, not symptoms',
    coreQuestion: 'What underlying constraint creates recurring waste or risk?',
    summary:
      'Looking past repeated manual workarounds and support queues to address the structural friction causing them.',
    colour: '#D4791A',
  },
  {
    id: 'connect-people-process-tech',
    title: 'Connect people, process and technology',
    coreQuestion: 'How can differing perspectives become a workable shared approach?',
    summary:
      'Bridging business intent, engineering reality, and human context so teams can move in the same direction.',
    colour: '#1B7A8A',
  },
  {
    id: 'practical-change-sound-judgment',
    title: 'Practical change with sound judgment',
    coreQuestion: 'What trade-offs produce progress without compromising important controls?',
    summary:
      'Choosing proportionate, defensible solutions that respect governance, auditability, and operational reality.',
    colour: '#0F4C5C',
  },
]

export const THEME_MAP: Record<ThemeId, Theme> = Object.fromEntries(
  THEMES.map((t) => [t.id, t])
) as Record<ThemeId, Theme>

export type WritingCategoryId =
  | 'problem-solving'
  | 'business-technology'
  | 'leadership-people'
  | 'ai-future-of-work'
  | 'personal-reflections'

export type WritingCategory = {
  id: WritingCategoryId
  label: string
  description: string
}

export const WRITING_CATEGORIES: WritingCategory[] = [
  {
    id: 'problem-solving',
    label: 'Problem Solving',
    description: 'Defining the real problem, requirements readiness, and why projects stall.',
  },
  {
    id: 'business-technology',
    label: 'Business & Technology',
    description: 'Architecture trade-offs, delivery models, and proportionate design decisions.',
  },
  {
    id: 'leadership-people',
    label: 'Leadership & People',
    description: 'Hiring, storytelling, stepping into gaps, and helping teams work better together.',
  },
  {
    id: 'ai-future-of-work',
    label: 'AI & Future of Work',
    description: 'Practical observations on AI adoption, review burden, governance, and changing roles.',
  },
  {
    id: 'personal-reflections',
    label: 'Personal Reflections',
    description: 'Career lessons, navigating uncertainty, and reflections from the field.',
  },
]

export const WRITING_CATEGORY_MAP: Record<WritingCategoryId, WritingCategory> =
  Object.fromEntries(WRITING_CATEGORIES.map((c) => [c.id, c])) as Record<
    WritingCategoryId,
    WritingCategory
  >
