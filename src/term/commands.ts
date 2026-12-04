import { COMMAND_LIST, COMMAND_COUNT } from './data/names.ts'
import { VARIANTS, VARIANT_COUNT } from './data/variants.ts'
import type { Variant } from './variant.ts'
import { resolvePath, listDir, readFile, directoryNames } from './fs.ts'

export type Line = { text: string; kind?: 'out' | 'err' | 'muted' | 'cmd' | 'dir'; cwd?: string }

export type CommandContext = {
  cwd: string
  history: string[]
}

export type CommandResult = {
  lines: Line[]
  cwd?: string
  clear?: boolean
}

/** Bare invocation of every known command + one curated flag record each. */
export const TOTAL_RECORDS: number = COMMAND_COUNT + VARIANT_COUNT

const knownCommands = new Set(COMMAND_LIST)
const variantsByCmd = new Map<string, Variant[]>()
for (const variant of VARIANTS) {
  const list = variantsByCmd.get(variant.cmd) ?? []
  list.push(variant)
  variantsByCmd.set(variant.cmd, list)
}

const helpLines: Line[] = [
  { text: `sahte kabuk — ${TOTAL_RECORDS} kayıt: ${COMMAND_COUNT} komut + ${VARIANT_COUNT} bayrak biçimi.` },
  { text: 'popüler: ls -la, cat, cd, help nmap, nmap -sV, git log --oneline, docker ps -a, dig +short' },
  { text: 'yazılar: ls ile not dizinlerine bak, cat ile oku.' },
  { text: 'ipuçları: yukarı ok geçmiş, sekme tamamlar (komut ve bayrak), Ctrl+L temizler.' },
  { text: "bir komutun tüm biçimleri için 'help <komut>' yaz.", kind: 'muted' },
  { text: 'bu terminal simülasyondur; makineye bağlantı yok.', kind: 'muted' },
]

const NOT_FOUND = (cmd: string): Line => ({
  text: `bash: ${cmd}: command not found — 'help' dene`,
  kind: 'err',
})

const FAKE_TEMPLATES: Array<(cmd: string) => Line[]> = [
  (cmd) => [{ text: `${cmd} v1.4.2 — simülasyon modunda çalışıyor.` }],
  (cmd) => [{ text: `${cmd}: işlem tamamlandı (exit 0) — sahte terminal.` }],
  (cmd) => [
    { text: `${cmd}: sahte çıktı üretildi.` },
    { text: 'bu terminal gerçek bir makineye bağlı değil.', kind: 'muted' },
  ],
]

const NEOFETCH_LINES: Line[] = [
  { text: '     .-"-.        l1sec@research' },
  { text: '    /  +  \\       ────────────────────────' },
  { text: '   |   |   |      OS: NixOS 25.11 (simülasyon)' },
  { text: '    \\  +  /       Kernel: 6.12.4-l1sec' },
  { text: `     '-.-'        Shell: fake-sh 2.0 · Records: ${TOTAL_RECORDS}` },
]

/** Builtins run before variant matching: shell semantics and jokes stay exact. */
const FIRST_BUILTINS = new Set([
  'clear', 'exit', 'cd', 'cat', 'sudo', 'rm', 'echo', 'history', 'help', 'man',
  'pwd', 'whoami', 'id', 'uname', 'hostname', 'uptime', 'date', 'env', 'neofetch', 'fastfetch',
  'cowsay', 'cowthink', 'cmatrix', 'ls', 'df', 'free', 'ps', 'git', 'curl',
  'wget', 'httpx', 'nmap', 'ping',
])

function typedFlags(args: string[]): string[] {
  return args.filter((arg) => arg.startsWith('-') || arg.startsWith('+'))
}

function typedTokens(args: string[]): string[] {
  return args.filter((arg) => !arg.startsWith('-') && !arg.startsWith('+'))
}

type VariantMatch = { variant: Variant; target: string }

