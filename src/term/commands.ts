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

/** All command names the fake shell recognizes. Tab completion uses this list. */
const COMMAND_NAMES = [
  // coreutils / file operations
  'arch', 'basename', 'cat', 'chattr', 'chgrp', 'chmod', 'chown', 'chroot', 'cksum', 'cp',
  'csplit', 'cut', 'dd', 'df', 'dir', 'dircolors', 'dirname', 'du', 'env', 'expand',
  'expr', 'factor', 'false', 'fmt', 'fold', 'groups', 'head', 'hostid', 'id', 'install',
  'join', 'link', 'ln', 'logname', 'ls', 'md5sum', 'mkdir', 'mkfifo', 'mknod', 'mktemp',
  'more', 'mv', 'nl', 'nohup', 'nproc', 'numfmt', 'od', 'paste', 'pathchk', 'pr',
  'printenv', 'printf', 'ptx', 'pwd', 'readlink', 'realpath', 'rm', 'rmdir', 'sha1sum',
  'sha256sum', 'sha512sum', 'shred', 'shuf', 'sleep', 'sort', 'split', 'stat', 'stdbuf',
  'stty', 'sum', 'sync', 'tac', 'tail', 'tee', 'test', 'timeout', 'touch', 'tr', 'true',
  'truncate', 'tsort', 'tty', 'uname', 'unexpand', 'uniq', 'unlink', 'users', 'vdir',
  'wc', 'who', 'whoami', 'yes',
  // shell builtins
  'alias', 'bg', 'cd', 'command', 'echo', 'eval', 'exec', 'exit', 'export', 'fg',
  'hash', 'help', 'history', 'jobs', 'kill', 'let', 'local', 'logout', 'popd', 'pushd',
  'read', 'readonly', 'return', 'set', 'shift', 'shopt', 'source', 'suspend', 'times',
  'trap', 'type', 'ulimit', 'umask', 'unset', 'wait',
  // text / search
  'awk', 'sed', 'grep', 'egrep', 'fgrep', 'rg', 'ripgrep', 'less', 'vi', 'vim', 'nano',
  'emacs', 'ed', 'column', 'comm', 'diff', 'diff3', 'sdiff', 'patch', 'bat', 'most',
  // archives
  'tar', 'gzip', 'gunzip', 'zcat', 'bzip2', 'bunzip2', 'bzcat', 'xz', 'unxz', 'xzcat',
  'zstd', 'lz4', 'zip', 'unzip', '7z', '7za', 'rar', 'unrar', 'cpio', 'pax', 'ar',
  // network basics
  'ip', 'ifconfig', 'iw', 'iwconfig', 'iwlist', 'route', 'netstat', 'ss', 'ping',
  'traceroute', 'tracepath', 'mtr', 'dig', 'nslookup', 'host', 'whois', 'arp', 'arping',
  'arptables', 'iptables', 'nft', 'ufw', 'tc', 'iftop', 'nethogs', 'vnstat', 'ethtool',
  'brctl', 'dhclient', 'dhcpcd', 'curl', 'wget', 'telnet', 'ftp', 'sftp', 'ssh', 'scp',
  'rsync', 'nc', 'ncat', 'socat', 'snmp', 'hping3', 'masscan', 'avahi-browse', 'nmcli',
  // security / pentest
  'nmap', 'nikto', 'sqlmap', 'hydra', 'medusa', 'john', 'hashcat', 'aircrack-ng',
  'airmon-ng', 'airodump-ng', 'aireplay-ng', 'wifite', 'crunch', 'tcpdump', 'tshark',
  'msfconsole', 'msfvenom', 'searchsploit', 'gobuster', 'ffuf', 'dirb', 'dirsearch',
  'feroxbuster', 'nuclei', 'httpx', 'subfinder', 'amass', 'massdns', 'dnsrecon',
  'dnsenum', 'theharvester', 'sherlock', 'trufflehog', 'semgrep', 'bandit', 'flawfinder',
  'exiftool', 'binwalk', 'foremost', 'photorec', 'testdisk', 'fls', 'icat', 'mmls',
  'radare2', 'r2', 'rizin', 'objdump', 'nm', 'readelf', 'strings', 'ltrace', 'strace',
  'lsof', 'gdb', 'sudo', 'su', 'doas', 'visudo', 'passwd', 'chsh', 'chfn', 'fail2ban-client',
  'lynis', 'rkhunter', 'chkrootkit', 'clamscan', 'sha256check', 'openssl', 'gpg', 'base64',
  'xxd', 'file', 'certbot', 'sslscan', 'sslyze', 'testssl.sh', 'crackmapexec', 'netexec',
  'responder', 'evil-winrm', 'impacket-smbexec', 'impacket-psexec', 'impacket-secretsdump',
  'enum4linux', 'smbclient', 'rpcclient', 'wmiexec', 'redfish', 'sleuth',
  // system / monitoring
  'ps', 'top', 'htop', 'btop', 'glances', 'iostat', 'vmstat', 'mpstat', 'sar', 'pidstat',
  'nice', 'renice', 'taskset', 'chrt', 'ionice', 'lscpu', 'lsusb', 'lspci', 'lsblk',
  'lsscsi', 'lsns', 'lsmod', 'lsattr', 'smem', 'free', 'swapon', 'swapoff', 'mkswap',
  'mount', 'umount', 'blkid', 'fdisk', 'sfdisk', 'cfdisk', 'gdisk', 'parted', 'partprobe',
  'fsck', 'e2fsck', 'dumpe2fs', 'tune2fs', 'hdparm', 'smartctl', 'dmidecode', 'hwinfo',
  'lshw', 'modprobe', 'rmmod', 'insmod', 'depmod', 'sysctl', 'dmesg', 'journalctl',
  'systemctl', 'service', 'loginctl', 'timedatectl', 'hostnamectl', 'loclectl', 'bootctl',
  'coredumpctl', 'pkill', 'pgrep', 'killall', 'mkinitcpio', 'grub-install', 'update-grub',
  'hdparm-idle', 'sensors', 'hwclock', 'cal', 'ncal', 'bc', 'dc', 'at', 'crontab',
  'anacron', 'watch', 'nsenter', 'unshare', 'prlimit', 'chmem', 'chrt-policy', 'perf',
  'valgrind', 'time', 'benchmark', 'stress', 'stress-ng', 'unixbench',
  // dev / languages / build
  'gcc', 'g++', 'clang', 'clang++', 'cc', 'cpp', 'make', 'cmake', 'ninja', 'meson',
  'gradle', 'mvn', 'bazel', 'scons', 'autoconf', 'autoreconf', 'automake', 'libtoolize',
  'pkg-config', 'rustc', 'cargo', 'go', 'deno', 'bun', 'node', 'npm', 'npx', 'pnpm',
  'yarn', 'tsc', 'tsx', 'vite', 'webpack', 'rollup', 'esbuild', 'babel', 'python',
  'python3', 'pip', 'pip3', 'poetry', 'pipenv', 'virtualenv', 'uv', 'black', 'isort',
  'mypy', 'pytest', 'pylint', 'ruff', 'eslint', 'prettier', 'oxlint', 'ruby', 'gem',
  'bundler', 'rake', 'irb', 'php', 'composer', 'artisan', 'perl', 'cpan', 'lua', 'luajit',
  'java', 'javac', 'jar', 'kotlinc', 'scala', 'groovy', 'clojure', 'lein', 'Rscript',
  'julia', 'dart', 'flutter', 'swift', 'zig', 'git', 'gh', 'tig',
  // containers / infra
  'docker', 'docker-compose', 'podman', 'buildah', 'skopeo', 'kubectl', 'k9s', 'helm',
  'kustomize', 'minikube', 'kind', 'tilt', 'argocd', 'terraform', 'tofu', 'ansible',
  'puppet', 'vagrant', 'packer', 'pulumi', 'vagrant-up', 'nix', 'nix-build', 'nix-shell',
  'nixos-rebuild', 'nix-collect-garbage', 'home-manager', 'niv', 'nixfmt', 'devenv',
  // databases
  'mysql', 'mysqldump', 'psql', 'pg_dump', 'pg_restore', 'sqlite3', 'redis-cli',
  'mongosh', 'influx', 'clickhouse-client', 'cockroach', 'neo4j', 'cassandra',
  // editors / multiplexers / sessions
  'tmux', 'screen', 'byobu', 'zellij', 'mosh', 'script', 'asciinema',
  // info / fun
  'man', 'tldr', 'cheat', 'pandoc', 'glow', 'fastfetch', 'neofetch', 'screenfetch',
  'cmatrix', 'sl', 'cowsay', 'cowthink', 'fortune', 'figlet', 'toilet', 'lolcat',
  'banner', 'rig', 'date', 'calendar', 'yt-dlp', 'ffmpeg', 'ffprobe', 'convert',
  'identify', 'mogrify', 'sox', 'mpg123', 'flac', 'oggenc', 'opusenc', 'mediainfo',
]

