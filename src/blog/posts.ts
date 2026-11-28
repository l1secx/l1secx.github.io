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
}

function parseFrontmatter(raw: string): { data: Frontmatter; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw)
  if (!match) return { data: {}, body: raw }

  const data: Record<string, string | string[]> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const field = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line)
    if (!field) continue
    const [, key, value] = field
    const listMatch = /^\[(.*)\]$/.exec(value.trim())
    data[key] = listMatch
      ? listMatch[1].split(',').map((item) => item.trim()).filter(Boolean)
      : value.trim()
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

export const posts: Post[] = Object.entries(files)
  .map(([file, raw]) => {
    const { data, body } = parseFrontmatter(raw)
    const words = body.split(/\s+/).filter(Boolean).length
    return {
      slug: file.split('/').pop()!.replace(/\.md$/, ''),
      title: data.title ?? 'Başlıksız',
      date: data.date ?? '',
      summary: data.summary ?? '',
      tags: Array.isArray(data.tags) ? data.tags : [],
      body,
      readingMinutes: Math.max(1, Math.round(words / 200)),
    }
  })
  .sort((a, b) => b.date.localeCompare(a.date))

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug)
}

export function formatDate(date: string): string {
  if (!date) return ''
  const parsed = new Date(date)
  if (Number.isNaN(parsed.getTime())) return date
  return new Intl.DateTimeFormat('tr-TR', { dateStyle: 'long' }).format(parsed)
}