function matchVariant(cmd: string, args: string[]): VariantMatch | null {
  const candidates = variantsByCmd.get(cmd)
  if (!candidates) return null

  const flags = typedFlags(args)
  const tokens = typedTokens(args)
  let best: { score: number; match: VariantMatch } | null = null

  for (const variant of candidates) {
    const variantFlags = typedFlags(variant.tokens)
    const variantTokens = typedTokens(variant.tokens)

    if (!variantFlags.every((flag) => flags.includes(flag))) continue
    if (!variantTokens.every((token) => tokens.includes(token))) continue

    const extras = tokens.filter((token) => !variantTokens.includes(token))
    if (!variant.target && extras.length > 0) continue
    if (extras.length > 2) continue
    // An argument-free record must not swallow a bare invocation.
    if (variant.tokens.length === 0 && flags.length === 0 && extras.length === 0) continue

    const score = variantFlags.length + variantTokens.length
    const target = extras.length > 0 ? extras.join(' ') : variant.defaultTarget ?? ''
    if (!best || score > best.score) best = { score, match: { variant, target } }
  }

  return best?.match ?? null
}

function substitute(output: string[], target: string): Line[] {
  const filled = target || 'target.local'
  return output.map((text) => ({ text: text.replace(/\{target\}/g, filled) }))
}

function levenshtein(a: string, b: string): number {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    let previous = row[0]
    row[0] = i
    for (let j = 1; j <= b.length; j++) {
      const temp = row[j]
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, previous + (a[i - 1] === b[j - 1] ? 0 : 1))
      previous = temp
    }
  }
  return row[b.length]
}

function suggestCommand(cmd: string): string | null {
  let best: { name: string; distance: number } | null = null
  for (const name of COMMAND_LIST) {
    if (Math.abs(name.length - cmd.length) > 2) continue
    const distance = levenshtein(cmd, name)
    if (distance <= 2 && (!best || distance < best.distance)) best = { name, distance }
  }
  return best?.name ?? null
}

function helpFor(cmd: string): Line[] {
  const variants = variantsByCmd.get(cmd)
  if (!variants || variants.length === 0) {
    return [
      { text: `${cmd}: özel kayıt yok — temel biçim sahte şablonla çalışır.` },
      { text: `denemek için: ${cmd} --help`, kind: 'muted' },
    ]
  }
  const shown = variants.slice(0, 14)
  return [
    { text: `${cmd} — kayıtlı ${variants.length} biçim:` },
    ...shown.map((variant) => ({
      text: `  ${variant.tokens.length > 0 ? variant.tokens.join(' ') : '(temel + hedef)'}  — ${variant.description}`,
    })),
    ...(variants.length > 14 ? [{ text: `  … ve ${variants.length - 14} biçim daha`, kind: 'muted' as const }] : []),
  ]
}

