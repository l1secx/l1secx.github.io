import { useEffect, useRef, useState } from 'react'
import { runCommand, completeCommand, completeArgs, type CommandContext, type Line } from '../term/commands'

const BOOT: Line[] = [
  { text: 'ls -la', kind: 'cmd' },
  { text: 'total 5', kind: 'muted' },
  { text: 'drwxr-xr-x  l1sec research  web-security/', kind: 'dir' },
  { text: 'drwxr-xr-x  l1sec research  ctf-writeups/', kind: 'dir' },
  { text: 'drwxr-xr-x  l1sec research  linux-internals/', kind: 'dir' },
  { text: 'drwxr-xr-x  l1sec research  reverse-engineering/', kind: 'dir' },
  { text: 'drwxr-xr-x  l1sec research  ai-security/', kind: 'dir' },
  { text: '-rw-r--r--  l1sec research  1024 README.md' },
]

function renderLine(line: Line, index: number) {
  if (line.kind === 'err') return <p key={index} className="terminal-err">{line.text}</p>
  if (line.kind === 'muted') return <p key={index} className="muted">{line.text}</p>
  if (line.kind === 'dir') return <p key={index}><i>{line.text}</i></p>
  if (line.kind === 'cmd')
    return (
      <p key={index}>
        <b>l1sec@research</b>:<i>{line.cwd ?? '~'}</i>$ {line.text}
      </p>
    )
  return <p key={index}>{line.text}</p>
}

export function TerminalCard() {
  const [lines, setLines] = useState<Line[]>(BOOT)
  const [value, setValue] = useState('')
  const [cwd, setCwd] = useState('~')
  const [history, setHistory] = useState<string[]>([])
  const historyIndex = useRef(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const body = bodyRef.current
    if (body) body.scrollTop = body.scrollHeight
  }, [lines])

  const submit = () => {
    const raw = value
    setValue('')
    historyIndex.current = -1

    const commandLine: Line = { text: raw, kind: 'cmd', cwd }
    const nextHistory = raw.trim() ? [...history, raw] : history
    setHistory(nextHistory)

    if (!raw.trim()) {
      setLines((prev) => [...prev, commandLine].slice(-300))
      return
    }

    const result = runCommand(raw, { cwd, history: nextHistory })
    setLines((prev) => (result.clear ? [] : [...prev, commandLine, ...result.lines].slice(-300)))
    if (result.cwd) setCwd(result.cwd)
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      submit()
      return
    }

    if (event.key === 'Tab') {
      event.preventDefault()
      const trimmed = value.trim()
      const spaceAt = value.indexOf(' ')

      if (spaceAt === -1) {
        const matches = completeCommand(trimmed)
        if (matches.length === 1) {
          setValue(`${matches[0]} `)
        } else if (matches.length > 1) {
          const commandLine: Line = { text: value, kind: 'cmd', cwd }
          setLines((prev) =>
            [...prev, commandLine, { text: matches.join('  '), kind: 'muted' } as Line].slice(-300),
          )
        }
        return
      }

      const cmd = value.slice(0, spaceAt)
      const rest = value.slice(spaceAt + 1)
      const token = rest.split(/\s+/).pop() ?? ''
      const matches = completeArgs(cmd, token)
      if (matches.length === 1) {
        setValue(`${value.slice(0, value.length - token.length)}${matches[0]} `)
      } else if (matches.length > 1) {
        const commandLine: Line = { text: value, kind: 'cmd', cwd }
        setLines((prev) =>
          [...prev, commandLine, { text: matches.join('  '), kind: 'muted' } as Line].slice(-300),
        )
      }
      return
    }

    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault()
      if (history.length === 0) return

      if (event.key === 'ArrowUp') {
        historyIndex.current =
          historyIndex.current === -1
            ? history.length - 1
            : Math.max(0, historyIndex.current - 1)
      } else {
        if (historyIndex.current === -1) return
        historyIndex.current += 1
        if (historyIndex.current >= history.length) {
          historyIndex.current = -1
          setValue('')
          return
        }
      }
      setValue(history[historyIndex.current] ?? '')
      return
    }

    if (event.key === 'l' && event.ctrlKey) {
      event.preventDefault()
      setLines([])
    }
  }

  return (
    <div className="terminal-card" aria-label="Etkileşimli sahte terminal">
      <div className="terminal-bar">
        <div><span /><span /><span /></div>
        <span className="terminal-title">~/research/journal — fake-sh 2.0</span>
        <span>l1sec</span>
      </div>
      <div
        className="terminal-body"
        ref={bodyRef}
        onClick={() => inputRef.current?.focus()}
        role="log"
        aria-label="Terminal çıktısı"
        data-lenis-prevent
      >
        {lines.map(renderLine)}
        <p className="command terminal-prompt">
          <b>l1sec@research</b>:<i>{cwd}</i>$&nbsp;
          <input
            ref={inputRef}
            className="terminal-input"
            type="text"
            value={value}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            aria-label="Terminal komut girişi"
            placeholder="komut yaz — help, ls, neofetch…"
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={onKeyDown}
          />
        </p>
      </div>
    </div>
  )
}
