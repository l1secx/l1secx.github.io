import { type CSSProperties, type MouseEvent, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowIcon, usePageMeta, pageTitleSuffix } from '../components/Chrome'
import { TerminalCard } from '../components/Terminal'
import { Marquee, Clock, useTilt } from '../components/Motion'
import { Scramble } from '../components/Stage'
import { Film, type FilmScene } from '../components/Film'
import { TOTAL_RECORDS } from '../term/commands'

type Project = {
  index: string
  name: string
  type: string
  description: string
  stack: string[]
  href?: string
  featured?: boolean
}

const projects: Project[] = [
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

const interests: Array<[string, string, string]> = [
  ['01', 'Web Security', 'Uygulamaların varsayımlarını, sınırlarını ve gerçek saldırı yüzeyini inceliyorum.'],
  ['02', 'Red Team', 'Yetkili ve kontrollü ortamlarda sistemlerin nasıl kırıldığını anlamaya çalışıyorum.'],
  ['03', 'Linux Internals', 'Kernel’dan kullanıcı alanına, sistemin gerçekte ne yaptığını takip ediyorum.'],
  ['04', 'AI × Security', 'Akıllı sistemlerin yeni risklerini ve savunma katmanlarını araştırıyorum.'],
]

const tickerItems = [
  'WEB SECURITY',
  'RED TEAM',
  'LINUX INTERNALS',
  'REVERSE ENGINEERING',
  'AI × SECURITY',
  'CTF WRITEUPS',
  'İSTANBUL',
]

const scenes: FilmScene[] = [
  { id: 'giris', code: 'GİRİŞ' },
  { id: 'about', code: 'ÖZNE' },
  { id: 'focus', code: 'YÜZEY' },
  { id: 'work', code: 'OPERASYONLAR' },
  { id: 'research', code: 'KAYITLAR' },
  { id: 'contact', code: 'TEMAS' },
]

function Crosshair() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="17" />
      <circle cx="32" cy="32" r="4" />
      <path d="M32 2v16M32 46v16M2 32h16M46 32h16" />
    </svg>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const tilt = useTilt(4)
  const className = `project-card${project.featured ? ' featured' : ''}`
  const style = { '--i': index } as CSSProperties

  const content = (
    <>
      <div className="project-topline">
        <span>
          {project.index}
          {project.featured && <em className="project-flag">öne çıkan</em>}
        </span>
        <span>{project.type}</span>
      </div>
      <div className="project-symbol" aria-hidden="true">
        {project.name === 'showis' ? '⌁' : project.name === 'sentinel' ? '◈' : project.name === 'pull1sec' ? '↓' : '❯_'}
      </div>
      <div className="project-content">
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="tag-list">
          {project.stack.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
      <span className="project-arrow">
        <ArrowIcon diagonal />
      </span>
    </>
  )

  return project.href ? (
    <a
      className={className}
      href={project.href}
      target="_blank"
      rel="noreferrer"
      style={style}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
    >
      {content}
    </a>
  ) : (
    <article
      className={className}
      style={style}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
    >
      {content}
    </article>
  )
}

export default function HomePage() {
  usePageMeta({
    title: pageTitleSuffix,
    description:
      "Abdulkerem Demir'in güvenlik araştırmaları, projeleri ve teknik çalışmalarını bir araya getiren kişisel portfolyo.",
    path: '/',
  })

  const heroRef = useRef<HTMLDivElement>(null)

  const onHeroMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = heroRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <main id="top">
      <Film scenes={scenes}>
        {/* 00 — GİRİŞ */}
        <section className="scene scene-hero" aria-labelledby="hero-title">
          <div className="hero" ref={heroRef} onMouseMove={onHeroMove}>
            <div className="hero-grid" aria-hidden="true" />
            <div className="hero-glow" aria-hidden="true" />
            <div className="hero-scan" aria-hidden="true" />
            <span className="hero-side">Security Research · 41.0082° N / 28.9784° E</span>
            <div className="hero-reticle" aria-hidden="true">
              <Crosshair />
            </div>

            <div className="hero-top">
              <div className="hero-kicker">
                <span className="status-dot" />
                <Scramble text="İSTANBUL, TR — FIRSATLARA AÇIK" duration={900} />
              </div>
              <div className="hero-meta">
                <span><b><Clock /></b></span>
                <span>41.0082° N · 28.9784° E</span>
                <span>WEB · RED TEAM · LINUX · AI</span>
              </div>
            </div>

            <h1 id="hero-title">
              <span className="word">
                BUILD<span className="dot">.</span>
              </span>
              <span className="word outline-word">
                BREAK<span className="dot">.</span>
              </span>
              <span className="word">
                LEARN<span className="dot">.</span>
              </span>
            </h1>

            <div className="hero-bottom">
              <p>
                Ben <strong>Abdulkerem Demir.</strong> Sistemlerin gerçekte nasıl çalıştığını
                anlamaya odaklanan bağımsız bir güvenlik araştırmacısıyım.
              </p>
              <div className="hero-stats">
                <div className="stat">
                  <span>Odak</span>
                  <b>{String(interests.length).padStart(2, '0')} alan</b>
                </div>
                <div className="stat">
                  <span>Terminal</span>
                  <b>{TOTAL_RECORDS.toLocaleString('tr-TR')} kayıt</b>
                </div>
                <div className="stat">
                  <span>Durum</span>
                  <b className="live">Açık</b>
                </div>
              </div>
              <a className="scroll-link" href="#about">
                Keşfet
                <ArrowIcon />
              </a>
            </div>

            <div className="hero-ticker">
              <Marquee speed={38}>
                {tickerItems.map((item) => (
                  <span className="ticker-item" key={item}>
                    {item}
                    <i>/</i>
                  </span>
                ))}
              </Marquee>
            </div>
          </div>
        </section>

        {/* 01 — ÖZNE */}
        <section className="scene scene-about" aria-labelledby="about-title">
          <div className="scene-inner">
            <div className="scene-label">
              <span>02</span>
              <Scramble text="ÖZNE" />
              <i className="scene-line" />
            </div>

            <p className="lead" id="about-title">
              Sistemlerin nasıl başarısız olduğunu, iyi düşünülmüş güvenliğin ise onları nasıl
              <em> dayanıklı</em> kıldığını araştırıyorum.
            </p>

            <div className="scene-about-lower">
              <aside className="about-dossier" aria-label="Künye">
                <div className="dossier-row"><span>Konum</span><i />İstanbul, TR</div>
                <div className="dossier-row"><span>Çalışma</span><i />Bağımsız</div>
                <div className="dossier-row"><span>Ana dil</span><i />Python</div>
                <div className="dossier-row"><span>Üretim</span><i />TypeScript · QML</div>
                <div className="dossier-row"><span>Ortam</span><i />NixOS · Docker</div>
                <div className="dossier-row"><span>Odak</span><i />Web · Red team · AI</div>
              </aside>

              <div className="about-columns">
                <p>
                  Öğrenme yöntemim basit: varsayımları test etmek, küçük araçlar yapmak ve teori
                  gerçekle çarpıştığında ne olduğunu izlemek.
                </p>
                <p>
                  Python ana dilim; TypeScript, JavaScript ve QML ile üretmeye devam ediyorum.
                  Son dönemde AI ile güvenliğin kesişimindeki yeni saldırı yüzeylerini inceliyorum.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 02 — YÜZEY */}
        <section className="scene scene-focus" aria-labelledby="focus-title">
          <div className="scene-inner">
            <div className="scene-label light">
              <span>03</span>
              <Scramble text="YÜZEY" />
              <i className="scene-line" />
            </div>

            <h2 id="focus-title">
              Bir sistemi anlamanın en iyi yolu, <em>sınırlarını</em> bulmaktır.
            </h2>

            <div className="interest-list">
              {interests.map(([number, title, text]) => (
                <article className="interest-row" key={number}>
                  <span className="interest-number">{number}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span className="row-arrow">
                    <ArrowIcon diagonal />
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 03 — OPERASYONLAR */}
        <section className="scene scene-work" aria-labelledby="work-title">
          <div className="scene-inner">
            <div className="scene-head">
              <div className="scene-label">
                <span>04</span>
                <Scramble text="OPERASYONLAR" />
                <i className="scene-line" />
              </div>
              <h2 id="work-title">Fikirden çalışan sisteme.</h2>
              <a className="text-link" href="https://github.com/l1secx" target="_blank" rel="noreferrer">
                GitHub’da tümünü gör <ArrowIcon diagonal />
              </a>
            </div>

            <div className="film-projects">
              {projects.map((project, index) => (
                <ProjectCard project={project} index={index} key={project.name} />
              ))}
            </div>
          </div>
        </section>

        {/* 04 — KAYITLAR */}
        <section className="scene scene-research" aria-labelledby="research-title">
          <div className="scene-inner scene-research-grid">
            <div className="scene-research-copy">
              <div className="scene-label light">
                <span>05</span>
                <Scramble text="KAYITLAR" />
                <i className="scene-line" />
              </div>
              <h2 id="research-title">
                Notlar.
                <br />
                Deneyler.
                <br />
                <em>Bulgular.</em>
              </h2>
              <p>
                CTF çözümleri, web güvenliği deneyleri, tersine mühendislik, Linux araçları ve
                AI güvenliği üzerine çalışma notları.
              </p>
              <Link className="coming-soon" to="/blog">
                Yazıları oku <ArrowIcon />
              </Link>
            </div>

            <TerminalCard />
          </div>
        </section>

        {/* 05 — TEMAS */}
        <section className="scene scene-contact" aria-labelledby="contact-title">
          <div className="contact-ghost" aria-hidden="true">/</div>

          <div className="scene-inner">
            <div className="scene-label">
              <span>06</span>
              <Scramble text="TEMAS" />
              <i className="scene-line" />
            </div>

            <div className="contact-topline">
              <span>Bir fikrin mi var?</span>
              <span>Bağımsız çalışıyor — fırsatlara açık</span>
            </div>

            <h2 id="contact-title">
              Birlikte bir şey
              <br />
              <em>inşa edelim.</em>
            </h2>

            <div className="contact-links">
              <a href="https://github.com/l1secx" target="_blank" rel="noreferrer">
                <span className="index">01</span>
                GitHub
                <ArrowIcon diagonal />
              </a>
              <a href="https://x.com/l1secc" target="_blank" rel="noreferrer">
                <span className="index">02</span>
                X / Twitter
                <ArrowIcon diagonal />
              </a>
              <a href="https://instagram.com/l1sec" target="_blank" rel="noreferrer">
                <span className="index">03</span>
                Instagram
                <ArrowIcon diagonal />
              </a>
            </div>
          </div>

          <div className="contact-marquee">
            <Marquee speed={30}>
              <span>
                BİRLİKTE BİR ŞEY İNŞA EDELİM <i>⌁</i> LET’S BUILD SOMETHING <i>⌁</i>
              </span>
            </Marquee>
          </div>
        </section>
      </Film>
    </main>
  )
}
