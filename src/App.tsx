import { useState } from 'react'

const projects = [
  {
    index: '01',
    name: 'showis',
    type: 'OSINT / OPEN SOURCE',
    description:
      'Kişi odaklı incelemeler için kanıt zinciri, güven skoru ve hukuki çerçeveyi tek akışta birleştiren OSINT platformu.',
    stack: ['FastAPI', 'Next.js', 'OSINT'],
    href: 'https://github.com/l1secx/showis',
    featured: true,
  },
  {
    index: '02',
    name: 'sentinel',
    type: 'APPSEC / PRIVATE',
    description:
      'Yetkili hedeflerde savunma amaçlı HTTP(S) güvenlik analizi yapan, OWASP odaklı tarama platformu.',
    stack: ['FastAPI', 'React', 'Docker'],
    featured: false,
  },
  {
    index: '03',
    name: 'pull1sec',
    type: 'SELF-HOSTED / OPEN SOURCE',
    description:
      'Sosyal medya bağlantılarından içerik indirmek için sade, self-hosted bir yt-dlp arayüzü.',
    stack: ['Python', 'FastAPI', 'yt-dlp'],
    href: 'https://github.com/l1secx/pull1sec',
    featured: false,
  },
  {
    index: '04',
    name: 'nixos',
    type: 'SYSTEMS / PRIVATE',
    description:
      'Hyprland, Caelestia ve özel donanım paketleriyle günlük kullanım için tekrar üretilebilir NixOS sistemi.',
    stack: ['Nix', 'QML', 'Linux'],
    featured: true,
  },
]