export const COMMAND_LIST: string[] = [...new Set(COMMAND_NAMES)]
export const COMMAND_COUNT: number = COMMAND_LIST.length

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
  'README.md': [
    '# research journal',
    'Bu terminal simülasyondur: makineye bağlantı yok, çıktılar sahte.',
    "Tüm yazılar için site menüsündeki 'Araştırma' sayfasına bak.",
    'Denemek için: help, ls, neofetch, nmap, sudo',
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

function resolvePath(cwd: string, target: string): string {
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

const NOT_FOUND = (cmd: string): Line => ({
  text: `bash: ${cmd}: command not found — 'help' dene`,
  kind: 'err',
})

const FAKE_TEMPLATES: Array<(cmd: string) => Line[]> = [
  (cmd) => [{ text: `${cmd} v1.4.2 — simülasyon modunda çalışıyor.` }],
  (cmd) => [{ text: `${cmd}: işlem tamamlandı (exit 0) — sahte terminal.` }],
  (cmd) => [
    { text: `${cmd}: sahte çıktı üretildi.`, kind: 'out' },
    { text: 'bu terminal gerçek bir makineye bağlı değil.', kind: 'muted' },
  ],
]

const helpLines: Line[] = [
  { text: `sahte kabuk — ${COMMAND_COUNT} komut tanıyor, sekme ile tamamla.` },
  { text: 'popüler: ls cat cd pwd whoami neofetch nmap git ping cowsay cmatrix' },
  { text: 'yazılar: ls ile not dizinlerine bak, cat ile oku.' },
  { text: 'ipuçları: yukarı ok geçmiş, Ctrl+L ekran temizler, help bu listeyi gösterir.' },
  { text: 'bu terminal simülasyondur; makineye bağlantı yok.', kind: 'muted' },
]

const neofetchLines: Line[] = [
  { text: '      .-"-.        l1sec@research' },
  { text: '     /  +  \\       ────────────────────────' },
  { text: '    |   |   |      OS: NixOS 25.11 (simülasyon)' },
  { text: '     \\  +  /       Kernel: 6.12.4-l1sec' },
  { text: "      '-.-'        Shell: fake-sh 1.0 · Uptime: 4 gün" },
  { text: '                    Theme: acid-on-ink · Terminal: sitede gömülü' },
]

const nmapLines: Line[] = [
  { text: 'Starting Nmap 7.95 ( https://nmap.org )' },
  { text: 'Nmap scan report for target.local (10.10.10.5)' },
  { text: 'Host is up (0.045s latency).' },
  { text: 'PORT     STATE SERVICE' },
  { text: '22/tcp   open  ssh' },
  { text: '80/tcp   open  http' },
  { text: '443/tcp  open  https' },
  { text: 'Nmap done: 1 IP address (1 host up) scanned in 2.31 seconds' },
]

const gitStatusLines: Line[] = [
  { text: 'On branch main' },
  { text: "Your branch is up to date with 'origin/main'." },
  { text: 'nothing to commit, working tree clean' },
]

function fakePing(host: string): Line[] {
  const target = host || 'target.local'
  return [
    { text: `PING ${target} (10.10.10.5) 56(84) bytes of data.` },
    { text: `64 bytes from ${target}: icmp_seq=1 ttl=63 time=42.1 ms` },
    { text: `64 bytes from ${target}: icmp_seq=2 ttl=63 time=41.8 ms` },
    { text: `64 bytes from ${target}: icmp_seq=3 ttl=63 time=41.9 ms` },
    { text: `64 bytes from ${target}: icmp_seq=4 ttl=63 time=42.0 ms` },
    { text: '' },
    { text: `--- ${target} ping statistics ---` },
    { text: '4 packets transmitted, 4 received, 0% packet loss, time 3004ms' },
  ]
}

function cowsay(text: string): Line[] {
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
  return rows.map((text) => ({ text, kind: 'out' as const }))
}

const genericHandlers: Record<string, (args: string[], ctx: CommandContext) => Line[]> = {
  ls: (args, ctx) => {
    const target = args.find((arg) => !arg.startsWith('-')) ?? '.'
    const dir = resolvePath(ctx.cwd, target)
    const entries = FS[dir]
    if (!entries) return [{ text: `ls: '${target}': No such file or directory`, kind: 'err' }]
    if (args.some((flag) => flag.startsWith('-') && flag.includes('l'))) {
      return [
        { text: 'total 5', kind: 'muted' },
        ...entries.map((entry) => ({
          text: entry.endsWith('/')
            ? `drwxr-xr-x  l1sec research ${entry}`
            : `-rw-r--r--  l1sec research 1024 ${entry}`,
        })),
      ]
    }
    return entries.map((entry) => ({ text: entry }))
  },
  cd: (args, ctx) => {
    const dir = resolvePath(ctx.cwd, args[0] ?? '~')
    if (!FS[dir]) return [{ text: `cd: ${args[0] ?? dir}: No such file or directory`, kind: 'err' }]
    return []
  },
  cat: (args, ctx) => {
    if (args.length === 0) return [{ text: 'cat: dosya adı gerekli', kind: 'err' }]
    const path = resolvePath(ctx.cwd, args[0])
    if (FS[path]) return [{ text: `cat: ${args[0]}: Is a directory`, kind: 'err' }]
    const content = FILES[path] ?? FILES[args[0]]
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
  help: () => helpLines,
  neofetch: () => neofetchLines,
  fastfetch: () => neofetchLines,
  nmap: () => nmapLines,
  ping: (args) => fakePing(args[0] ?? ''),
  git: (args) => {
    const sub = args[0] ?? 'status'
    if (sub === 'status') return gitStatusLines
    if (sub === 'log')
      return [
        { text: '6c4ba24 (HEAD -> main) Add blog, admin panel, SPA routing, and SEO files' },
        { text: 'd681264 Replace portfolio with new Figma Make site' },
        { text: '719191e Add accent picker, theme reveal transition, extra motion' },
      ]
    if (sub === 'branch') return [{ text: '* main' }]
    return [{ text: `git: '${sub}' desteklenen sahte alt komut değil (status, log, branch)`, kind: 'err' }]
  },
  sudo: (args) => {
    if (args.length === 0) return [{ text: 'usage: sudo <command>', kind: 'err' }]
    if (args.includes('rm')) return [{ text: 'sudo: bu simülasyonda silme işlemi iptal edildi.', kind: 'err' }]
    return [{ text: 'l1sec is not in the sudoers file. This incident will be reported.', kind: 'err' }]
  },
  rm: (args) => {
    if (args.join(' ').includes('-rf /'))
      return [{ text: "rm: '/' silinemedi: simülasyon katmanı koruyor. Nice try.", kind: 'err' }]
    return [{ text: 'rm: sahte dosya sistemi salt okunur.', kind: 'err' }]
  },
  exit: () => [{ text: 'logout — ama bu terminal sayfanın parçası, buradan çıkış yok.' }],
  cowsay: (args) => cowsay(args.join(' ')),
  cowthink: (args) => cowsay(args.join(' ') || 'hmm'),
  cmatrix: () => [{ text: 'Ctrl+C ile çıkılırdı... burada sadece bir kez akıyor.' }, ...matrixLines()],
  man: (args) => [
    { text: args[0] ? `${args[0]}(1) — sahte man sayfası` : 'What manual page do you want?' },
    { text: " tam kılavuz bu simülasyona sığmadı; 'help' daha faydalı.", kind: 'muted' },
  ],
  curl: (args) => [
    { text: `<!DOCTYPE html> <!-- ${args.join(' ') || 'https://target.local'} -->` },
    { text: '<html><head><title>target.local</title></head>' },
    { text: '<body>Sahte yanıt — gerçek ağ isteği yapılmadı.</body></html>' },
  ],
  wget: (args) => [
    { text: `--${args[0] ?? 'https://target.local'} sahte olarak indirildi.` },
    { text: "'index.html' saved [1024/1024]", kind: 'muted' },
  ],
  httpx: () => [{ text: 'https://target.local [200] [title] Target Local' }],
  ps: () => [
    { text: '  PID TTY          TIME CMD' },
    { text: ' 1024 pts/0    00:00:00 fake-sh' },
    { text: ' 1337 pts/0    00:00:13 research' },
  ],
  free: () => [
    { text: '               total        used        free      shared' },
    { text: 'Mem:        16384288     4201984    12182304      402112' },
    { text: 'Swap:        4194304           0     4194304' },
  ],
  df: () => [
    { text: 'Filesystem      Size  Used Avail Use% Mounted on' },
    { text: '/dev/sim0        64G   23G   41G  36% /' },
    { text: 'tmpfs           7.9G  1.2M  7.9G   1% /tmp' },
  ],
  env: () => [
    { text: 'SHELL=/bin/fake-sh' },
    { text: 'USER=l1sec' },
    { text: 'HOST=research' },
    { text: 'TERM=xterm-acid' },
    { text: 'SIMULATION=1' },
  ],
}

/** Executes one line of input against the fake shell. */
export function runCommand(raw: string, ctx: CommandContext): CommandResult {
  const input = raw.trim()
  if (!input) return { lines: [] }

  const [cmd, ...args] = input.split(/\s+/)
  const name = cmd.toLowerCase()

  if (name === 'clear') return { lines: [], clear: true }

  const handler = genericHandlers[name]
  if (handler) {
    const lines = handler(args, ctx)
    const result: CommandResult = { lines }
    if (name === 'cd') result.cwd = resolvePath(ctx.cwd, args[0] ?? '~')
    return result
  }

  if (COMMAND_LIST.includes(name)) {
    const template = FAKE_TEMPLATES[name.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0) % FAKE_TEMPLATES.length]
    return { lines: template(name) }
  }

  return { lines: [NOT_FOUND(name)] }
}

/** Tab completion candidates for a command prefix. */
export function completeCommand(prefix: string): string[] {
  if (!prefix) return []
  return COMMAND_LIST.filter((name) => name.startsWith(prefix.toLowerCase())).slice(0, 40)
}

/** Directory names for cd / path tab completion. */
export function directoryNames(): string[] {
  return Object.keys(FS)
    .filter((path) => path !== '~')
    .map((path) => path.slice(2))
}