const FIRST_HANDLERS: Record<string, (args: string[], ctx: CommandContext) => Line[]> = {
  help: (args) => (args.length > 0 ? helpFor(args[0]) : helpLines),
  man: (args) => (args.length > 0 ? helpFor(args[0]) : [{ text: 'What manual page do you want?' }]),
  cd: () => [],
  cat: (args, ctx) => {
    if (args.length === 0) return [{ text: 'cat: dosya adı gerekli', kind: 'err' }]
    const path = resolvePath(ctx.cwd, args[0])
    if (listDir(path)) return [{ text: `cat: ${args[0]}: Is a directory`, kind: 'err' }]
    const content = readFile(path)
    if (!content) return [{ text: `cat: ${args[0]}: No such file or directory`, kind: 'err' }]
    return content.split('\n').map((text) => ({ text }))
  },
  echo: (args) => [{ text: args.join(' ') }],
  pwd: (_args, ctx) => [{ text: ctx.cwd }],
  whoami: () => [{ text: 'l1sec' }],
  id: () => [{ text: 'uid=1000(l1sec) gid=1000(research) groups=1000(research),27(sudo)' }],
  uname: (args) =>
    args.includes('-a')
      ? [{ text: 'Linux research 6.12.4-l1sec #1-NixOS SMP PREEMPT_DYNAMIC x86_64 GNU/Linux' }]
      : [{ text: 'Linux' }],
  hostname: () => [{ text: 'research' }],
  date: () => [{ text: new Intl.DateTimeFormat('tr-TR', { dateStyle: 'full', timeStyle: 'medium' }).format(new Date()) }],
  uptime: () => [{ text: ' 14:32:01 up 4 days, 3:12,  1 user,  load average: 0.42, 0.35, 0.31' }],
  history: (_args, ctx) =>
    ctx.history.map((entry, index) => ({ text: `  ${String(index + 1).padStart(3, ' ')}  ${entry}` })),
  sudo: (args) => {
    if (args.length === 0) return [{ text: 'usage: sudo <command>', kind: 'err' }]
    if (args.join(' ').includes('rm')) return [{ text: 'sudo: bu simülasyonda silme işlemi iptal edildi.', kind: 'err' }]
    return [{ text: 'l1sec is not in the sudoers file. This incident will be reported.', kind: 'err' }]
  },
  rm: (args) => {
    if (args.join(' ').includes('-rf /'))
      return [{ text: "rm: '/' silinemedi: simülasyon katmanı koruyor. Nice try.", kind: 'err' }]
    return [{ text: 'rm: sahte dosya sistemi salt okunur.', kind: 'err' }]
  },
  exit: () => [{ text: 'logout — ama bu terminal sayfanın parçası, buradan çıkış yok.' }],
  cowsay: (args) => cowsayLines(args.join(' ')),
  cowthink: (args) => cowsayLines(args.join(' ') || 'hmm'),
  cmatrix: () => [{ text: 'Ctrl+C ile çıkılırdı... burada sadece bir kez akıyor.' }, ...matrixLines()],
  neofetch: () => NEOFETCH_LINES,
  fastfetch: () => NEOFETCH_LINES,
  env: () => [
    { text: 'SHELL=/bin/fake-sh' },
    { text: 'USER=l1sec' },
    { text: 'HOST=research' },
    { text: 'TERM=xterm-acid' },
    { text: 'SIMULATION=1' },
  ],
}

function cowsayLines(text: string): Line[] {
  const message = text || 'moo'
  const border = '-'.repeat(message.length + 2)
  return [
    { text: ` ${border}` },
    { text: `< ${message} >` },
    { text: ` ${border}` },
    { text: '        \\   ^__^' },
    { text: '         \\  (oo)\\_______' },
    { text: '            (__)\\       )\\/\\' },
    { text: '                ||----w |' },
    { text: '                ||     ||' },
  ]
}

function matrixLines(): Line[] {
  const rows = []
  for (let i = 0; i < 4; i++) {
    rows.push(
      Array.from({ length: 46 }, () =>
        Math.random() < 0.5 ? '0' : Math.random() < 0.5 ? '1' : String.fromCharCode(0x30a0 + Math.floor(Math.random() * 90)),
      ).join(''),
    )
  }
  return rows.map((text) => ({ text }))
}

/** ls with realistic flag handling: bare and plain names stay builtin, flags fall through to variants. */
function lsBuiltin(args: string[], ctx: CommandContext): Line[] | null {
  if (typedFlags(args).length > 0) return null
  const dir = resolvePath(ctx.cwd, args[0] ?? '.')
  const entries = listDir(dir)
  if (!entries) return [{ text: `ls: '${args[0]}': No such file or directory`, kind: 'err' }]
  return entries.map((entry) => ({ text: entry }))
}

