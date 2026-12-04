/** All command names the fake shell recognizes. Tab completion uses this list. */
const COMMAND_NAMES = [
  // coreutils / file operations
  'arch', 'basename', 'cat', 'chattr', 'chgrp', 'chmod', 'chown', 'chroot', 'cksum', 'cp',
  'csplit', 'cut', 'dd', 'df', 'dir', 'dircolors', 'dirname', 'du', 'env', 'expand',
  'expr', 'factor', 'false', 'figlet', 'find', 'fmt', 'fold', 'groups', 'head', 'hostid', 'id', 'install',
  'join', 'link', 'ln', 'locate', 'logname', 'ls', 'md5sum', 'mkdir', 'mkfifo', 'mknod',
  'mktemp', 'more', 'mv', 'nl', 'nohup', 'nproc', 'numfmt', 'od', 'paste', 'pathchk', 'pr',
  'printenv', 'printf', 'ptx', 'pwd', 'readlink', 'realpath', 'rm', 'rmdir', 'sha1sum',
  'sha256sum', 'sha512sum', 'shred', 'shuf', 'sleep', 'sort', 'split', 'stat', 'stdbuf',
  'stty', 'sum', 'sync', 'tac', 'tail', 'tee', 'test', 'timeout', 'touch', 'tr', 'true',
  'truncate', 'tsort', 'tty', 'tree', 'uname', 'unexpand', 'uniq', 'unlink', 'users',
  'vdir', 'wc', 'which', 'who', 'whoami', 'whereis', 'yes',
  // shell builtins
  'alias', 'bg', 'cd', 'clear', 'command', 'echo', 'eval', 'exec', 'exit', 'export', 'fg',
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
  'brctl', 'hostname', 'dhclient', 'dhcpcd', 'curl', 'wget', 'telnet', 'ftp', 'sftp', 'ssh', 'scp',
  'rsync', 'nc', 'ncat', 'socat', 'snmp', 'hping3', 'masscan', 'avahi-browse', 'nmcli',
  // security / pentest
  'nmap', 'nikto', 'wpscan', 'sqlmap', 'hydra', 'medusa', 'john', 'hashcat', 'aircrack-ng',
  'airmon-ng', 'airodump-ng', 'aireplay-ng', 'wifite', 'crunch', 'tcpdump', 'tshark',
  'msfconsole', 'msfvenom', 'searchsploit', 'gobuster', 'ffuf', 'dirb', 'dirsearch',
  'feroxbuster', 'nuclei', 'httpx', 'subfinder', 'amass', 'massdns', 'dnsrecon',
  'dnsenum', 'theharvester', 'sherlock', 'trufflehog', 'semgrep', 'bandit', 'flawfinder',
  'exiftool', 'binwalk', 'foremost', 'photorec', 'testdisk', 'fls', 'icat', 'mmls',
  'radare2', 'r2', 'rizin', 'objdump', 'nm', 'readelf', 'strings', 'ltrace', 'strace',
  'lsof', 'gdb', 'sudo', 'su', 'doas', 'visudo', 'passwd', 'chsh', 'chfn', 'fail2ban-client',
  'lynis', 'rkhunter', 'chkrootkit', 'clamscan', 'openssl', 'gpg', 'base64', 'xxd', 'file',
  'certbot', 'sslscan', 'sslyze', 'testssl.sh', 'crackmapexec', 'netexec', 'responder',
  'evil-winrm', 'impacket-smbexec', 'impacket-psexec', 'impacket-secretsdump', 'enum4linux',
  'smbclient', 'rpcclient', 'wmiexec', 'redfish',
  // system / monitoring
  'ps', 'top', 'htop', 'btop', 'uptime', 'glances', 'iostat', 'vmstat', 'mpstat', 'sar', 'pidstat',
  'nice', 'renice', 'taskset', 'chrt', 'ionice', 'lscpu', 'lsusb', 'lspci', 'lsblk',
  'lsscsi', 'lsns', 'lsmod', 'lsattr', 'smem', 'free', 'swapon', 'swapoff', 'mkswap',
  'mount', 'umount', 'blkid', 'fdisk', 'sfdisk', 'cfdisk', 'gdisk', 'parted', 'partprobe',
  'fsck', 'e2fsck', 'dumpe2fs', 'tune2fs', 'hdparm', 'smartctl', 'dmidecode', 'hwinfo',
  'lshw', 'modprobe', 'rmmod', 'insmod', 'depmod', 'sysctl', 'dmesg', 'journalctl',
  'systemctl', 'service', 'loginctl', 'timedatectl', 'hostnamectl', 'localectl', 'bootctl',
  'coredumpctl', 'pkill', 'pgrep', 'killall', 'mkinitcpio', 'grub-install', 'update-grub',
  'sensors', 'hwclock', 'cal', 'ncal', 'bc', 'dc', 'at', 'crontab', 'anacron', 'watch',
  'nsenter', 'unshare', 'prlimit', 'perf', 'valgrind', 'time', 'stress', 'stress-ng',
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
  'puppet', 'vagrant', 'packer', 'pulumi', 'kubectx', 'stern', 'nix', 'nix-build',
  'nix-shell', 'nix-env', 'nixos-rebuild', 'nix-collect-garbage', 'home-manager', 'niv',
  'nixfmt', 'ansible-playbook', 'devenv',
  // cloud CLIs
  'aws', 'gcloud', 'az', 'doctl', 'heroku', 'vercel', 'netlify', 'flyctl', 'wrangler',
  'firebase',
  // databases
  'mysql', 'mysqldump', 'psql', 'pg_dump', 'pg_restore', 'sqlite3', 'redis-cli',
  'mongosh', 'influx', 'clickhouse-client', 'cockroach', 'neo4j', 'cassandra',
  // package managers
  'apt', 'apt-get', 'dnf', 'yum', 'pacman', 'zypper', 'apk', 'snap', 'flatpak', 'brew',
  // editors / multiplexers / sessions
  'tmux', 'screen', 'byobu', 'zellij', 'mosh', 'script', 'asciinema',
  // info / fun / media
  'man', 'tldr', 'cheat', 'pandoc', 'glow', 'fastfetch', 'neofetch', 'screenfetch',
  'cmatrix', 'sl', 'cowsay', 'cowthink', 'fortune', 'figlet', 'toilet', 'lolcat',
  'banner', 'rig', 'date', 'yt-dlp', 'ffmpeg', 'ffprobe', 'convert', 'identify',
  'mogrify', 'sox', 'mpg123', 'flac', 'oggenc', 'opusenc', 'mediainfo',
]

export const COMMAND_LIST: string[] = [...new Set(COMMAND_NAMES)]
export const COMMAND_COUNT: number = COMMAND_LIST.length