const interests = [
  ['01', 'Web Security', 'Uygulamaların varsayımlarını, sınırlarını ve gerçek saldırı yüzeyini inceliyorum.'],
  ['02', 'Red Team', 'Yetkili ve kontrollü ortamlarda sistemlerin nasıl kırıldığını anlamaya çalışıyorum.'],
  ['03', 'Linux Internals', 'Kernel’dan kullanıcı alanına, sistemin gerçekte ne yaptığını takip ediyorum.'],
  ['04', 'AI × Security', 'Akıllı sistemlerin yeni risklerini ve savunma katmanlarını araştırıyorum.'],
]

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {diagonal ? (
        <path d="M7 17 17 7M8 7h9v9" />
      ) : (
        <path d="M5 12h14m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

function Crosshair() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="17" />
      <circle cx="32" cy="32" r="4" />
      <path d="M32 2v16M32 46v16M2 32h16M46 32h16" />
    </svg>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="nav-wrap">
        <a className="wordmark" href="#top" aria-label="Ana sayfa">
          l1sec<span className="accent">/</span>
        </a>

        <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'} aria-label="Ana menü">
          <a href="#about" onClick={closeMenu}>Hakkımda</a>
          <a href="#work" onClick={closeMenu}>Projeler</a>
          <a href="#research" onClick={closeMenu}>Araştırma</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            İletişim <ArrowIcon diagonal />
          </a>
        </nav>

        <button
          className="menu-button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-expanded={menuOpen}
          aria-label="Menüyü aç veya kapat"
        >
          <span />
          <span />
        </button>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-kicker">
            <span className="status-dot" />
            İstanbul, TR — Fırsatlara açık
          </div>

          <h1 id="hero-title">
            <span>BUILD.</span>
            <span className="outline-word">BREAK.</span>
            <span>LEARN.</span>
          </h1>

          <div className="hero-bottom">
            <div className="hero-mark">
              <Crosshair />
            </div>
            <p>
              Ben <strong>Abdulkerem Demir.</strong> Sistemlerin gerçekte nasıl çalıştığını
              anlamaya odaklanan bağımsız bir güvenlik araştırmacısıyım.
            </p>
            <a className="scroll-link" href="#about">
              Keşfet
              <span className="scroll-line" />
            </a>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="section-label">
            <span>01</span>
            Hakkımda
          </div>

          <div className="about-content">
            <p className="lead">
              Sistemlerin nasıl başarısız olduğunu, iyi düşünülmüş güvenliğin ise onları nasıl
              <em> dayanıklı</em> kıldığını araştırıyorum.
            </p>
            <div className="about-columns">
              <p>
                Öğrenme yöntemim basit: varsayımları test etmek, küçük araçlar yapmak ve teori
                gerçekle çarpıştığında ne olduğunu izlemek. Odağım web güvenliği, red team ve
                Linux iç mimarisi.
              </p>
              <p>
                Python ana dilim; TypeScript, JavaScript ve QML ile üretmeye devam ediyorum.
                Son dönemde yapay zekâ ile güvenliğin kesişimindeki yeni saldırı yüzeylerini
                inceliyorum.
              </p>
            </div>
          </div>
        </section>

        <section className="expertise section" aria-labelledby="expertise-title">
          <div className="section-heading">
            <div className="section-label light">
              <span>02</span>
              Odak
            </div>
            <h2 id="expertise-title">Bir sistemi anlamanın en iyi yolu, sınırlarını bulmaktır.</h2>
          </div>

          <div className="interest-list">
            {interests.map(([number, title, text]) => (
              <article className="interest-row" key={number}>
                <span className="interest-number">{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="row-arrow"><ArrowIcon diagonal /></span>
              </article>
            ))}
          </div>
        </section>

        <section className="work section" id="work" aria-labelledby="work-title">
          <div className="work-header">
            <div>
              <div className="section-label">
                <span>03</span>
                Seçili işler
              </div>
              <h2 id="work-title">Fikirden çalışan<br />sisteme.</h2>
            </div>
            <a className="text-link" href="https://github.com/l1secx" target="_blank" rel="noreferrer">
              GitHub’da tümünü gör <ArrowIcon diagonal />
            </a>
          </div>

          <div className="project-grid">
            {projects.map((project) => {
              const content = (
                <>
                  <div className="project-topline">
                    <span>{project.index}</span>
                    <span>{project.type}</span>
                  </div>
                  <div className="project-symbol" aria-hidden="true">
                    {project.name === 'showis' ? '⌁' : project.name === 'sentinel' ? '◈' : project.name === 'pull1sec' ? '↓' : '❯_'}
                  </div>
                  <div className="project-content">
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <div className="tag-list">
                      {project.stack.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                  </div>
                  <span className="project-arrow"><ArrowIcon diagonal /></span>
                </>
              )

              return project.href ? (
                <a
                  className={`project-card${project.featured ? ' featured' : ''}`}
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  key={project.name}
                >
                  {content}
                </a>
              ) : (
                <article className={`project-card${project.featured ? ' featured' : ''}`} key={project.name}>
                  {content}
                </article>
              )
            })}
          </div>
        </section>

        <section className="research section" id="research">
          <div className="research-copy">
            <div className="section-label light">
              <span>04</span>
              Araştırma günlüğü
            </div>
            <h2>Notlar.<br />Deneyler.<br /><em>Bulgular.</em></h2>
            <p>
              CTF çözümleri, web güvenliği deneyleri, tersine mühendislik, Linux araçları ve
              AI güvenliği üzerine çalışma notları.
            </p>
            <span className="coming-soon">Çok yakında</span>
          </div>
          <div className="terminal-card" aria-label="Terminal görünümü">
            <div className="terminal-bar">
              <div><span /><span /><span /></div>
              <span>~/research/journal</span>
              <span>l1sec</span>
            </div>
            <div className="terminal-body">
              <p><b>l1sec@research</b>:<i>~</i>$ ls -la ./topics</p>
              <p className="muted">total 5</p>
              <p>drwxr-xr-x&nbsp; <i>web-security/</i></p>
              <p>drwxr-xr-x&nbsp; <i>ctf-writeups/</i></p>
              <p>drwxr-xr-x&nbsp; <i>linux-internals/</i></p>
              <p>drwxr-xr-x&nbsp; <i>reverse-engineering/</i></p>
              <p>drwxr-xr-x&nbsp; <i>ai-security/</i></p>
              <p className="command"><b>l1sec@research</b>:<i>~</i>$ <span className="cursor" /></p>
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-topline">
            <span>Bir fikrin mi var?</span>
            <span>Bağımsız çalışıyor — fırsatlara açık</span>
          </div>
          <h2>Birlikte bir şey<br /><em>inşa edelim.</em></h2>
          <div className="contact-links">
            <a href="https://github.com/l1secx" target="_blank" rel="noreferrer">
              GitHub <ArrowIcon diagonal />
            </a>
            <a href="https://x.com/l1secc" target="_blank" rel="noreferrer">
              X / Twitter <ArrowIcon diagonal />
            </a>
            <a href="https://instagram.com/l1sec" target="_blank" rel="noreferrer">
              Instagram <ArrowIcon diagonal />
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a className="wordmark" href="#top">l1sec<span className="accent">/</span></a>
        <p>Abdulkerem Demir — Güvenlik Araştırmacısı</p>
        <p>© {new Date().getFullYear()} İstanbul</p>
      </footer>
    </div>
  )
}