function gitBuiltin(args: string[]): Line[] | null {
  const sub = args[0] ?? 'status'
  if (sub === 'status') return [{ text: 'On branch main' }, { text: "Your branch is up to date with 'origin/main'." }, { text: 'nothing to commit, working tree clean' }]
  if (sub === 'log')
    return [
      { text: '8f544fd (HEAD -> main) Make research terminal interactive' },
      { text: 'a8b756b Create Yazı "test"' },
      { text: '6c4ba24 Add blog, admin panel, SPA routing' },
    ]
  if (sub === 'branch') return [{ text: '* main' }]
  return null
}

/** Executes one line of input against the fake shell. */
export function runCommand(raw: string, ctx: CommandContext): CommandResult {
  const input = raw.trim()
  if (!input) return { lines: [] }

  const [cmd, ...args] = input.split(/\s+/)
  const name = cmd.toLowerCase()

  if (name === 'clear') return { lines: [], clear: true }

  // Help for every command, before anything else.
  if (name === 'help' || name === 'man') {
    return { lines: FIRST_HANDLERS[name](args, ctx) }
  }

  if (name === 'cd') {
    const dir = resolvePath(ctx.cwd, args[0] ?? '~')
    if (!listDir(dir)) {
      return { lines: [{ text: `cd: ${args[0] ?? dir}: No such file or directory`, kind: 'err' }] }
    }
    return { lines: [], cwd: dir }
  }

  if (FIRST_BUILTINS.has(name) && FIRST_HANDLERS[name]) {
    const result = FIRST_HANDLERS[name](args, ctx)
    if (result) return { lines: result }
  }

  if (name === 'ls') {
    const result = lsBuiltin(args, ctx)
    if (result) return { lines: result }
  }

  if (name === 'git') {
    const result = gitBuiltin(args)
    if (result) return { lines: result }
  }

  // Curated command+flag records.
  if (args.length > 0) {
    const match = matchVariant(name, args)
    if (match) return { lines: substitute(match.variant.output, match.target) }
  }

  // --help / --version engine for every known command.
  if (knownCommands.has(name) && args.length > 0) {
    if (args.includes('--help')) {
      return { lines: [{ text: `${name} — kullanım (sahte):` }, ...helpFor(name).slice(1)] }
    }
    if (args.includes('--version') || args.includes('-v') && ['node', 'python3', 'php', 'ruby', 'java'].includes(name)) {
      return { lines: [{ text: `${name} 1.4.2 (sahte derleme)` }] }
    }
    if (typedFlags(args).length > 0 && variantsByCmd.has(name)) {
      return {
        lines: [
          { text: `${name}: '${typedFlags(args)[0]}' biçimi kayıtlı değil — 'help ${name}' ile listeyi gör.`, kind: 'err' },
        ],
      }
    }
  }

  if (!knownCommands.has(name)) {
    const suggestion = suggestCommand(name)
    const lines: Line[] = [NOT_FOUND(name)]
    if (suggestion && suggestion !== name) {
      lines.push({ text: `bunu mu demek istedin: ${suggestion}`, kind: 'muted' })
    }
    return { lines }
  }

  const template = FAKE_TEMPLATES[name.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0) % FAKE_TEMPLATES.length]
  return { lines: template(name) }
}

/** Tab completion candidates for a command prefix. */
export function completeCommand(prefix: string): string[] {
  if (!prefix) return []
  return COMMAND_LIST.filter((name) => name.startsWith(prefix.toLowerCase())).slice(0, 40)
}

/** Tab completion candidates for the arguments of a known command. */
export function completeArgs(cmd: string, token: string): string[] {
  const variants = variantsByCmd.get(cmd)
  const pool = new Set<string>()
  for (const variant of variants ?? []) {
    for (const item of variant.tokens) pool.add(item)
  }
  pool.add('--help')
  if (pool.size <= 2) return [...pool]

  const items = [...pool]
  if (!token) return items.slice(0, 24)
  return items.filter((item) => item.startsWith(token)).slice(0, 24)
}

/** Directory names for cd / path tab completion. */
export { directoryNames }
