/** Fake filesystem shown by ls / cat / cd. */

const FS: Record<string, string[]> = {
  '~': ['web-security/', 'ctf-writeups/', 'linux-internals/', 'reverse-engineering/', 'ai-security/', 'README.md'],
  '~/web-security': ['owasp-top10.md', 'idor-cases.md', 'ssrf-lab.md'],
  '~/ctf-writeups': ['htb-lame.md', 'picoctf-rsa.md', 'pwn-ret2libc.md'],
  '~/linux-internals': ['namespaces.md', 'systemd-units.md'],
  '~/reverse-engineering': ['r2-notes.md', 'strace-walkthrough.md'],
  '~/ai-security': ['prompt-injection.md', 'model-attacks.md'],
}

const FILES: Record<string, string> = {
  '~/README.md': [
    '# research journal',
    'Bu terminal simülasyondur: makineye bağlantı yok, çıktılar sahte.',
    "Tüm yazılar için site menüsündeki 'Araştırma' sayfasına bak.",
    'Denemek için: help, ls, neofetch, nmap -sV, git log --oneline',
  ].join('\n'),
  '~/web-security/owasp-top10.md': [
    '# OWASP Top 10 çalışma notları',
    'Broken access control ve injection üzerine sahte özet.',
    'Tam yazı yakında blogda.',
  ].join('\n'),
  '~/web-security/idor-cases.md': 'IDOR vakaları: nesne kimlikleri yetki kontrolünden geçmeli.\nSahte not — tam yazı yakında.',
  '~/web-security/ssrf-lab.md': 'SSRF laboratuvarı: iç ağa yönlenen istekler nasıl engellenir?\nSahte not — tam yazı yakında.',
  '~/ctf-writeups/htb-lame.md': 'HTB Lame: Samba 3.0.20 usermap_script yolundan priv esc.\nSahte özet — tam çözüm yakında.',
  '~/ctf-writeups/picoctf-rsa.md': 'picoCTF RSA: küçük modül, Wiener saldırısı denemesi.\nSahte özet — tam çözüm yakında.',
  '~/ctf-writeups/pwn-ret2libc.md': 'ret2libc: NX açık, stack offset 40, system + /bin/sh.\nSahte özet — tam çözüm yakında.',
  '~/linux-internals/namespaces.md': 'namespaces: pid, net, mnt izolasyonu ve unshare deneyleri.\nSahte not — tam yazı yakında.',
  '~/linux-internals/systemd-units.md': 'systemd unit anatomy: service, timer, socket.\nSahte not — tam yazı yakında.',
  '~/reverse-engineering/r2-notes.md': 'radare2 akışı: aaa, afl, pdf, s main.\nSahte not — tam yazı yakında.',
  '~/reverse-engineering/strace-walkthrough.md': 'strace ile bir ikilinin gerçek davranışını izlemek.\nSahte not — tam yazı yakında.',
  '~/ai-security/prompt-injection.md': 'prompt injection: sistem talimatlarının dışarıdan ezilmesi.\nSahte not — tam yazı yakında.',
  '~/ai-security/model-attacks.md': 'model saldırıları: adversarial girdi ve veri sızıntısı.\nSahte not — tam yazı yakında.',
}

export function resolvePath(cwd: string, target: string): string {
  if (!target || target === '.') return cwd
  if (target === '~' || target === '~/') return '~'

  let base: string[]
  if (target.startsWith('~/')) base = ['~', ...target.slice(2).split('/')]
  else if (target.startsWith('~')) return '~'
  else base = [...cwd.split('/'), ...target.split('/')]

  const parts: string[] = []
  for (const segment of base) {
    if (!segment || segment === '.') continue
    if (segment === '..') parts.pop()
    else parts.push(segment)
  }
  return parts.length <= 1 ? '~' : parts.join('/')
}

export function listDir(dir: string): string[] | undefined {
  return FS[dir]
}

export function readFile(path: string): string | undefined {
  return FILES[path]
}

export function directoryNames(): string[] {
  return Object.keys(FS)
    .filter((path) => path !== '~')
    .map((path) => path.slice(2))
}
