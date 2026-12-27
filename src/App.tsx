import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { initScrollMotion, shutterTransition } from './motion'
import scriptRaw from './script.js?raw'
import Contributions from './Contributions'
import ProjectPage, { MissingProject } from './ProjectPage'
import { ArrowRightIcon } from './icons'
import { getProject, PROJECTS } from './projects'
import { getAge } from './age'
import { useHeroDrift } from './useHeroDrift'
import { useHalftonePortrait } from './useHalftonePortrait'
import Scene3D from './Scene3D'

function getProjectId(hash: string) {
  const match = hash.match(/^#\/project\/([^/?#]+)/)
  return match ? decodeURIComponent(match[1]) : null
}

function App() {
  const [showAll, setShowAll] = useState(false)
  const [hash, setHash] = useState(() => window.location.hash)
  const projectId = getProjectId(hash)
  const project = projectId ? getProject(projectId) : null
  useHeroDrift(!projectId)
  useHalftonePortrait(!projectId)

  useEffect(() => initScrollMotion(), [])

  useEffect(() => {
    let current = window.location.hash
    const onHashChange = () => {
      const next = window.location.hash
      const from = getProjectId(current)
      const to = getProjectId(next)
      current = next

      // Plain section anchors keep the browser's smooth scroll.
      if (from === to) {
        setHash(next)
        return
      }

      void shutterTransition(() => {
        flushSync(() => setHash(next))
        if (to) window.scrollTo({ top: 0, behavior: 'instant' })
        else document.getElementById(next.slice(1))?.scrollIntoView({ behavior: 'instant' })
      })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (project) {
      document.title = `${project.title} | Merjohn Pagente`
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }

    document.title = 'Merjohn Pagente | Web Developer'

    if (hash && !hash.startsWith('#/')) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        requestAnimationFrame(() => target.scrollIntoView())
      }
    }
  }, [hash, project])

  useEffect(() => {
    const s = document.createElement('script')
    s.textContent = scriptRaw
    document.body.appendChild(s)
    return () => {
      if (s.parentNode) s.parentNode.removeChild(s)
    }
  }, [])
  return (
    <>
<Scene3D />
<div className="bg-fx" aria-hidden="true">
        <svg className="bg-fx__svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <filter id="bgBlur" x="-60%" y="-60%" width="220%" height="220%">
                    <feGaussianBlur stdDeviation="70"/>
                </filter>
                <radialGradient id="bgGradGold" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#f4913f" stop-opacity="0.5"/>
                    <stop offset="100%" stop-color="#f4913f" stop-opacity="0"/>
                </radialGradient>
                <radialGradient id="bgGradOrange" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#d1621f" stop-opacity="0.45"/>
                    <stop offset="100%" stop-color="#d1621f" stop-opacity="0"/>
                </radialGradient>
                <radialGradient id="bgGradCyan" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#00d9ff" stop-opacity="0.3"/>
                    <stop offset="100%" stop-color="#00d9ff" stop-opacity="0"/>
                </radialGradient>
            </defs>
            <g className="bg-fx__blob bg-fx__blob--1" filter="url(#bgBlur)">
                <path fill="url(#bgGradGold)">
                    <animate attributeName="d" dur="24s" repeatCount="indefinite"
                        values="M300,120 C420,60 560,90 610,200 C660,310 600,430 480,470 C360,510 220,470 170,360 C120,250 180,180 300,120 Z;
                                M330,150 C470,70 590,150 605,260 C620,370 530,460 410,480 C290,500 190,430 175,320 C160,210 190,230 330,150 Z;
                                M280,100 C400,40 540,110 590,220 C640,330 590,450 460,490 C330,530 210,460 160,350 C110,240 160,160 280,100 Z;
                                M300,120 C420,60 560,90 610,130 C660,310 600,430 480,470 C360,510 220,470 170,360 C120,250 180,180 300,120 Z"/>
                </path>
            </g>
            <g className="bg-fx__blob bg-fx__blob--2" filter="url(#bgBlur)">
                <path fill="url(#bgGradOrange)">
                    <animate attributeName="d" dur="30s" repeatCount="indefinite"
                        values="M1150,420 C1280,360 1420,410 1460,530 C1500,650 1420,760 1290,790 C1160,820 1040,750 1010,630 C980,510 1020,480 1150,420 Z;
                                M1180,450 C1320,400 1440,470 1450,580 C1460,690 1360,770 1240,790 C1120,810 1020,730 1010,620 C1000,510 1040,500 1180,450 Z;
                                M1120,400 C1260,330 1400,400 1450,520 C1480,620 1440,760 1300,800 C1160,840 1030,760 1080,640 C970,520 980,470 1120,400 Z;
                                M1150,420 C1380,360 1420,410 1460,530 C1500,650 1420,760 1290,790 C1160,790 1040,750 1010,630 C980,520 1020,480 1150,420 Z"/>
                </path>
            </g>
            <g className="bg-fx__blob bg-fx__blob--3" filter="url(#bgBlur)">
                <path fill="url(#bgGradCyan)">
                    <animate attributeName="d" dur="36s" repeatCount="indefinite"
                        values="M450,650 C580,600 700,660 730,770 C760,880 680,970 550,990 C420,1010 310,940 290,830 C270,720 320,700 450,650 Z;
                                M480,680 C610,610 720,690 730,790 C740,860 640,920 520,980 C400,960 300,910 310,810 C280,710 380,690 480,680 Z;
                                M420,620 C560,560 670,630 730,740 C770,850 700,960 560,1000 C540,980 400,960 300,840 C260,720 300,680 420,620 Z;
                                M450,630 C580,600 700,660 730,770 C780,880 700,950 550,980 C460,980 350,940 320,830 C350,720 420,700 450,630 Z"/>
                </path>
            </g>
            <g className="bg-fx__mesh bg-fx__mesh--1">
                <line x1="200" y1="150" x2="500" y2="80"/><line x1="500" y1="80" x2="850" y2="180"/>
                <line x1="850" y1="180" x2="1200" y2="120"/><line x1="1200" y1="120" x2="1450" y2="300"/>
                <line x1="200" y1="150" x2="150" y2="500"/><line x1="500" y1="80" x2="600" y2="450"/>
                <line x1="850" y1="180" x2="600" y2="450"/><line x1="850" y1="180" x2="950" y2="520"/>
                <line x1="1200" y1="120" x2="950" y2="520"/><line x1="1200" y1="120" x2="1300" y2="600"/>
                <line x1="1450" y1="300" x2="1300" y2="600"/><line x1="150" y1="500" x2="600" y2="450"/>
                <line x1="600" y1="450" x2="950" y2="520"/><line x1="950" y1="520" x2="1300" y2="600"/>
                <line x1="150" y1="500" x2="300" y2="800"/><line x1="600" y1="450" x2="300" y2="800"/>
                <line x1="600" y1="450" x2="700" y2="850"/><line x1="950" y1="520" x2="700" y2="850"/>
                <line x1="950" y1="520" x2="1100" y2="780"/><line x1="1300" y1="600" x2="1100" y2="780"/>
                <line x1="1300" y1="600" x2="1400" y2="900"/><line x1="300" y1="800" x2="700" y2="850"/>
                <line x1="700" y1="850" x2="1100" y2="780"/><line x1="1100" y1="780" x2="1400" y2="900"/>
                <circle cx="200" cy="150" r="5"/><circle cx="500" cy="80" r="5"/><circle cx="850" cy="180" r="5"/>
                <circle cx="1200" cy="120" r="5"/><circle cx="1450" cy="300" r="5"/><circle cx="150" cy="500" r="5"/>
                <circle cx="600" cy="450" r="6"/><circle cx="950" cy="520" r="6"/><circle cx="1300" cy="600" r="5"/>
                <circle cx="300" cy="800" r="5"/><circle cx="700" cy="850" r="5"/><circle cx="1100" cy="780" r="5"/>
                <circle cx="1400" cy="900" r="5"/>
            </g>
            <g className="bg-fx__mesh bg-fx__mesh--2">
                <polygon points="1250,650 1400,700 1430,850 1320,950 1170,900 1140,750"/>
                <polygon points="1250,650 1320,730 1290,830 1190,830 1160,730"/>
            </g>
        </svg>
    </div>

    <div className="progress-bar" aria-hidden="true"><span id="progressFill"></span></div>

    <a className="skip-link" href="#main">Skip to content</a>

    <header className="site-header">
        <div className="header-inner">
            <a href="#top" className="wordmark">MERJOHN<span>PAGENTE</span></a>
            <nav className="site-nav" aria-label="Primary">
                <a href="#top">Home</a>
                <a href="#about">About</a>

                {/* Dropdown menu (Vanilla JS - see script.js) */}
                <div className="nav-dropdown">
                    <button type="button" className="nav-dropdown__toggle" id="workMenuBtn"
                            aria-haspopup="true" aria-expanded="false" aria-controls="workMenu">
                        My Work
                        <svg className="nav-dropdown__caret" viewBox="0 0 10 6" aria-hidden="true">
                            <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4"
                                  strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </button>
                    <ul className="nav-dropdown__menu" id="workMenu" role="menu" aria-labelledby="workMenuBtn">
                        <li role="none"><a role="menuitem" href="#work">Projects</a></li>
                        <li role="none"><a role="menuitem" href="#stats">By the Numbers</a></li>
                        <li role="none"><a role="menuitem" href="#github">GitHub Activity</a></li>
                        <li role="none"><a role="menuitem" href="assets/resume.pdf" download="Merjohn-Pagente-Resume.pdf">Resume (PDF)</a></li>
                    </ul>
                </div>

                <a href="#connect">Contact</a>
            </nav>
            <div className="header-social" aria-label="Social links">
                <a href="https://github.com/MerjohnPagente" target="_blank" rel="noopener" aria-label="GitHub">GH</a>
                <a href="https://www.linkedin.com/in/merjohn-pagente-216775448" target="_blank" rel="noopener" aria-label="LinkedIn">IN</a>
                <a href="https://web.facebook.com/Mjhnnjhn" target="_blank" rel="noopener" aria-label="Facebook">FB</a>
                <a href="mailto:merjohnpagente2004@gmail.com" aria-label="Email">EM</a>
            </div>
            <input type="checkbox" id="menuToggle" className="menu-toggle-input" />
            <label htmlFor="menuToggle" className="menu-toggle" aria-label="Open menu">
                <span></span><span></span><span></span>
            </label>
        </div>
        <nav className="mobile-nav" id="mobileNav" aria-label="Mobile">
            <a href="#top">Home</a>
            <a href="#about">About</a>

            {/* Same dropdown component, stacked for mobile */}
            <div className="nav-dropdown nav-dropdown--mobile">
                <button type="button" className="nav-dropdown__toggle" id="workMenuBtnMobile"
                        aria-haspopup="true" aria-expanded="false" aria-controls="workMenuMobile">
                    My Work
                    <svg className="nav-dropdown__caret" viewBox="0 0 10 6" aria-hidden="true">
                        <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4"
                              strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </button>
                <ul className="nav-dropdown__menu" id="workMenuMobile" role="menu" aria-labelledby="workMenuBtnMobile">
                    <li role="none"><a role="menuitem" href="#work">Projects</a></li>
                    <li role="none"><a role="menuitem" href="#stats">By the Numbers</a></li>
                    <li role="none"><a role="menuitem" href="#github">GitHub Activity</a></li>
                    <li role="none"><a role="menuitem" href="assets/resume.pdf" download="Merjohn-Pagente-Resume.pdf">Resume (PDF)</a></li>
                </ul>
            </div>

            <a href="#connect">Contact</a>
        </nav>
    </header>

    <main id="main">
    {projectId ? (
        project ? <ProjectPage project={project} /> : <MissingProject />
    ) : (
        <>

        {/* HERO */}
        <section className="hero" id="top">
            <div className="hero-grid" aria-hidden="true"></div>
            <div className="hero-type" aria-hidden="true">
                <div className="hero-line">I AM A</div>
                <div className="hero-line">WEB</div>
                <div className="hero-line hero-line--accent hero-line--long">DEVELOPER</div>
            </div>
            <h1 className="sr-only">Merjohn Pagente, Web Developer & Designer</h1>

            <div className="hero-figure-wrap">
                <img className="hero-figure" src="assets/hero.png" alt="Merjohn Pagente" fetchPriority="high" />
            </div>

            <div className="hero-glow" aria-hidden="true"></div>
            <p className="hero-sub">Web Developer · UI/UX Designer · BSCS Student</p>
            <div className="hero-brand">
                <span className="hero-brand__name">Merjohn Pagente</span>
                <span className="hero-brand__tag">I Build. I Design. I Deliver.</span>
                <span className="hero-swatches" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
                <div className="hero-actions">
                    <a href="#connect" className="btn-resume btn-resume--solid" aria-label="Hire Merjohn">
                        <span className="btn-resume__label">Hire Me</span>
                        <svg className="btn-resume__arrow" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M8 7h9v9"/></svg>
                    </a>
                    <a href="assets/resume.pdf" download="Merjohn-Pagente-Resume.pdf" className="btn2 hero-resume">
                        Download resume ↓
                    </a>
                </div>
            </div>
            {/* hero spark removed */}
            <span className="hero-plus hero-plus--1" aria-hidden="true">+</span>
            <span className="hero-plus hero-plus--2" aria-hidden="true">+</span>
            <div className="scroll-cue" aria-hidden="true"><span></span>Scroll</div>
        </section>

        {/* STATEMENT / MARQUEE */}
        <section className="statement" aria-label="Positioning statement">
            <div className="marquee" aria-hidden="true">
                <div className="marquee__track">
                    <span>HTML5</span><span>·</span><span>CSS3</span><span>·</span>
                    <span>JavaScript</span><span>·</span><span>Responsive Design</span><span>·</span>
                    <span>UI/UX</span><span>·</span><span>Git & GitHub</span><span>·</span>
                    <span>Web APIs</span><span>·</span><span>Front-End</span><span>·</span>
                    <span>HTML5</span><span>·</span><span>CSS3</span><span>·</span>
                    <span>JavaScript</span><span>·</span><span>Responsive Design</span><span>·</span>
                    <span>UI/UX</span><span>·</span><span>Git & GitHub</span><span>·</span>
                    <span>Web APIs</span><span>·</span><span>Front-End</span><span>·</span>
                </div>
            </div>
        </section>

        {/* ABOUT */}
        <section className="about" id="about">
            <span className="section-num" aria-hidden="true">01</span>
            <div className="about-media">
                <img src="assets/hero.png" alt="Merjohn Pagente" loading="lazy" data-reveal-img />
            </div>
            <div className="about-copy">
                <span className="eyebrow" data-reveal>My Quest Log</span>
                <h2 data-reveal>Crafting digital worlds, one project at a time.</h2>
                <p data-reveal>
                    I'm <strong>Merjohn Pagente</strong>, a {getAge()}-year-old web developer and{' '}
                    <strong>BSCS student at Tangub City Global College</strong>, with a passion for
                    creating clean, modern, and functional websites and web applications. I specialize in
                    front-end development, crafting responsive and interactive user interfaces using HTML,
                    CSS, and JavaScript. When I'm not coding, you'll find me gaming, whether it's diving
                    into competitive matches or exploring vast open worlds, gaming fuels my creativity and
                    problem-solving skills.
                </p>
            </div>
        </section>

        <section className="info-section" id="skills">
            <span className="section-num" aria-hidden="true">02</span>
            <span className="eyebrow" data-reveal>Skills</span>
            <h2 data-reveal>What I work with</h2>
            <div className="info-grid">
                <div className="info-card" data-reveal>
                    <span className="info-card__kicker">Front end</span>
                    <h3>Web interfaces</h3>
                    <ul className="chips"><li>HTML</li><li>CSS</li><li>JavaScript</li><li>TypeScript</li><li>React</li><li>Vite</li><li>Tailwind CSS</li></ul>
                </div>
                <div className="info-card" data-reveal>
                    <span className="info-card__kicker">Mobile</span>
                    <h3>Android apps</h3>
                    <ul className="chips"><li>Flutter</li><li>Dart</li></ul>
                </div>
                <div className="info-card" data-reveal>
                    <span className="info-card__kicker">Back end</span>
                    <h3>Data and APIs</h3>
                    <ul className="chips"><li>Laravel</li><li>PHP</li><li>Node.js</li><li>Firebase</li><li>MySQL</li><li>MongoDB</li></ul>
                </div>
            </div>
        </section>

        <section className="info-section" id="services">
            <span className="section-num" aria-hidden="true">03</span>
            <span className="eyebrow" data-reveal>Services</span>
            <h2 data-reveal>How I can help</h2>
            <div className="info-grid">
                <div className="info-card" data-reveal>
                    <span className="info-card__kicker">01</span>
                    <h3>Websites</h3>
                    <p>Landing pages and portfolios that work on phones and desktops.</p>
                </div>
                <div className="info-card" data-reveal>
                    <span className="info-card__kicker">02</span>
                    <h3>Web systems</h3>
                    <p>Management and record systems with accounts and dashboards.</p>
                </div>
                <div className="info-card" data-reveal>
                    <span className="info-card__kicker">03</span>
                    <h3>Mobile apps</h3>
                    <p>Android apps built with Flutter.</p>
                </div>
            </div>
        </section>

        {/* STATS */}
        <section className="stats-section" id="stats">
            <span className="section-num" aria-hidden="true">04</span>
            <div className="stat-grid stat-grid--3">
                <div className="stat-card" data-reveal>
                    <span className="stat-platform">Projects</span>
                    <span className="stat-number">{PROJECTS.length}</span>
                    <span className="stat-label">Projects in this portfolio</span>
                </div>
                <div className="stat-card" data-reveal>
                    <span className="stat-platform">Try them</span>
                    <span className="stat-number">{PROJECTS.filter((p) => p.demo).length}</span>
                    <span className="stat-label">With a live demo or download</span>
                </div>
                <div className="stat-card" data-reveal>
                    <span className="stat-platform">Age</span>
                    <span className="stat-number">{getAge()}</span>
                    <span className="stat-label">Years old, still learning</span>
                </div>
            </div>
        </section>

        <Contributions />

        <section className="info-section" id="cases">
            <span className="section-num" aria-hidden="true">05</span>
            <span className="eyebrow" data-reveal>Case studies</span>
            <h2 data-reveal>Problems I worked on</h2>
            <div className="case" data-reveal>
                <h3>ClassCast</h3>
                <dl>
                    <div><dt>Problem</dt><dd>With no projector, TV or Wi-Fi in the room, students can’t see the slides or follow the teacher’s or reporter’s discussion.</dd></div>
                    <div><dt>Solution</dt><dd>The teacher’s phone or laptop is the server, and every student screen follows over a hotspot.</dd></div>
                    <div><dt>My role</dt><dd>Design and development · Flutter, Dart, Shelf, WebSocket</dd></div>
                </dl>
                <a className="btn2" href="#/project/classcast">Read more</a>
            </div>
            <div className="case" data-reveal>
                <h3>SyncTimer</h3>
                <dl>
                    <div><dt>Problem</dt><dd>A room needs to see the same countdown on different devices.</dd></div>
                    <div><dt>Solution</dt><dd>A host controls one clock and viewers stay in sync through Firebase, on web or Android.</dd></div>
                    <div><dt>My role</dt><dd>Design and development · React, Firebase, Capacitor</dd></div>
                </dl>
                <a className="btn2" href="#/project/synctimer">Read more</a>
            </div>
        </section>

        {/* WORK */}
        <section className="work-section" id="work">
            <span className="section-num" aria-hidden="true">06</span>
            <span className="eyebrow" data-reveal>Featured Work</span>
            <h2 data-reveal>Projects I've brought to life.</h2>
            <p className="work-section-copy" data-reveal>
                A small selection of what I've built. Each project taught me something new and pushed me forward.
            </p>

            <div className="filter-bar" data-reveal>
                <input type="radio" name="filter" id="f-all" value="all" defaultChecked />
                <label htmlFor="f-all" className="filter-btn">All</label>
                <input type="radio" name="filter" id="f-web" value="web" />
                <label htmlFor="f-web" className="filter-btn">Web Apps</label>
                <input type="radio" name="filter" id="f-mobile" value="mobile" />
                <label htmlFor="f-mobile" className="filter-btn">Mobile Apps</label>
                <input type="radio" name="filter" id="f-website" value="website" />
                <label htmlFor="f-website" className="filter-btn">Websites</label>
                <input type="radio" name="filter" id="f-design" value="design" />
                <label htmlFor="f-design" className="filter-btn">Design</label>
            </div>

            <div className={showAll ? 'work-grid is-open' : 'work-grid'}>
                <article className="work-card" data-category="mobile" data-reveal>
                    <div className="work-card__thumb">
                        <img src="assets/tinykingdom.png" alt="Tiny Kingdom" loading="lazy" className="is-contain" />
                        <div className="work-card__placeholder" aria-hidden="true">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#47abab" strokeWidth="1.5"><path d="M4 20V6h3v3h3V6h4v3h3V6h3v14z"/><path d="M10 20v-5h4v5"/></svg>
                            <span>Tiny Kingdom</span>
                        </div>
                    </div>
                    <span className="work-card__tag">Mobile App</span>
                    <h3>Tiny Kingdom</h3>
                    <p>A pixel-art Android game: hold the castle for as long as you can.</p>
                    <a className="work-about-link" href="#/project/tiny-kingdom">
                        <span>About this project</span>
                        <span className="work-about-link__icon" aria-hidden="true"><ArrowRightIcon width="12" height="12" /></span>
                    </a>
                    <div className="work-card__links">
                        <a href="https://merjohnpagente.github.io/tiny-kingdom-site/" target="_blank" rel="noopener" className="btn-work">Live Page ↗</a>
                    </div>
                </article>

                <article className="work-card" data-category="web" data-reveal>
                    <div className="work-card__thumb">
                        <img src="assets/synctimer.png" alt="SyncTimer" loading="lazy" />
                        <div className="work-card__placeholder" aria-hidden="true">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f4f4f4" strokeWidth="1.5"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2"/><path d="M9.5 2.5h5"/></svg>
                            <span>SyncTimer</span>
                        </div>
                    </div>
                    <span className="work-card__tag">Web App</span>
                    <h3>SyncTimer</h3>
                    <p>One shared countdown for every screen. The host runs the clock and everyone in the room sees the same time, synced live over Firebase, on the web or the Android app.</p>
                    <a className="work-about-link" href="#/project/synctimer">
                        <span>About this project</span>
                        <span className="work-about-link__icon" aria-hidden="true"><ArrowRightIcon width="12" height="12" /></span>
                    </a>
                    <div className="work-card__links">
                        <a href="https://johntimer.vercel.app/" target="_blank" rel="noopener" className="btn-work">Live Demo ↗</a>
                    </div>
                </article>

                <article className="work-card" data-category="web" data-reveal>
                    <div className="work-card__thumb">
                        <img src="assets/fitcore.png" alt="FitCore Gym Management" loading="lazy" className="is-contain" />
                        <div className="work-card__placeholder" aria-hidden="true">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f4913f" strokeWidth="1.5"><rect x="6" y="4" width="12" height="14" rx="2"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="8" y1="16" x2="12" y2="16"/></svg>
                            <span>FitCore Gym Management</span>
                        </div>
                    </div>
                    <span className="work-card__tag">Web App</span>
                    <h3>FitCore Gym Management</h3>
                    <p>A full gym management system with membership tracking, class scheduling, and trainer management.</p>
                    <a className="work-about-link" href="#/project/fitcore">
                        <span>About this project</span>
                        <span className="work-about-link__icon" aria-hidden="true"><ArrowRightIcon width="12" height="12" /></span>
                    </a>
<div className="work-card__links">
                        <a href="https://fitcoregyms.vercel.app" target="_blank" rel="noopener" className="btn-work">Live Demo ↗</a>
                    </div>
                </article>

                <article className="work-card" data-category="mobile" data-reveal>
                    <div className="work-card__thumb">
                        <img src="assets/fitcore-app.png" alt="FitCore GMS Mobile App" loading="lazy" className="is-contain" />
                        <div className="work-card__placeholder" aria-hidden="true">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f4913f" strokeWidth="1.5"><rect x="6" y="4" width="12" height="14" rx="2"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="8" y1="16" x2="12" y2="16"/></svg>
                            <span>FitCore GMS Mobile App</span>
                        </div>
                    </div>
                    <span className="work-card__tag">Mobile App</span>
                    <h3>FitCore GMS Mobile App</h3>
                    <p>The Android app for FitCore. Members show a daily-rotating check-in QR, renew by GCash and track workouts; staff scan the door and confirm payments.</p>
                    <a className="work-about-link" href="#/project/fitcore-app">
                        <span>About this project</span>
                        <span className="work-about-link__icon" aria-hidden="true"><ArrowRightIcon width="12" height="12" /></span>
                    </a>
                    <div className="work-card__links">
                        <a href="https://github.com/merjohnpagente/fitcore-android/releases/latest" target="_blank" rel="noopener" className="btn-work">Download APK ↗</a>
                    </div>
                </article>

                <article className="work-card" data-category="website" data-reveal>
                    <div className="work-card__thumb">
                        <img src="assets/classcast.png" alt="ClassCast" loading="lazy" />
                        <div className="work-card__placeholder" aria-hidden="true">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f4913f" strokeWidth="1.5"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 8h12"/><path d="M6 12h8"/><path d="M6 16h4"/></svg>
                            <span>ClassCast</span>
                        </div>
                    </div>
                    <span className="work-card__tag">Website</span>
                    <h3>ClassCast</h3>
                    <p>ClassCast is an offline classroom casting app. The teacher's phone or laptop becomes the local server; students join over the same Wi-Fi or hotspot and follow the lesson live with no internet, accounts or cloud required.</p>
                    <a className="work-about-link" href="#/project/classcast">
                        <span>About this project</span>
                        <span className="work-about-link__icon" aria-hidden="true"><ArrowRightIcon width="12" height="12" /></span>
                    </a>
<div className="work-card__links">
                        <a href="https://classcastmjdev.vercel.app" target="_blank" rel="noopener" className="btn-work">Live Demo ↗</a>
                    </div>
                </article>

                <article className="work-card" data-category="website" data-reveal>
                    <div className="work-card__thumb">
                        <img src="assets/johnfood.png" alt="Johnfood Delivery" loading="lazy" />
                        <div className="work-card__placeholder" aria-hidden="true">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f4913f" strokeWidth="1.5"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 8h12"/><path d="M6 12h8"/><path d="M6 16h4"/></svg>
                            <span>Johnfood Delivery</span>
                        </div>
                    </div>
                    <span className="work-card__tag">Website</span>
                    <h3>Johnfood Delivery</h3>
                    <p>Johnfood Delivery is a food ordering and delivery website where users can browse restaurant menus, discover their favorite meals, and place orders for delivery or pickup. It features an intuitive shopping cart, real-time order tracking, and a seamless checkout experience, making food ordering fast, convenient, and enjoyable.</p>
                    <a className="work-about-link" href="#/project/johnfood">
                        <span>About this project</span>
                        <span className="work-about-link__icon" aria-hidden="true"><ArrowRightIcon width="12" height="12" /></span>
                    </a>
<div className="work-card__links">
                        <a href="https://johnfoodland.vercel.app" target="_blank" rel="noopener" className="btn-work">Live Demo ↗</a>
                    </div>
                </article>

                <article className="work-card" data-category="web" data-reveal>
                    <div className="work-card__thumb">
                        <img src="assets/momentum.png" alt="Momentum" loading="lazy" />
                        <div className="work-card__placeholder" aria-hidden="true">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#e4913f" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/><line x1="8" y1="2" x2="16" y2="2"/></svg>
                            <span>Momentum</span>
                        </div>
                    </div>
                    <span className="work-card__tag">Web App</span>
                    <h3>Momentum</h3>
                    <p>A single-file gym management system for members, memberships, payments and check-ins.</p>
                    <a className="work-about-link" href="#/project/momentum">
                        <span>About this project</span>
                        <span className="work-about-link__icon" aria-hidden="true"><ArrowRightIcon width="12" height="12" /></span>
                    </a>
<div className="work-card__links">
                        <a href="https://merjohnpagente.github.io/MOMENTUM/" target="_blank" rel="noopener" className="btn-work">Live Demo ↗</a>
                    </div>
                </article>

                <article className="work-card" data-category="web" data-reveal>
                    <div className="work-card__thumb">
                        <img src="assets/gorillagym.png" alt="Gorilla Gym" loading="lazy" />
                        <div className="work-card__placeholder" aria-hidden="true">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#00e676" strokeWidth="1.5"><rect x="6" y="4" width="12" height="14" rx="2"/><path d="M8 8h8"/><path d="M8 12h8"/><path d="M8 16h5"/></svg>
                            <span>Gorilla Gym</span>
                        </div>
                    </div>
                    <span className="work-card__tag">Web App</span>
                    <h3>Gorilla Gym</h3>
                    <p>Flutter-based gym management. Strength · Focus · Discipline. Manages members, billing, trainers, and check-ins.</p>
                    <a className="work-about-link" href="#/project/gorilla-gym">
                        <span>About this project</span>
                        <span className="work-about-link__icon" aria-hidden="true"><ArrowRightIcon width="12" height="12" /></span>
                    </a>
<div className="work-card__links">
                        <a href="https://merjohnpagente.github.io/gorillagymapp/" target="_blank" rel="noopener" className="btn-work">Live Demo ↗</a>
                    </div>
                </article>

                <article className="work-card" data-category="web" data-reveal>
                    <div className="work-card__thumb">
                        <img src="assets/spotify.png" alt="Spotify" loading="lazy" />
                        <div className="work-card__placeholder" aria-hidden="true">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1ed760" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M7 14c2 1 6 1 8 0"/><path d="M8 17c1.5 1 4.5 1 6 0"/><path d="M7 11c2.5 1.2 7 1.2 10 0"/></svg>
                            <span>Spotify</span>
                        </div>
                    </div>
                    <span className="work-card__tag">Web App</span>
                    <h3>Spotify</h3>
                    <p>Spotify-inspired streaming UI: dark theme, browse / search / play with YouTube ad-free audio.</p>
                    <a className="work-about-link" href="#/project/spotify">
                        <span>About this project</span>
                        <span className="work-about-link__icon" aria-hidden="true"><ArrowRightIcon width="12" height="12" /></span>
                    </a>
<div className="work-card__links">
                        <a href="https://merjohnpagente.github.io/spotify/" target="_blank" rel="noopener" className="btn-work">Live Demo ↗</a>
                    </div>
                </article>

                <article className="work-card" data-category="web" data-reveal>
                    <div className="work-card__thumb">
                        <img src="assets/saristore.png" alt="SariStore" loading="lazy" />
                        <div className="work-card__placeholder" aria-hidden="true">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="1.5"><path d="M4 9l1-5h14l1 5"/><path d="M5 9v11h14V9"/><path d="M10 20v-5h4v5"/></svg>
                            <span>SariStore</span>
                        </div>
                    </div>
                    <span className="work-card__tag">Web App</span>
                    <h3>SariStore</h3>
                    <p>Full-stack inventory, selling and utang tracking for sari-sari stores. React dashboard with a Laravel and MySQL API.</p>
                    <a className="work-about-link" href="#/project/saristore">
                        <span>About this project</span>
                        <span className="work-about-link__icon" aria-hidden="true"><ArrowRightIcon width="12" height="12" /></span>
                    </a>
<div className="work-card__links">
                        <a href="https://saristoreinventory.gt.tc/" target="_blank" rel="noopener" className="btn-work">Live Demo ↗</a>
                    </div>
                </article>

                <article className="work-card" data-category="web" data-reveal>
                    <div className="work-card__thumb">
                        <img src="assets/migcanaway.png" alt="Barangay Migcanaway Resident Survey" loading="lazy" className="is-contain" />
                        <div className="work-card__placeholder" aria-hidden="true">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="1.5"><path d="M4 20V8l8-5 8 5v12"/><path d="M9 20v-6h6v6"/></svg>
                            <span>Migcanaway</span>
                        </div>
                    </div>
                    <span className="work-card__tag">Web App</span>
                    <h3>Barangay Migcanaway Resident Survey</h3>
                    <p>Resident survey and assistance tracking for Barangay Migcanaway, Tangub City. Public survey page plus an admin dashboard, built with React and Laravel.</p>
                    <a className="work-about-link" href="#/project/migcanaway">
                        <span>About this project</span>
                        <span className="work-about-link__icon" aria-hidden="true"><ArrowRightIcon width="12" height="12" /></span>
                    </a>
                    <div className="work-card__links">
                        <a href="https://barangaymigcanaway.vercel.app/" target="_blank" rel="noopener" className="btn-work">Live Demo ↗</a>
                    </div>
                </article>

                <article className="work-card" data-category="website" data-reveal>
                    <div className="work-card__thumb">
                        <img src="assets/trackmate.png" alt="Trackmate" loading="lazy" className="is-contain" />
                        <div className="work-card__placeholder" aria-hidden="true">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2dd4bf" strokeWidth="1.5"><path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>
                            <span>Trackmate</span>
                        </div>
                    </div>
                    <span className="work-card__tag">Website</span>
                    <h3>Trackmate</h3>
                    <p>Consent-based live location sharing for Android. See the people you approve on a map with battery level, online status and a history trail.</p>
                    <a className="work-about-link" href="#/project/trackmate">
                        <span>About this project</span>
                        <span className="work-about-link__icon" aria-hidden="true"><ArrowRightIcon width="12" height="12" /></span>
                    </a>
                    <div className="work-card__links">
                        <a href="https://trackmatemjsdev.vercel.app/" target="_blank" rel="noopener" className="btn-work">Live Demo ↗</a>
                    </div>
                </article>
            </div>
            <button type="button" className="btn2 show-more" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
                {showAll ? 'Show fewer' : `Show all ${PROJECTS.length} projects`}
            </button>
        </section>

        <section className="info-section" id="education">
            <span className="section-num" aria-hidden="true">07</span>
            <span className="eyebrow" data-reveal>Education</span>
            <h2 data-reveal>Where I study</h2>
            <div className="info-grid">
                <div className="info-card" data-reveal>
                    <span className="info-card__kicker">Present</span>
                    <h3>BS Computer Science</h3>
                    <p>Tangub City Global College</p>
                </div>
            </div>
        </section>

        {/* CONNECT */}
        <section className="connect" id="connect">
            <span className="section-num" aria-hidden="true">08</span>
            <div className="connect-watermark" aria-hidden="true">LET'S TALK</div>
            <div className="connect-inner">
                <span className="eyebrow" data-reveal>Contact me</span>
                <h2 data-reveal>Let's build something <em>together.</em></h2>
                <p className="connect-copy" data-reveal>
                    Have a project, a role to fill, or just want to talk code? Drop a message below. I usually reply within a day.
                </p>

                <div className="connect-grid" data-reveal>
                    <a className="connect-card" href="mailto:merjohnpagente2004@gmail.com">
                        <span className="connect-card__icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 4l-10 8L2 4"/></svg>
                        </span>
                        <div className="connect-card__text">
                            <span className="connect-card__name">Email</span>
                            <span className="connect-card__meta">merjohnpagente2004@gmail.com</span>
                        </div>
                    </a>
                    <a href="https://github.com/MerjohnPagente" target="_blank" rel="noopener" className="connect-card">
                        <span className="connect-card__icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S17.73.825 14 3a9.48 9.48 0 0 0-6 0C1.27.825 1 3 1 3a5.07 5.07 0 0 0-.09 1.77A5.44 5.44 0 0 0 2 8.5c0 5.49 3.3 6.64 6.44 7A3.37 3.37 0 0 0 7.5 18v3"/></svg>
                        </span>
                        <div className="connect-card__text">
                            <span className="connect-card__name">GitHub</span>
                            <span className="connect-card__meta">MerjohnPagente</span>
                        </div>
                    </a>
                    <a href="https://www.linkedin.com/in/merjohn-pagente-216775448" target="_blank" rel="noopener" className="connect-card">
                        <span className="connect-card__icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                        </span>
                        <div className="connect-card__text">
                            <span className="connect-card__name">LinkedIn</span>
                            <span className="connect-card__meta">Merjohn Pagente</span>
                        </div>
                    </a>
                    <a href="https://web.facebook.com/Mjhnnjhn" target="_blank" rel="noopener" className="connect-card">
                        <span className="connect-card__icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                        </span>
                        <div className="connect-card__text">
                            <span className="connect-card__name">Facebook</span>
                            <span className="connect-card__meta">Merjohn Pagente</span>
                        </div>
                    </a>
                </div>

                <a className="connect-cta" href="mailto:merjohnpagente2004@gmail.com" data-reveal>
                    <span className="connect-cta__label">Send Me an Email</span>
                    <span className="connect-cta__url">merjohnpagente2004@gmail.com</span>
                    <span className="connect-cta__arrow" aria-hidden="true">↗</span>
                </a>
            </div>
        </section>

        </>
    )}
    </main>

    <footer className="site-footer">
        <span>&copy; 2026 MerJohn Pagente. All rights reserved.</span>
        <span>Web Developer · UI/UX Designer · Front-End Specialist</span>
    </footer>

    </>
  )
}

export default App
