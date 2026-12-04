export type Post = {
  slug: string
  title: string
  date: string
  summary: string
  tags: string[]
  body: string
  readingMinutes: number
}

type Frontmatter = {
  title?: string
  date?: string
  summary?: string
  tags?: string[]
  draft?: string
}

function unquote(value: string): string {
  const trimmed = value.trim()
  if (trimmed.length >= 2) {
    const first = trimmed[0]
    const last = trimmed[trimmed.length - 1]
    if ((first === '"' && last === '"') || (first === "'" && last === "'")) {
      return trimmed.slice(1, -1)
    }
  }
  return trimmed
}

/** Splits "a, b, \"c, d\"" without breaking quoted commas. */
function splitList(value: string): string[] {
  const items: string[] = []
  let current = ''
  let quote: string | null = null

  for (const char of value) {
    if (quote) {
      current += char
      if (char === quote) quote = null
      continue
    }
    if (char === '"' || char === "'") {
      quote = char
      current += char
      continue
    }
    if (char === ',') {
      items.push(current)
      current = ''
      continue
    }
    current += char
  }
  if (current.trim()) items.push(current)
  return items.map(unquote).filter(Boolean)
}

/**
 * Minimal YAML frontmatter parser. Supports scalars, inline lists (`[a, b]`)
 * and block lists (`- a`), which is what Sveltia/Decap CMS writes.
 */
function parseFrontmatter(raw: string): { data: Frontmatter; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw)
  if (!match) return { data: {}, body: raw }

  const data: Record<string, string | string[]> = {}
  let listKey: string | null = null

  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim() || line.trimStart().startsWith('#')) continue

    const item = /^\s*-\s+(.*)$/.exec(line)
    if (item && listKey && Array.isArray(data[listKey])) {
      const value = unquote(item[1])
      if (value) (data[listKey] as string[]).push(value)
      continue
    }

    const field = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line)
    if (!field) {
      listKey = null
      continue
    }

    const [, key, rawValue] = field
    const value = rawValue.trim()
    if (!value) {
      data[key] = []
      listKey = key
      continue
    }

    const listMatch = /^\[(.*)\]$/.exec(value)
    data[key] = listMatch ? splitList(listMatch[1]) : unquote(value)
    listKey = null
  }

  return {
    data: data as Frontmatter,
    body: match[2].trimStart(),
  }
}

const files = import.meta.glob('../../content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function isDraft(value: string | undefined): boolean {
  if (!value) return false
  return ['true', 'yes', 'on', '1'].includes(value.toLowerCase())
}

export const posts: Post[] = Object.entries(files)
  .map(([file, raw]) => {
    const { data, body } = parseFrontmatter(raw)
    const words = body.split(/\s+/).filter(Boolean).length
    return {
      slug: file.split('/').pop()!.replace(/\.md$/, ''),
      title: typeof data.title === 'string' && data.title ? data.title : 'Başlıksız',
      date: typeof data.date === 'string' ? data.date : '',
      summary: typeof data.summary === 'string' ? data.summary : '',
      tags: Array.isArray(data.tags) ? data.tags : [],
      body,
      readingMinutes: Math.max(1, Math.round(words / 200)),
      draft: isDraft(typeof data.draft === 'string' ? data.draft : undefined),
    }
  })
  .filter((post) => !post.draft)
  .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title, 'tr'))
  .map(({ draft: _draft, ...post }) => post)

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug)
}

/** Previous = daha yeni yazı, next = daha eski yazı (liste yeniden eskiye sıralı). */
export function getAdjacentPosts(slug: string): { previous?: Post; next?: Post } {
  const index = posts.findIndex((post) => post.slug === slug)
  if (index === -1) return {}
  return {
    previous: index > 0 ? posts[index - 1] : undefined,
    next: index < posts.length - 1 ? posts[index + 1] : undefined,
  }
}

export function formatDate(date: string): string {
  if (!date) return ''
  // `new Date('2026-11-28')` is UTC midnight; in negative offsets it renders
  // the previous day. Append a local midnight unless a time is present.
  const parsed = new Date(date.includes('T') ? date : `${date}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return date
  return new Intl.DateTimeFormat('tr-TR', { dateStyle: 'long' }).format(parsed)
}

/** Markdown'ı meta açıklaması için düz metne indirger. */
export function excerpt(markdown: string, limit = 160): string {
  const text = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[.*?\]\(.*?\)/g, ' ')
    .replace(/\[(.*?)\]\(.*?\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`~|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (text.length <= limit) return text
  return `${text.slice(0, limit).replace(/\s+\S*$/, '')}…`
}
