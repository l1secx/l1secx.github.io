import { useEffect, useRef, type CSSProperties, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowIcon, usePageMeta, pageTitleSuffix } from '../components/Chrome'
import { TerminalCard } from '../components/Terminal'
import { Marquee, Reveal, Clock, useTilt } from '../components/Motion'
import { ScrollStage, Scramble } from '../components/Stage'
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
  const heroRef = useRef<HTMLElement>(null)
  const focusRef = useRef<HTMLElement>(null)

  // Kaydırma ilerledikçe odak listesinde bir tarama çizgisi gibi
  // satır satır ilerleyen vurgu.
  useEffect(() => {
    const section = focusRef.current
    if (!section) return
    const rows = Array.from(section.querySelectorAll<HTMLElement>('.interest-row'))
    if (rows.length === 0) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    let active = -1

    const update = () => {
      frame = 0
      const rect = section.getBoundingClientRect()
      const inView = rect.top < window.innerHeight * 0.9 && rect.bottom > window.innerHeight * 0.1
      let next = -1
      if (inView) {
        const progress = (window.innerHeight * 0.62 - rect.top) / rect.height
        next = Math.max(0, Math.min(rows.length - 1, Math.floor(progress * rows.length)))
      }
      if (next === active) return
      active = next
      rows.forEach((row, i) => row.classList.toggle('is-scan', i === active))
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
      rows.forEach((row) => row.classList.remove('is-scan'))
    }
  }, [])

  const onHeroMove = (event: MouseEvent<HTMLElement>) => {
    const el = heroRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <>
      <main id="top">
        <ScrollStage height="150vh" className="hero-stage">
          <section className="hero" aria-labelledby="hero-title" ref={heroRef} onMouseMove={onHeroMove}>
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

          {/* Sahne ilerledikçe değişen durum satırı. */}
          <div className="stage-status" aria-hidden="true">
            <span>DOSYA AÇILIYOR</span>
            <span>KAYITLAR ÇÖZÜLÜYOR</span>
            <span>YÜZEY TARANIYOR</span>
          </div>

          <div className="hero-veil" aria-hidden="true" />
        </section>
        </ScrollStage>

        <section className="about section" id="about">
          <span className="ghost-num" aria-hidden="true">01</span>

          <Reveal>
            <div className="section-label">
              <span>01</span>
              <Scramble text="ÖZNE" />
            </div>
          </Reveal>

          <div className="about-content">
            <Reveal delay={60}>
              <p className="lead">
                Sistemlerin nasıl başarısız olduğunu, iyi düşünülmüş güvenliğin ise onları nasıl
                <em> dayanıklı</em> kıldığını araştırıyorum.
              </p>
            </Reveal>
            <Reveal delay={140}>
              <div className="about-lower">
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
            </Reveal>
          </div>
        </section>

        <section className="expertise section" id="focus" aria-labelledby="expertise-title" ref={focusRef}>
          <span className="ghost-num light" aria-hidden="true">02</span>

          <div className="section-heading">
            <Reveal>
              <div className="section-label light">
                <span>02</span>
                <Scramble text="YÜZEY" />
              </div>
            </Reveal>
            <Reveal delay={70}>
              <h2 id="expertise-title">
                Bir sistemi anlamanın en iyi yolu, <em>sınırlarını</em> bulmaktır.
              </h2>
            </Reveal>
          </div>

          <div className="interest-list">
            {interests.map(([number, title, text], i) => (
              <Reveal key={number} delay={i * 80}>
                <article className="interest-row">
                  <span className="interest-number">{number}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span className="row-arrow">
                    <ArrowIcon diagonal />
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="work section" id="work" aria-labelledby="work-title">
          <span className="ghost-num" aria-hidden="true">03</span>

          <div className="work-header">
            <div>
              <Reveal>
                <div className="section-label">
                  <span>03</span>
                  <Scramble text="OPERASYONLAR" />
                </div>
              </Reveal>
              <Reveal delay={60}>
                <h2 id="work-title">
                  Fikirden çalışan
                  <br />
                  sisteme.
                </h2>
              </Reveal>
            </div>
            <Reveal delay={120}>
              <a className="text-link" href="https://github.com/l1secx" target="_blank" rel="noreferrer">
                GitHub’da tümünü gör <ArrowIcon diagonal />
              </a>
            </Reveal>
          </div>

          <Reveal delay={60}>
            <div className="project-grid">
              {projects.map((project, index) => (
                <ProjectCard project={project} index={index} key={project.name} />
              ))}
            </div>
          </Reveal>
        </section>

        <section className="research section" id="research">
          <div className="research-copy">
            <Reveal>
              <div className="section-label light">
                <span>04</span>
                <Scramble text="KAYITLAR" />
              </div>
            </Reveal>
            <Reveal delay={70}>
              <h2>
                Notlar.
                <br />
                Deneyler.
                <br />
                <em>Bulgular.</em>
              </h2>
            </Reveal>
            <Reveal delay={130}>
              <p>
                CTF çözümleri, web güvenliği deneyleri, tersine mühendislik, Linux araçları ve
                AI güvenliği üzerine çalışma notları.
              </p>
            </Reveal>
            <Reveal delay={190}>
              <Link className="coming-soon" to="/blog">
                Yazıları oku <ArrowIcon />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <TerminalCard />
          </Reveal>
        </section>

        <section className="contact section" id="contact">
          <span className="contact-ghost" aria-hidden="true">/</span>

          <div className="contact-topline">
            <span>Bir fikrin mi var?</span>
            <span>Bağımsız çalışıyor — fırsatlara açık</span>
          </div>

          <Reveal>
            <h2>
              Birlikte bir şey
              <br />
              <em>inşa edelim.</em>
            </h2>
          </Reveal>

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

          <div className="contact-marquee">
            <Marquee speed={30}>
              <span>
                BİRLİKTE BİR ŞEY İNŞA EDELİM <i>⌁</i> LET’S BUILD SOMETHING <i>⌁</i>
              </span>
            </Marquee>
          </div>
        </section>
      </main>
    </>
  )
}
