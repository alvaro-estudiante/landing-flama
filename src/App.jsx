import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Globe, TrendingUp, Flame, Target, Zap, Palette, ChevronDown, Check, Menu, X, Instagram, Linkedin, ArrowRight, Plus, ArrowUpRight, Code, Share2, BarChart3, MousePointerClick, ExternalLink } from 'lucide-react';

// ─── CONSTANTS ──────────────────────────────────────────────
const LOGO_FULL = 'https://res.cloudinary.com/dvtyyznog/image/upload/v1771244127/Flama_imagotipo_color_blanco_r8ecti.png';
const LOGO_ICON = 'https://res.cloudinary.com/dvtyyznog/image/upload/v1771244127/Flama_icono_color_loj4jc.png';
const LOGO_TEXT = 'https://res.cloudinary.com/dvtyyznog/image/upload/v1771244128/Flama_Isotipo_blanco_wlg1hb.png';
const VIDEO_BG = 'https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_30fps.mp4';

// Branded gradient placeholder generator
const gradPH = (h1, h2, s = 600, label = '') => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${s}' height='${Math.round(s * 1.33)}'><defs><linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' stop-color='${h1}'/><stop offset='100%' stop-color='${h2}'/></linearGradient></defs><rect width='100%' height='100%' fill='url(%23g)'/><text x='50%' y='50%' fill='rgba(255,255,255,.08)' font-family='monospace' font-size='${s / 8}' text-anchor='middle' dominant-baseline='middle'>${label}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};
const COL_IMAGES = [
  Array.from({ length: 6 }, (_, i) => gradPH('#1a0a00', '#FF6B35', 600, ['</>', 'SEO', 'ROI', 'CTA', 'API', 'UX'][i])),
  Array.from({ length: 6 }, (_, i) => gradPH('#0a0a1a', '#3b82f6', 600, ['AI', 'ML', 'DB', 'SRV', 'K8s', 'ETL'][i])),
  Array.from({ length: 6 }, (_, i) => gradPH('#0a1a0a', '#22c55e', 600, ['CSS', 'JSX', 'SQL', 'GIT', 'NPM', 'DOM'][i])),
  Array.from({ length: 6 }, (_, i) => gradPH('#1a0a1a', '#a855f7', 600, ['FIG', 'SVG', 'PNG', 'UI', 'DX', 'CX'][i])),
];

const PROCESS_IMAGES = [
  gradPH('#1a0500', '#FF6B35', 1200, '01'),
  gradPH('#1a0800', '#FF8C5A', 1200, '02'),
  gradPH('#1a0300', '#CC5629', 1200, '03'),
];

const SERVICES = [
  {
    icon: Globe, title: 'Desarrollo Web',
    desc: 'Tu web da asco. Y lo sabes.',
    bullets: ['Webs que follan a tu competencia mientras duermes', 'PageSpeed 95+ o te devolvemos la pasta', 'Codigo limpio. Cero basura de plantilla.'],
    tools: ['React', 'WordPress', 'Shopify', 'Next.js', 'Figma'],
    image: gradPH('#0a0a1a', '#FF6B35', 800, 'WEB'),
  },
  {
    icon: TrendingUp, title: 'SEO & Posicionamiento',
    desc: 'Si Google no te encuentra, no existes.',
    bullets: ['Dominamos el algoritmo hasta que te indexe', 'Keywords reales, no las mierdas que inventas tu', 'Resultados o largo. Sin excusas.'],
    tools: ['Ahrefs', 'Screaming Frog', 'Search Console', 'SEMrush'],
    image: gradPH('#0a1a0a', '#22c55e', 800, 'SEO'),
  },
  {
    icon: Flame, title: 'Social Media',
    desc: 'Tus redes dan pena ajena. Punto.',
    bullets: ['Contenido que la gente comparte, no que ignora', 'Cero Mr. Wonderful. Solo hostias de realidad.', 'Cuando la cagues, salvamos tu culo.'],
    tools: ['Meta Business', 'Canva Pro', 'Buffer', 'CapCut'],
    image: gradPH('#1a0a1a', '#a855f7', 800, 'SMM'),
  },
  {
    icon: Target, title: 'Publicidad Digital',
    desc: 'Cada euro mal gastado en ads me jode personalmente.',
    bullets: ['Meta Ads que convierten, no que solo ve tu ex', 'Retargeting agresivo: perseguimos hasta que compren', 'ROAS real o cambiamos todo. Sin mierdas.'],
    tools: ['Meta Ads Manager', 'Google Ads', 'Google Analytics 4', 'Looker Studio'],
    image: gradPH('#1a1a0a', '#eab308', 800, 'ADS'),
  },
  {
    icon: Zap, title: 'Automatizacion & IA',
    desc: 'Tu competencia ya usa IA. Tu sigues con Excel.',
    bullets: ['Bots que atienden mejor que tu puto equipo', 'Automatizamos todo: tu solo mira como entra la pasta', 'IA 24/7 sin quejarse ni pedir vacaciones'],
    tools: ['n8n', 'Make', 'OpenAI API', 'HubSpot', 'Zapier'],
    image: gradPH('#0a0a1a', '#3b82f6', 800, 'AI'),
  },
  {
    icon: Palette, title: 'Branding & Disenyo',
    desc: 'Tu logo lo hizo tu primo borracho. Se nota.',
    bullets: ['Identidad visual que impone respeto', 'Si usas Comic Sans mereces que te cierren el negocio', 'Material que no da verguenza ensenyar en una reunion'],
    tools: ['Figma', 'Adobe Illustrator', 'Photoshop', 'After Effects'],
    image: gradPH('#1a0a0a', '#f43f5e', 800, 'BRD'),
  },
];
const STEPS = [
  { badge: 'Semana 1', num: '01', title: 'ESTRATEGIA', desc: 'Nos sentamos contigo. Entendemos qué quieres. Definimos cómo hacerlo.' },
  { badge: 'Semanas 2-3', num: '02', title: 'DISEÑO', desc: 'Lo diseñamos. Te lo enseñamos. Lo iteramos juntos hasta que te explote la cabeza.' },
  { badge: 'Semanas 3-5', num: '03', title: 'DESARROLLO & LANZAMIENTO', desc: 'Lo construimos, lo lanzamos, lo medimos. Y si algo falla, lo arreglamos.' },
];

const FAQS = [
  { q: '¿Trabajáis con cualquier negocio?', a: 'No. Si no encajas, te lo decimos. Trabajamos con quien quiere crecer de verdad y está dispuesto a implicarse.' },
  { q: '¿Cuánto tarda un proyecto?', a: 'Depende. Un Pack Ignición en 2-3 semanas. Un Pack Llamarada, 4-6. Pero no nos metas prisa si quieres algo bueno.' },
  { q: '¿Qué incluye la consultoría?', a: '30 minutos. Sin rodeos. Analizamos tu situación, te decimos lo que necesitas oír y si podemos ayudarte.' },
  { q: '¿Qué tecnologías usáis?', a: 'La que haga falta. React, WordPress, Shopify, n8n, IA. Elegimos la herramienta, no al revés.' },
  { q: '¿Por qué FLAMA y no otra agencia?', a: 'Porque no subcontratamos, no prometemos milagros y no hacemos cosas bonitas que no sirven para nada.' },
];

const NAV_LINKS = ['Servicios', 'Proceso', 'Proyectos', 'Nosotros', 'FAQ'];

const PORTFOLIO = [
  {
    logo: 'https://pilarbox.com/wp-content/uploads/2025/12/Logotipo-Pilarbox-PNG-scaled.png',
    client: 'Pilarbox',
    category: 'Web & SEO',
    tagline: 'Diseño web corporativo + SEO industrial',
    desc: 'Rediseño completo de la web corporativa de Pilarbox, empresa líder en soluciones de almacenaje y logística. Arquitectura de contenidos orientada a conversión B2B, optimización SEO técnica para posicionamiento en sector industrial y landing pages de producto con fichas técnicas interactivas.',
    results: ['+180% tráfico orgánico', 'Top 5 keywords sector', '3x leads/mes'],
    link: 'https://pilarbox.com',
  },
  {
    logo: 'https://grupofasst.es/wp-content/uploads/2022/11/grupo-fasst-blanco.png',
    client: 'Grupo FASST',
    category: 'Web & SEO',
    tagline: 'Plataforma multi-sede + SEO local',
    desc: 'Desarrollo de ecosistema web para la Academia Andaluza de Socorristas: plataforma de matrículas online, landing pages por provincia (8 sedes), blog SEO con contenido formativo y sistema de reservas integrado. SEO local en las 8 provincias andaluzas.',
    results: ['+320% matrículas online', 'SEO local 8 provincias', '95+ PageSpeed'],
    link: 'https://grupofasst.es',
  },
  {
    logo: 'https://iebsociety.uma.es/wp-content/uploads/2024/12/Logotipo-IEB-Society-e1733820385597-1024x415.png',
    client: 'IEB Society',
    category: 'Web & SEO',
    tagline: 'Web institucional + repositorio académico',
    desc: 'Diseño y desarrollo de la web del Instituto de Economía y Empresa de la Universidad de Málaga. Portal de investigación con repositorio de publicaciones, sistema de noticias, landing pages para conferencias y sección de laboratorios especializados.',
    results: ['Portal académico completo', 'Repositorio publicaciones', 'Diseño UMA-compliant'],
    link: 'https://iebsociety.uma.es',
  },
  {
    logo: 'https://socialpath.es/wp-content/uploads/2023/12/Logo-negativo_150.png',
    client: 'Social Path ERP',
    category: 'IA & Automatización',
    tagline: 'Sistema IA predictivo + ERP inteligente',
    desc: 'Implementación de módulos de inteligencia artificial en el ERP de Social Path: predicción de demanda social, automatización de flujos de trabajo entre departamentos, dashboard con KPIs en tiempo real y sistema de alertas inteligentes basado en patrones de datos.',
    results: ['-60% tareas manuales', 'Predicción 92% accuracy', 'ROI 4x en 6 meses'],
    link: 'https://socialpath.es',
  },
  {
    logo: 'https://trinvest.es/wp-content/uploads/2025/09/cropped-Logo-Trinvest-blanco.webp',
    client: 'Trinvest',
    category: 'IA & Automatización',
    tagline: 'IA conversacional + onboarding financiero',
    desc: 'Desarrollo del sistema de onboarding automatizado para la fintech Trinvest: asistente IA conversacional para verificación KYC, scoring crediticio automático con machine learning, integración con APIs bancarias y flujo de alta 100% digital en menos de 5 minutos.',
    results: ['Onboarding 5 min', 'KYC automático 99.2%', '-70% coste operativo'],
    link: 'https://trinvest.es',
  },
];

// ─── HOOKS ──────────────────────────────────────────────────
function useScrollReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = el.querySelectorAll('[data-reveal]');
    if (!targets.length) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('revealed');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    targets.forEach((t) => obs.observe(t));
    return () => obs.disconnect();
  }, []);
  return ref;
}

function useCounterAnimation(target, suffix = '') {
  const [display, setDisplay] = useState(`0${suffix}`);
  const ref = useRef(null);
  const triggered = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !triggered.current) {
        triggered.current = true;
        obs.disconnect();
        const start = performance.now();
        const dur = 2000;
        const step = (now) => {
          const t = Math.min((now - start) / dur, 1);
          const ease = 1 - Math.pow(2, -10 * t);
          setDisplay(`${Math.round(ease * target)}${suffix}`);
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, suffix]);
  return { ref, display };
}

function useMagneticTilt() {
  const ref = useRef(null);
  const handleMouse = useCallback((e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${y * -8}deg) translateY(-6px) scale(1.02)`;
    const glow = el.querySelector('.card-glow');
    if (glow) {
      glow.style.opacity = '1';
      glow.style.background = `radial-gradient(circle at ${(x + 0.5) * 100}% ${(y + 0.5) * 100}%, rgba(255,107,53,0.12) 0%, transparent 60%)`;
    }
  }, []);
  const handleLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'perspective(800px) rotateY(0) rotateX(0) translateY(0) scale(1)';
    const glow = el.querySelector('.card-glow');
    if (glow) glow.style.opacity = '0';
  }, []);
  return { ref, handleMouse, handleLeave };
}

function smoothScroll(id) {
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

// ─── NAVBAR ─────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);
  const nav = (id) => { smoothScroll(id.toLowerCase()); setMenuOpen(false); };
  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner">
        <img src={LOGO_FULL} alt="FLAMA Studio" className="nav__logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
        <div className="nav__links">
          {NAV_LINKS.map((l) => (
            <button key={l} className="nav__link" onClick={() => nav(l === 'Servicios' ? 'servicios' : l === 'Proceso' ? 'proceso' : l === 'Nosotros' ? 'nosotros' : 'faq')}>
              {l}
            </button>
          ))}
        </div>
        <button className="nav__cta" onClick={() => nav('contacto')}>
          <span>Encender reunión</span><ArrowRight size={14} />
        </button>
        <button className="nav__hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {menuOpen && (
        <div className="nav__mobile">
          <div className="nav__mobile-overlay" onClick={() => setMenuOpen(false)} />
          <div className="nav__mobile-panel">
            <img src={LOGO_FULL} alt="FLAMA" className="nav__mobile-logo" />
            {NAV_LINKS.map((l) => (
              <button key={l} className="nav__mobile-link" onClick={() => nav(l === 'Servicios' ? 'servicios' : l === 'Proceso' ? 'proceso' : l === 'Nosotros' ? 'nosotros' : 'faq')}>
                {l}
              </button>
            ))}
            <button className="nav__cta nav__cta--mobile" onClick={() => nav('contacto')}>
              <span>Encender reunión</span><ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

// ─── HERO ───────────────────────────────────────────────────
function HeroColumns() {
  const durations = [25, 35, 30, 40];
  const dirs = ['scrollUp', 'scrollDown', 'scrollUp', 'scrollDown'];
  return (
    <div className="hero__columns" aria-hidden="true">
      {COL_IMAGES.map((imgs, ci) => (
        <div className="hero__col" key={ci} style={{ animationName: dirs[ci], animationDuration: `${durations[ci]}s` }}>
          {[...imgs, ...imgs].map((src, i) => (
            <img key={i} src={src} alt="" className="hero__col-img" loading="lazy" />
          ))}
        </div>
      ))}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="hero">
      <video className="hero__video" autoPlay muted loop playsInline preload="metadata">
        <source src={VIDEO_BG} type="video/mp4" />
      </video>
      <div className="hero__gradient" />
      <HeroColumns />
      <div className="hero__content">
        <div className="hero__badge" data-reveal style={{ transitionDelay: '0.2s' }}>
          Esto no es para todos
        </div>
        <h1 className="hero__headline">
          <span className="hero__line" data-reveal style={{ transitionDelay: '0.3s' }}>NO TE</span>
          <span className="hero__line" data-reveal style={{ transitionDelay: '0.45s' }}>GARANTIZAMOS</span>
          <span className="hero__line" data-reveal style={{ transitionDelay: '0.6s' }}>RESULTADOS</span>
        </h1>
        <p className="hero__sub" data-reveal style={{ transitionDelay: '0.75s' }}>
          Te garantizamos que si no hablas con nosotros, no nos pasas material y no nos das feedback real — no va a salir bien. Esto no es magia. Es trabajo codo con codo.
        </p>
        <div className="hero__buttons" data-reveal style={{ transitionDelay: '0.9s' }}>
          <button className="btn btn--primary" onClick={() => smoothScroll('servicios')}>Demuéstralo ↓</button>
          <button className="btn btn--outline" onClick={() => smoothScroll('contacto')}>Háblanos claro →</button>
        </div>
      </div>
      <div className="hero__scroll" data-reveal style={{ transitionDelay: '1.1s' }}>
        <ChevronDown size={20} />
      </div>
    </section>
  );
}

// ─── MARQUEE ────────────────────────────────────────────────
function Marquee({ text = 'servicios' }) {
  const items = Array.from({ length: 10 }, (_, i) => (
    <span className="marquee__text" key={i}>{text} <span className="marquee__dot">·</span> </span>
  ));
  return (
    <div className="marquee">
      <div className="marquee__row marquee__row--left"><div className="marquee__track">{items}{items}</div></div>
      <div className="marquee__row marquee__row--right"><div className="marquee__track">{items}{items}</div></div>
    </div>
  );
}

// ─── SERVICES (TAB LAYOUT) ──────────────────────────────────
function Services() {
  const ref = useScrollReveal();
  const [active, setActive] = useState(0);
  const svc = SERVICES[active];
  const Icon = svc.icon;
  return (
    <section className="section" id="servicios" ref={ref}>
      <div className="wrap">
        <div className="section__tag" data-reveal>LO QUE HACEMOS</div>
        <h2 className="section__title" data-reveal>Sin adornos.</h2>
        <p className="section__sub" data-reveal>Si no te convence, no trabajes con nosotros.</p>
        <div className="svc-tabs" data-reveal>
          <div className="svc-tabs__nav">
            {SERVICES.map((s, i) => {
              const I = s.icon;
              return (
                <button
                  key={i}
                  className={`svc-tabs__tab${i === active ? ' svc-tabs__tab--active' : ''}`}
                  onClick={() => setActive(i)}
                >
                  <span className="svc-tabs__tab-num">{String(i + 1).padStart(2, '0')}</span>
                  <I size={18} />
                  <span className="svc-tabs__tab-name">{s.title}</span>
                  <ArrowRight size={14} className="svc-tabs__tab-arrow" />
                </button>
              );
            })}
          </div>
          <div className="svc-tabs__panel" key={active}>
            <div className="svc-tabs__panel-header">
              <div className="svc-tabs__panel-icon"><Icon size={36} /></div>
              <div>
                <h3 className="svc-tabs__panel-title">{svc.title}</h3>
                <p className="svc-tabs__panel-tag">{svc.desc}</p>
              </div>
            </div>
            <div className="svc-tabs__panel-cols">
              <div>
                <h4 className="svc-tabs__panel-section">Qué incluye</h4>
                <ul className="svc-tabs__panel-list">
                  {svc.bullets.map((b, i) => (
                    <li key={i}><Check size={14} /><span>{b}</span></li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="svc-tabs__panel-section">Herramientas</h4>
                <div className="svc-tabs__panel-tools">
                  {svc.tools.map((t, i) => (
                    <span key={i} className="svc-tabs__panel-tool">{t}</span>
                  ))}
                </div>
                <button className="svc-tabs__panel-cta" onClick={() => smoothScroll('contacto')}>
                  Solicitar presupuesto <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── PORTFOLIO ──────────────────────────────────────────────
function Portfolio() {
  const ref = useScrollReveal();
  const trackRef = useRef(null);
  return (
    <section className="section portfolio" id="proyectos" ref={ref}>
      <div className="wrap">
        <div className="section__tag" data-reveal>PROYECTOS</div>
        <h2 className="section__title" data-reveal>Pruebas. No promesas.</h2>
        <p className="section__sub" data-reveal>Lo hicimos. Aquí está.</p>
      </div>
      <div className="portfolio__track-wrap">
        <div className="portfolio__track" ref={trackRef}>
          {PORTFOLIO.map((p, i) => (
            <PortfolioCard key={i} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PortfolioCard({ project, index }) {
  const { ref, handleMouse, handleLeave } = useMagneticTilt();
  const isAI = project.category.includes('IA');
  return (
    <div
      className={`portfolio__card${isAI ? ' portfolio__card--ai' : ''}`}
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ animationDelay: `${index * 0.12}s` }}
    >
      <div className="card-glow" />
      <div className="portfolio__card-top">
        <span className={`portfolio__card-cat${isAI ? ' portfolio__card-cat--ai' : ''}`}>
          {project.category}
        </span>
        <a href={project.link} target="_blank" rel="noopener noreferrer" className="portfolio__card-link">
          <ExternalLink size={14} />
        </a>
      </div>
      <div className="portfolio__card-logo-wrap">
        <img src={project.logo} alt={project.client} className="portfolio__card-logo" loading="lazy" />
      </div>
      <h3 className="portfolio__card-name">{project.client}</h3>
      <p className="portfolio__card-tagline">{project.tagline}</p>
      <p className="portfolio__card-desc">{project.desc}</p>
      <div className="portfolio__card-results">
        {project.results.map((r, i) => (
          <span key={i} className="portfolio__card-result">{r}</span>
        ))}
      </div>
    </div>
  );
}

// ─── SCROLLYTELLING ─────────────────────────────────────────
function Scrollytelling() {
  const [activeStep, setActiveStep] = useState(0);
  const stepsRef = useRef([]);
  const sectionRef = useScrollReveal();
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  useEffect(() => {
    if (isMobile) return;
    const observers = stepsRef.current.map((el, i) => {
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveStep(i); },
        { threshold: 0.5 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, [isMobile]);

  if (isMobile) {
    return (
      <section className="scroll-story section" id="proceso" ref={sectionRef}>
        <div className="wrap">
          <div className="section__tag" data-reveal>NUESTRO PROCESO</div>
          <h2 className="section__title" data-reveal>Así curra esto</h2>
          {STEPS.map((step, i) => (
            <div key={i} data-reveal style={{ marginBottom: 60, transitionDelay: `${i * 0.15}s` }}>
              <img src={PROCESS_IMAGES[i]} alt={step.title} className="scroll-story__step-mobile-img" loading="lazy" />
              <div className="scroll-story__step-badge">{step.badge}</div>
              <div className="scroll-story__step-num">{step.num}</div>
              <h3 className="scroll-story__step-title">{step.title}</h3>
              <p className="scroll-story__step-desc">{step.desc}</p>
            </div>
          ))}
          <div className="scroll-story__cta">
            <button className="btn btn--primary" onClick={() => smoothScroll('contacto')}>Encender mi proyecto →</button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="scroll-story" id="proceso" ref={sectionRef}>
      <div className="wrap" style={{ padding: 0 }}>
        <div style={{ padding: '0 clamp(20px,5vw,60px)', marginBottom: 32 }}>
          <div className="section__tag" data-reveal>NUESTRO PROCESO</div>
          <h2 className="section__title" data-reveal>Así curra esto</h2>
        </div>
        <div className="scroll-story__inner">
          <div className="scroll-story__visual">
            <div className="scroll-story__img-wrap">
              {PROCESS_IMAGES.map((src, i) => (
                <img key={i} src={src} alt={STEPS[i].title} className="scroll-story__img" style={{ opacity: activeStep === i ? 1 : 0 }} loading="lazy" />
              ))}
              <div className="scroll-story__img-overlay" />
            </div>
          </div>
          <div className="scroll-story__steps" style={{ position: 'relative' }}>
            <div className="scroll-story__line" />
            {STEPS.map((step, i) => (
              <div key={i} ref={(el) => (stepsRef.current[i] = el)} className={`scroll-story__step ${activeStep === i ? 'active' : ''}`}>
                <div className="scroll-story__step-badge">{step.badge}</div>
                <div className="scroll-story__step-num">{step.num}</div>
                <h3 className="scroll-story__step-title">{step.title}</h3>
                <p className="scroll-story__step-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="scroll-story__cta" data-reveal>
          <button className="btn btn--primary" onClick={() => smoothScroll('contacto')}>Encender mi proyecto →</button>
        </div>
      </div>
    </section>
  );
}

// ─── ABOUT ──────────────────────────────────────────────────
function About() {
  const ref = useScrollReveal();
  const stat1 = useCounterAnimation(3, '+');
  const stat2 = useCounterAnimation(50, '+');
  const stat3 = useCounterAnimation(100, '%');
  return (
    <section className="about" id="nosotros" ref={ref}>
      <div className="wrap">
        <div className="about__grid">
          <div>
            <h2 className="about__q" data-reveal>
              <span className="about__q-gray">¿Quiénes </span>
              <span className="about__q-orange">somos?</span>
            </h2>
            <div className="about__text" data-reveal>
              <p>Una agencia de Málaga que te dice que no si no encajas. Sin templanza, sin humo, sin posar.</p>
              <p>Si quieres resultados, ven. Si quieres que te digan lo que quieres oír, busca a otro.</p>
            </div>
            <div className="about__stats" data-reveal>
              <div className="about__stat" ref={stat1.ref}>
                <div className="about__stat-num">{stat1.display}</div>
                <div className="about__stat-label">años en el fuego</div>
              </div>
              <div className="about__stat" ref={stat2.ref}>
                <div className="about__stat-num">{stat2.display}</div>
                <div className="about__stat-label">marcas encendidas</div>
              </div>
              <div className="about__stat" ref={stat3.ref}>
                <div className="about__stat-num">{stat3.display}</div>
                <div className="about__stat-label">in-house</div>
              </div>
            </div>
          </div>
          <div className="about__visual" data-reveal>
            <div className="about__logo-glow" />
            <img src={LOGO_ICON} alt="FLAMA icono" className="about__logo-img" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── PRICING ────────────────────────────────────────────────
function Pricing() {
  const ref = useScrollReveal();
  const features1 = ['Web hasta 5 páginas', 'Diseño responsive profesional', 'SEO básico on-page', 'Integración redes sociales', 'Formulario de contacto optimizado', 'Web autogestionable + tutorial', '1 ronda de revisiones'];
  const features2 = ['Auditoría estratégica del negocio', 'Estrategia de conversión personalizada', 'Diseño 100% a medida', 'Desarrollo premium (WordPress / React / Shopify)', 'Automatización de procesos con IA', 'SEO técnico + optimización de velocidad', 'Integraciones con herramientas clave', 'CRM + seguimiento de leads', '2 rondas de revisiones'];
  return (
    <section className="pricing" id="precio" ref={ref}>
      <div className="wrap">
        <div className="section__tag" data-reveal>INVERSIÓN</div>
        <h2 className="section__title" data-reveal>Elige. O no elijas.</h2>
        <p className="section__sub" data-reveal>Dos opciones. Sin letra pequeña.</p>
        <div className="pricing__grid">
          <div className="glass pricing__card" data-reveal style={{ transitionDelay: '0.1s' }}>
            <div className="pricing__name">PACK IGNICIÓN</div>
            <p className="pricing__desc">Para negocios que necesitan una presencia digital profesional, sin complicaciones.</p>
            <div className="pricing__price">
              <span className="pricing__price-from">desde </span>
              <span className="pricing__price-amount">1.200€</span>
            </div>
            <div className="pricing__divider" />
            <ul className="pricing__features">
              {features1.map((f, i) => (
                <li className="pricing__feature" key={i}><Check size={16} /><span>{f}</span></li>
              ))}
            </ul>
            <button className="pricing__btn pricing__btn--outline" onClick={() => smoothScroll('contacto')}>Encender mi web →</button>
          </div>
          <div className="glass pricing__card pricing__card--featured" data-reveal style={{ transitionDelay: '0.2s' }}>
            <div className="pricing__badge">RECOMENDADO</div>
            <div className="pricing__name">PACK LLAMARADA</div>
            <p className="pricing__desc">Para negocios que quieren una presencia digital que genere resultados medibles y crecimiento real.</p>
            <div className="pricing__price">
              <span className="pricing__price-from">desde </span>
              <span className="pricing__price-amount">2.500€</span>
            </div>
            <div className="pricing__divider" />
            <ul className="pricing__features">
              {features2.map((f, i) => (
                <li className="pricing__feature" key={i}><Check size={16} /><span>{f}</span></li>
              ))}
            </ul>
            <button className="pricing__btn pricing__btn--fill" onClick={() => smoothScroll('contacto')}>Quiero resultados que ardan →</button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ────────────────────────────────────────────────────
function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);
  const ref = useScrollReveal();
  const toggle = (i) => setOpenIdx(openIdx === i ? null : i);
  return (
    <section className="faq" id="faq" ref={ref}>
      <div className="wrap">
        <div className="section__tag" data-reveal>FAQ</div>
        <h2 className="section__title" data-reveal>Preguntas frecuentes</h2>
        <div className="faq__list">
          {FAQS.map((faq, i) => (
            <div className="faq__item" key={i} data-reveal style={{ transitionDelay: `${i * 0.08}s` }}>
              <button className="faq__q" onClick={() => toggle(i)}>
                <span>{faq.q}</span>
                <Plus size={18} className={`faq__icon ${openIdx === i ? 'faq__icon--open' : ''}`} />
              </button>
              <div className={`faq__a ${openIdx === i ? 'faq__a--open' : ''}`}>
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FINAL CTA ──────────────────────────────────────────────
function FinalCTA() {
  const ref = useScrollReveal();
  return (
    <section className="final-cta" id="contacto" ref={ref}>
      <h2 className="final-cta__title" data-reveal>¿TIENES HUEVOS?</h2>
      <p className="final-cta__sub" data-reveal>Reunión de 30 min. Sin PowerPoints. Sin bullshit.</p>
      <button className="final-cta__btn" data-reveal>Demuéstralo →</button>
      <div className="final-cta__email" data-reveal>hola@flamastudio.es</div>
    </section>
  );
}

// ─── FOOTER ─────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <img src={LOGO_FULL} alt="FLAMA Studio" className="footer__logo" />
            <p className="footer__tagline">"Si no eres tú, será otro."</p>
            <div className="footer__socials">
              <button className="footer__social" aria-label="Instagram"><Instagram size={16} /></button>
              <button className="footer__social" aria-label="LinkedIn"><Linkedin size={16} /></button>
              <button className="footer__social" aria-label="TikTok"><Flame size={14} /></button>
            </div>
          </div>
          <div>
            <div className="footer__col-title">Navegación</div>
            {['Servicios', 'Proceso', 'Nosotros', 'FAQ', 'Contacto'].map((l) => (
              <button key={l} className="footer__link" onClick={() => smoothScroll(l === 'Servicios' ? 'servicios' : l === 'Proceso' ? 'proceso' : l === 'Nosotros' ? 'nosotros' : l === 'FAQ' ? 'faq' : 'contacto')}>
                {l}
              </button>
            ))}
          </div>
          <div>
            <div className="footer__col-title">Contacto</div>
            <div className="footer__contact">
              <div>hola@flamastudio.es</div>
              <div>+34 XXX XXX XXX</div>
              <div>Málaga, España</div>
            </div>
          </div>
        </div>
        <div className="footer__sep" />
        <div className="footer__bottom">
          <span className="footer__copy">© 2026 FLAMA STUDIO® · Forjado en Málaga 🇪🇸</span>
          <span className="footer__legal">Política de privacidad · Aviso legal</span>
        </div>
        <div className="footer__watermark">
          <img src={LOGO_TEXT} alt="" />
        </div>
      </div>
    </footer>
  );
}

// ─── CODE BACKGROUND ────────────────────────────────────────
const CODE_LINES = [
  'const brand = await flama.ignite(strategy);',
  'if (!results) throw new Error("No excuses");',
  'export async function deploy(site) {',
  '  return await build({ target: "production" });',
  'const roi = revenue / investment * 100;',
  'await db.query(`SELECT * FROM leads WHERE hot`);',
  'function optimize(page) { return page.speed > 90; }',
  'const pixel = new MetaPixel({ id: conversionId });',
  '.hero { display: grid; min-height: 100vh; }',
  'npm run build && vercel --prod',
  'git push origin main --force-with-lease',
  'docker compose up -d --build',
];

function CodeBackground() {
  return (
    <div className="code-bg" aria-hidden="true">
      {CODE_LINES.map((line, i) => (
        <div
          key={i}
          className="code-bg__line"
          style={{
            top: `${8 + (i * 7.5) % 90}%`,
            left: i % 2 === 0 ? '-5%' : undefined,
            right: i % 2 === 1 ? '-5%' : undefined,
            animationDelay: `${i * 1.8}s`,
            animationDuration: `${18 + (i % 4) * 3}s`,
          }}
        >
          {line}
        </div>
      ))}
    </div>
  );
}

// ─── APP ────────────────────────────────────────────────────
export default function App() {
  const heroRef = useScrollReveal();
  return (
    <>
      <Styles />
      <CodeBackground />
      <div ref={heroRef} className="door-section">
        <Navbar />
        <Hero />
      </div>
      <div className="door-next">
        <Marquee text="servicios" />
        <Services />
      </div>
      <Marquee text="proceso" />
      <Scrollytelling />
      <About />
      <Marquee text="proyectos" />
      <Portfolio />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </>
  );
}

// ─── STYLES ─────────────────────────────────────────────────
function Styles() {
  return (
    <style>{`
:root {
  --flama-void:#050505;--flama-black:#0A0A0A;--flama-dark:#111111;--flama-surface:#1A1A1A;--flama-border:#222222;
  --flama-orange:#FF6B35;--flama-orange-hot:#FF8C5A;--flama-orange-dim:#CC5629;
  --flama-ember:rgba(255,107,53,0.08);--flama-glow:rgba(255,107,53,0.15);--flama-fire:rgba(255,107,53,0.25);
  --flama-white:#F0F0F0;--flama-muted:#999999;--flama-dim:#555555;--flama-ghost:#333333;
}
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-font-smoothing:antialiased}
body{background:var(--flama-black);color:var(--flama-white);font-family:'Inter',sans-serif;overflow-x:hidden}
img{display:block;max-width:100%}
button{cursor:pointer;border:none;background:none;color:inherit;font-family:inherit}
.wrap{max-width:1200px;margin:0 auto;padding:0 clamp(20px,5vw,60px)}

/* ─ 70HZ RAW OVERLAY ─ */
body::after{content:'';position:fixed;inset:0;z-index:9998;pointer-events:none;background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,.03) 2px,rgba(0,0,0,.03) 4px);mix-blend-mode:multiply}

/* ─ REVEAL ─ */
[data-reveal]{opacity:0;transform:translateY(30px);filter:blur(6px);transition:opacity .7s cubic-bezier(.4,0,.2,1),transform .7s cubic-bezier(.4,0,.2,1),filter .7s cubic-bezier(.4,0,.2,1)}
[data-reveal].revealed{opacity:1;transform:translateY(0);filter:blur(0)}

/* ─ NAV ─ */
.nav{position:fixed;top:0;left:0;right:0;z-index:100;transition:background .4s cubic-bezier(.4,0,.2,1),border-color .4s,backdrop-filter .4s;border-bottom:1px solid transparent}
.nav--scrolled{background:rgba(5,5,5,0.8);backdrop-filter:blur(24px) saturate(180%);-webkit-backdrop-filter:blur(24px) saturate(180%);border-bottom-color:var(--flama-border)}
.nav__inner{display:flex;align-items:center;justify-content:space-between;max-width:1200px;margin:0 auto;padding:16px clamp(20px,5vw,60px)}
.nav__logo{height:36px;cursor:pointer}
.nav__links{display:flex;gap:32px}
.nav__link{font-family:'Inter',sans-serif;font-weight:400;font-size:.85rem;text-transform:uppercase;letter-spacing:.1em;color:var(--flama-muted);transition:color .3s}
.nav__link:hover{color:var(--flama-white)}
.nav__cta{display:flex;align-items:center;gap:8px;font-family:'Space Mono',monospace;font-weight:700;font-size:.75rem;text-transform:uppercase;background:var(--flama-orange);color:#fff;border-radius:0;padding:10px 24px;transition:background .3s,box-shadow .3s}
.nav__cta:hover{background:var(--flama-orange-hot);box-shadow:0 0 30px var(--flama-glow)}
.nav__hamburger{display:none;color:var(--flama-white)}
@media(max-width:768px){
  .nav__links,.nav__cta:not(.nav__cta--mobile){display:none}
  .nav__hamburger{display:block}
}
.nav__mobile{position:fixed;inset:0;z-index:200}
.nav__mobile-overlay{position:absolute;inset:0;background:rgba(0,0,0,.6)}
.nav__mobile-panel{position:absolute;top:0;right:0;bottom:0;width:min(320px,85vw);background:var(--flama-black);padding:32px;display:flex;flex-direction:column;gap:24px;animation:slideIn .3s ease}
.nav__mobile-logo{height:28px;margin-bottom:16px}
.nav__mobile-link{font-family:'Chivo',sans-serif;font-weight:700;font-size:1.3rem;text-transform:uppercase;color:var(--flama-white);text-align:left;padding:12px 0;border-bottom:1px solid var(--flama-border)}
.nav__cta--mobile{margin-top:auto;width:100%;justify-content:center}
@keyframes slideIn{from{transform:translateX(100%)}to{transform:translateX(0)}}

/* ─ HERO ─ */
.hero{position:relative;min-height:100vh;display:flex;align-items:center;justify-content:center;overflow:hidden;background:var(--flama-void)}
.hero__video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.12;z-index:0}
.hero__gradient{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,transparent 0%,var(--flama-void) 70%);z-index:1}
.hero__columns{position:absolute;inset:0;display:flex;justify-content:center;gap:16px;opacity:.07;z-index:1;pointer-events:none}
.hero__col{display:flex;flex-direction:column;gap:16px;width:200px;animation-timing-function:linear;animation-iteration-count:infinite;will-change:transform}
.hero__col-img{width:100%;border-radius:0;aspect-ratio:3/4;object-fit:cover}
@keyframes scrollUp{from{transform:translateY(0)}to{transform:translateY(-50%)}}
@keyframes scrollDown{from{transform:translateY(-50%)}to{transform:translateY(0)}}
.hero__content{position:relative;z-index:10;text-align:center;padding:0 20px;max-width:800px}
.hero__badge{display:inline-block;font-family:'Space Mono',monospace;font-weight:400;font-size:.7rem;text-transform:uppercase;letter-spacing:.15em;border:1px solid var(--flama-border);border-radius:100px;padding:8px 20px;background:var(--flama-ember);color:var(--flama-muted);margin-bottom:32px}
.hero__headline{font-family:'Chivo',sans-serif;font-weight:900;text-transform:uppercase;font-size:clamp(2.5rem,7vw,6rem);line-height:.95;letter-spacing:-.02em;margin-bottom:24px}
.hero__line{display:block}
.hero__accent{font-family:'Space Mono',monospace;font-weight:400;font-style:italic;color:var(--flama-orange);text-transform:none}
.hero__sub{font-family:'Inter',sans-serif;font-weight:300;color:var(--flama-muted);max-width:550px;margin:0 auto 32px;font-size:clamp(1rem,2vw,1.15rem);line-height:1.6;letter-spacing:.01em}
.hero__buttons{display:flex;gap:16px;justify-content:center;flex-wrap:wrap}
.btn{font-family:'Chivo',sans-serif;font-weight:700;font-size:.85rem;text-transform:uppercase;border-radius:100px;padding:14px 32px;transition:all .3s cubic-bezier(.4,0,.2,1)}
.btn--primary{background:var(--flama-orange);color:#fff}
.btn--primary:hover{background:var(--flama-orange-hot);box-shadow:0 0 40px var(--flama-glow);transform:scale(1.02)}
.btn--outline{background:transparent;border:1px solid var(--flama-muted);color:var(--flama-white)}
.btn--outline:hover{border-color:var(--flama-orange);color:var(--flama-orange)}
.hero__scroll{position:absolute;bottom:40px;left:50%;transform:translateX(-50%);z-index:10;color:var(--flama-dim);animation:bounce 2s ease-in-out infinite}
@keyframes bounce{0%,100%{transform:translateX(-50%) translateY(0)}50%{transform:translateX(-50%) translateY(10px)}}
@media(max-width:768px){.hero__columns{display:none}}

/* ─ MARQUEE ─ */
.marquee{padding:40px 0;overflow:hidden}
.marquee__row{overflow:hidden}
.marquee__track{display:flex;width:fit-content;will-change:transform;transform:translateZ(0)}
.marquee__row--left .marquee__track{animation:marqueeLeft 30s linear infinite}
.marquee__row--right .marquee__track{animation:marqueeRight 35s linear infinite}
.marquee__text{font-family:'Chivo',sans-serif;font-weight:900;text-transform:uppercase;font-size:clamp(3rem,6vw,5rem);color:var(--flama-ghost);white-space:nowrap;padding:0 12px}
.marquee__dot{color:var(--flama-orange);opacity:.3}
@keyframes marqueeLeft{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes marqueeRight{from{transform:translateX(-50%)}to{transform:translateX(0)}}

/* ─ SECTION COMMON ─ */
.section{padding:clamp(60px,10vw,120px) 0}
.section__tag{font-family:'Space Mono',monospace;font-weight:400;font-size:.7rem;text-transform:uppercase;letter-spacing:.2em;color:var(--flama-orange);margin-bottom:12px}
.section__title{font-family:'Chivo',sans-serif;font-weight:800;font-size:clamp(1.8rem,4vw,3rem);letter-spacing:-.02em;line-height:1.1;margin-bottom:12px}
.section__sub{font-family:'Inter',sans-serif;font-weight:300;color:var(--flama-muted);font-size:clamp(1rem,2vw,1.15rem);line-height:1.6;max-width:600px}

/* ─ LIQUID GLASS CARD ─ */
.glass{position:relative;background:linear-gradient(135deg,rgba(255,255,255,.03) 0%,rgba(255,255,255,.01) 100%);backdrop-filter:blur(20px) saturate(150%);-webkit-backdrop-filter:blur(20px) saturate(150%);border:1px solid rgba(255,255,255,.06);border-radius:0;padding:2rem;overflow:hidden;transition:all .4s cubic-bezier(.4,0,.2,1)}
.glass::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent 0%,rgba(255,255,255,.1) 30%,rgba(255,255,255,.15) 50%,rgba(255,255,255,.1) 70%,transparent 100%)}
.glass::after{content:'';position:absolute;top:-50%;left:-50%;width:200%;height:200%;background:radial-gradient(circle at 30% 20%,rgba(255,107,53,.04) 0%,transparent 50%);pointer-events:none;transition:opacity .4s;opacity:0}
.glass:hover{border-color:rgba(255,107,53,.2);box-shadow:0 8px 32px rgba(0,0,0,.3),0 0 60px rgba(255,107,53,.06),inset 0 1px 0 rgba(255,255,255,.05)}
.glass:not(.service-card):hover{transform:translateY(-4px)}
.glass:hover::after{opacity:1}

/* ─ SERVICES TABS ─ */
.svc-tabs{display:flex;gap:0;margin-top:48px;min-height:480px;border:1px solid var(--flama-border);border-radius:0;overflow:hidden;background:linear-gradient(135deg,rgba(255,255,255,.02) 0%,rgba(255,255,255,.005) 100%)}
.svc-tabs__nav{width:280px;flex-shrink:0;border-right:1px solid var(--flama-border);display:flex;flex-direction:column;background:rgba(0,0,0,.2)}
.svc-tabs__tab{display:flex;align-items:center;gap:10px;padding:18px 20px;border:none;background:none;color:var(--flama-dim);font-family:'Inter',sans-serif;font-weight:400;font-size:.85rem;text-align:left;cursor:pointer;transition:all .3s;border-bottom:1px solid rgba(255,255,255,.03);position:relative}
.svc-tabs__tab::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--flama-orange);transform:scaleY(0);transition:transform .3s cubic-bezier(.4,0,.2,1)}
.svc-tabs__tab--active::before{transform:scaleY(1)}
.svc-tabs__tab--active{background:rgba(255,107,53,.05);color:var(--flama-white)}
.svc-tabs__tab:hover{background:rgba(255,255,255,.03);color:var(--flama-white)}
.svc-tabs__tab-num{font-family:'Space Mono',monospace;font-size:.65rem;color:var(--flama-orange);opacity:.4;min-width:20px}
.svc-tabs__tab--active .svc-tabs__tab-num{opacity:1}
.svc-tabs__tab svg:first-of-type{color:var(--flama-orange);flex-shrink:0}
.svc-tabs__tab-name{flex:1}
.svc-tabs__tab-arrow{opacity:0;transform:translateX(-4px);transition:opacity .3s,transform .3s}
.svc-tabs__tab--active .svc-tabs__tab-arrow{opacity:1;transform:translateX(0)}
.svc-tabs__panel{flex:1;padding:32px;animation:panelFadeIn .4s ease;position:relative;overflow-y:auto}
@keyframes panelFadeIn{from{opacity:0;transform:translateX(12px)}to{opacity:1;transform:translateX(0)}}
.svc-tabs__panel-header{display:flex;align-items:center;gap:16px;margin-bottom:20px}
.svc-tabs__panel-icon{width:60px;height:60px;border-radius:0;background:rgba(255,107,53,.1);display:flex;align-items:center;justify-content:center;color:var(--flama-orange);flex-shrink:0}
.svc-tabs__panel-title{font-family:'Chivo',sans-serif;font-weight:800;font-size:1.4rem;text-transform:uppercase;letter-spacing:.02em}
.svc-tabs__panel-tag{font-family:'Inter',sans-serif;font-weight:400;font-size:.85rem;color:var(--flama-muted);margin-top:4px}
.svc-tabs__panel-detail{font-family:'Inter',sans-serif;font-weight:400;font-size:.9rem;color:var(--flama-muted);line-height:1.7;margin-bottom:24px;max-width:560px}
.svc-tabs__panel-cols{display:grid;grid-template-columns:1fr 1fr;gap:32px}
.svc-tabs__panel-section{font-family:'Space Mono',monospace;font-weight:700;font-size:.65rem;text-transform:uppercase;letter-spacing:.2em;color:var(--flama-orange);margin-bottom:12px}
.svc-tabs__panel-list{list-style:none}
.svc-tabs__panel-list li{display:flex;align-items:center;gap:8px;font-family:'Inter',sans-serif;font-weight:400;font-size:.85rem;color:var(--flama-muted);padding:4px 0}
.svc-tabs__panel-list svg{color:var(--flama-orange);flex-shrink:0}
.svc-tabs__panel-tools{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:20px}
.svc-tabs__panel-tool{font-family:'Space Mono',monospace;font-weight:400;font-size:.6rem;text-transform:uppercase;letter-spacing:.1em;padding:5px 12px;border:1px solid var(--flama-border);border-radius:0;color:var(--flama-dim);transition:all .3s}
.svc-tabs__panel-tool:hover{border-color:var(--flama-orange);color:var(--flama-orange)}
.svc-tabs__panel-cta{display:inline-flex;align-items:center;gap:8px;padding:12px 28px;border-radius:100px;background:var(--flama-orange);color:#fff;font-family:'Chivo',sans-serif;font-weight:700;font-size:.8rem;text-transform:uppercase;transition:all .3s;margin-top:8px}
.svc-tabs__panel-cta:hover{background:var(--flama-orange-hot);box-shadow:0 0 40px var(--flama-glow);transform:scale(1.03)}
@media(max-width:900px){
  .svc-tabs{flex-direction:column;min-height:auto}
  .svc-tabs__nav{width:100%;flex-direction:row;overflow-x:auto;border-right:none;border-bottom:1px solid var(--flama-border);-webkit-overflow-scrolling:touch}
  .svc-tabs__tab{white-space:nowrap;padding:14px 16px;border-bottom:none;border-right:1px solid rgba(255,255,255,.03)}
  .svc-tabs__tab::before{left:0;right:0;top:auto;bottom:0;width:auto;height:3px;transform:scaleX(0)}
  .svc-tabs__tab--active::before{transform:scaleX(1)}
  .svc-tabs__tab-name{display:none}
  .svc-tabs__tab-arrow{display:none}
  .svc-tabs__panel-cols{grid-template-columns:1fr}
}

/* ─ PORTFOLIO ─ */
.portfolio{overflow:hidden}
.portfolio__track-wrap{overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;padding:48px 0 24px;scrollbar-width:none}
.portfolio__track-wrap::-webkit-scrollbar{display:none}
.portfolio__track{display:flex;gap:24px;padding:0 clamp(20px,5vw,60px);width:fit-content}
.portfolio__card{position:relative;width:380px;flex-shrink:0;background:linear-gradient(135deg,rgba(255,255,255,.03) 0%,rgba(255,255,255,.01) 100%);border:1px solid rgba(255,255,255,.06);border-radius:0;padding:28px;overflow:hidden;transition:transform .4s cubic-bezier(.4,0,.2,1),border-color .4s,box-shadow .4s;will-change:transform}
.portfolio__card::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.1),transparent)}
.portfolio__card:hover{border-color:rgba(255,107,53,.2);box-shadow:0 8px 40px rgba(0,0,0,.3),0 0 80px rgba(255,107,53,.06)}
.portfolio__card--ai{border-color:rgba(59,130,246,.1)}
.portfolio__card--ai:hover{border-color:rgba(59,130,246,.25);box-shadow:0 8px 40px rgba(0,0,0,.3),0 0 80px rgba(59,130,246,.08)}
.card-glow{position:absolute;inset:0;border-radius:0;pointer-events:none;opacity:0;transition:opacity .4s;z-index:0}
.portfolio__card-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;position:relative;z-index:1}
.portfolio__card-cat{font-family:'Space Mono',monospace;font-weight:700;font-size:.6rem;text-transform:uppercase;letter-spacing:.15em;color:var(--flama-orange);padding:4px 12px;border:1px solid rgba(255,107,53,.2);border-radius:0}
.portfolio__card-cat--ai{color:#3b82f6;border-color:rgba(59,130,246,.2)}
.portfolio__card-link{width:32px;height:32px;border-radius:0;border:1px solid var(--flama-border);display:flex;align-items:center;justify-content:center;color:var(--flama-dim);transition:all .3s}
.portfolio__card-link:hover{border-color:var(--flama-orange);color:var(--flama-orange);transform:scale(1.1)}
.portfolio__card-logo-wrap{height:60px;display:flex;align-items:center;margin-bottom:20px;position:relative;z-index:1}
.portfolio__card-logo{max-height:50px;max-width:200px;object-fit:contain;filter:brightness(0) invert(1);opacity:.9;transition:opacity .3s}
.portfolio__card:hover .portfolio__card-logo{opacity:1}
.portfolio__card-name{font-family:'Chivo',sans-serif;font-weight:800;font-size:1.1rem;text-transform:uppercase;letter-spacing:.02em;margin-bottom:4px;position:relative;z-index:1}
.portfolio__card-tagline{font-family:'Space Mono',monospace;font-weight:400;font-size:.7rem;color:var(--flama-orange);margin-bottom:12px;position:relative;z-index:1}
.portfolio__card--ai .portfolio__card-tagline{color:#3b82f6}
.portfolio__card-desc{font-family:'Inter',sans-serif;font-weight:400;font-size:.8rem;color:var(--flama-muted);line-height:1.6;margin-bottom:16px;position:relative;z-index:1;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
.portfolio__card-results{display:flex;flex-wrap:wrap;gap:6px;position:relative;z-index:1}
.portfolio__card-result{font-family:'Space Mono',monospace;font-weight:700;font-size:.6rem;text-transform:uppercase;letter-spacing:.05em;padding:5px 12px;border-radius:0;background:rgba(255,107,53,.08);color:var(--flama-orange);border:1px solid rgba(255,107,53,.15)}
.portfolio__card--ai .portfolio__card-result{background:rgba(59,130,246,.08);color:#3b82f6;border-color:rgba(59,130,246,.15)}
@media(max-width:768px){.portfolio__card{width:min(340px,85vw)}}

/* ─ SCROLLYTELLING ─ */
.scroll-story{position:relative}
.scroll-story__inner{display:flex;min-height:300vh}
.scroll-story__visual{position:sticky;top:0;width:50%;height:100vh;display:flex;align-items:center;justify-content:center;padding:40px}
.scroll-story__img-wrap{position:relative;width:100%;max-width:500px;aspect-ratio:4/3;border-radius:0;overflow:hidden}
.scroll-story__img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .6s ease;border-radius:0}
.scroll-story__img-overlay{position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,107,53,.1) 0%,transparent 60%);border-radius:0;pointer-events:none}
.scroll-story__steps{width:50%;padding:50vh 0 20vh;padding-left:clamp(24px,4vw,60px)}
.scroll-story__step{min-height:80vh;display:flex;flex-direction:column;justify-content:center;opacity:.2;transform:translateY(20px);transition:opacity .5s,transform .5s}
.scroll-story__step.active{opacity:1;transform:translateY(0)}
.scroll-story__step-badge{display:inline-block;font-family:'Space Mono',monospace;font-weight:400;font-size:.7rem;text-transform:uppercase;letter-spacing:.15em;border:1px solid var(--flama-orange);border-radius:0;padding:6px 16px;color:var(--flama-orange);margin-bottom:16px;width:fit-content}
.scroll-story__step-num{font-family:'Space Mono',monospace;font-weight:700;font-size:4rem;color:var(--flama-orange);opacity:.15;line-height:1;margin-bottom:8px}
.scroll-story__step-title{font-family:'Chivo',sans-serif;font-weight:900;font-size:2rem;text-transform:uppercase;margin-bottom:16px}
.scroll-story__step-desc{font-family:'Inter',sans-serif;font-weight:400;color:var(--flama-muted);line-height:1.7;max-width:450px}
.scroll-story__line{position:absolute;left:0;top:20%;bottom:20%;width:2px;background:linear-gradient(to bottom,transparent,var(--flama-orange),transparent)}
.scroll-story__cta{text-align:center;padding:80px 0}
@media(max-width:768px){
  .scroll-story__inner{flex-direction:column}
  .scroll-story__visual{display:none}
  .scroll-story__steps{width:100%;padding:40px clamp(20px,5vw,40px)}
  .scroll-story__step{min-height:auto;padding-bottom:40px}
  .scroll-story__step-mobile-img{width:100%;border-radius:0;margin-bottom:24px;aspect-ratio:16/9;object-fit:cover}
}

/* ─ ABOUT ─ */
.about{padding:clamp(60px,10vw,120px) 0}
.about__grid{display:grid;grid-template-columns:55% 45%;gap:60px;align-items:center}
.about__q{font-size:clamp(1.8rem,4vw,2.5rem);margin-bottom:24px;line-height:1.2}
.about__q-gray{font-family:'Inter',sans-serif;font-weight:300;color:var(--flama-dim)}
.about__q-orange{font-family:'Chivo',sans-serif;font-weight:900;color:var(--flama-orange)}
.about__text{font-family:'Inter',sans-serif;font-weight:400;color:var(--flama-muted);line-height:1.8;margin-bottom:40px}
.about__text p+p{margin-top:16px}
.about__stats{display:flex;gap:0}
.about__stat{flex:1;text-align:center;position:relative}
.about__stat+.about__stat::before{content:'';position:absolute;left:0;top:10%;bottom:10%;width:1px;background:var(--flama-border)}
.about__stat-num{font-family:'Space Mono',monospace;font-weight:700;font-size:2rem;color:var(--flama-orange)}
.about__stat-label{font-family:'Inter',sans-serif;font-weight:400;font-size:.75rem;color:var(--flama-dim);margin-top:4px}
.about__visual{display:flex;align-items:center;justify-content:center;position:relative}
.about__logo-glow{position:absolute;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,rgba(255,107,53,.2) 0%,transparent 70%);animation:pulseGlow 3s ease-in-out infinite alternate}
.about__logo-img{position:relative;width:250px;filter:drop-shadow(0 0 30px rgba(255,107,53,.3))}
@keyframes pulseGlow{from{transform:scale(.9);opacity:.5}to{transform:scale(1.1);opacity:.8}}
@media(max-width:768px){.about__grid{grid-template-columns:1fr;text-align:center}.about__stats{justify-content:center}}

/* ─ PRICING ─ */
.pricing{padding:clamp(60px,10vw,120px) 0}
.pricing__grid{display:grid;grid-template-columns:repeat(2,1fr);gap:24px;margin-top:48px}
.pricing__card{padding:2.5rem;border-radius:0;position:relative}
.pricing__card--featured{border-color:rgba(255,107,53,.3);box-shadow:0 0 80px rgba(255,107,53,.05)}
.pricing__badge{position:absolute;top:-12px;right:24px;font-family:'Space Mono',monospace;font-weight:700;font-size:.65rem;text-transform:uppercase;background:var(--flama-orange);color:#fff;border-radius:0;padding:4px 14px}
.pricing__name{font-family:'Chivo',sans-serif;font-weight:800;font-size:1.2rem;text-transform:uppercase;letter-spacing:.05em;margin-bottom:8px}
.pricing__desc{font-family:'Inter',sans-serif;font-weight:400;font-size:.9rem;color:var(--flama-muted);margin-bottom:24px;line-height:1.5}
.pricing__price{margin-bottom:24px}
.pricing__price-from{font-family:'Space Mono',monospace;font-weight:400;font-size:.75rem;color:var(--flama-dim)}
.pricing__price-amount{font-family:'Space Mono',monospace;font-weight:700;font-size:2.5rem;color:var(--flama-white)}
.pricing__card--featured .pricing__price-amount{color:var(--flama-orange)}
.pricing__divider{height:1px;background:var(--flama-border);margin:0 0 24px}
.pricing__features{list-style:none;margin-bottom:32px}
.pricing__feature{display:flex;align-items:flex-start;gap:10px;font-family:'Inter',sans-serif;font-weight:400;font-size:.9rem;color:var(--flama-muted);padding:6px 0}
.pricing__feature svg{color:var(--flama-orange);flex-shrink:0;margin-top:2px}
.pricing__btn{width:100%;text-align:center;padding:14px;border-radius:100px;font-family:'Chivo',sans-serif;font-weight:700;font-size:.85rem;text-transform:uppercase;transition:all .3s}
.pricing__btn--outline{border:1px solid var(--flama-muted);color:var(--flama-white)}
.pricing__btn--outline:hover{border-color:var(--flama-orange);color:var(--flama-orange)}
.pricing__btn--fill{background:var(--flama-orange);color:#fff}
.pricing__btn--fill:hover{background:var(--flama-orange-hot);box-shadow:0 0 40px var(--flama-glow)}
@media(max-width:768px){.pricing__grid{grid-template-columns:1fr}}

/* ─ FAQ ─ */
.faq{padding:clamp(60px,10vw,120px) 0}
.faq__list{margin-top:48px;max-width:800px}
.faq__item{border-bottom:1px solid var(--flama-border)}
.faq__q{display:flex;justify-content:space-between;align-items:center;width:100%;padding:24px 0;font-family:'Chivo',sans-serif;font-weight:600;font-size:1.05rem;color:var(--flama-white);text-align:left}
.faq__icon{color:var(--flama-orange);transition:transform .3s;flex-shrink:0;margin-left:16px}
.faq__icon--open{transform:rotate(45deg)}
.faq__a{max-height:0;opacity:0;overflow:hidden;transition:max-height .4s cubic-bezier(.4,0,.2,1),opacity .4s,padding .4s}
.faq__a--open{max-height:300px;opacity:1;padding-bottom:24px}
.faq__a p{font-family:'Inter',sans-serif;font-weight:400;font-size:.95rem;color:var(--flama-muted);line-height:1.7;padding-top:4px}

/* ─ FINAL CTA ─ */
.final-cta{min-height:80vh;display:flex;align-items:center;justify-content:center;flex-direction:column;text-align:center;padding:60px 20px;background:radial-gradient(ellipse at 50% 60%,rgba(255,107,53,.08) 0%,var(--flama-void) 60%)}
.final-cta__title{font-family:'Chivo',sans-serif;font-weight:900;font-size:clamp(2rem,5vw,4rem);text-transform:uppercase;margin-bottom:20px}
.final-cta__sub{font-family:'Inter',sans-serif;font-weight:300;color:var(--flama-muted);max-width:500px;margin-bottom:40px;line-height:1.6;font-size:clamp(1rem,2vw,1.15rem)}
.final-cta__btn{font-family:'Chivo',sans-serif;font-weight:700;text-transform:uppercase;background:var(--flama-orange);color:#fff;border-radius:100px;padding:18px 48px;font-size:1rem;transition:all .3s}
.final-cta__btn:hover{transform:scale(1.03);box-shadow:0 0 60px var(--flama-glow);background:var(--flama-orange-hot)}
.final-cta__email{font-family:'Space Mono',monospace;font-weight:400;font-size:.8rem;color:var(--flama-dim);margin-top:32px}

/* ─ FOOTER ─ */
.footer{background:var(--flama-void);border-top:1px solid var(--flama-border);padding:60px 0 30px}
.footer__grid{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:40px}
.footer__logo{height:30px;margin-bottom:16px}
.footer__tagline{font-family:'Inter',sans-serif;font-weight:400;font-size:.85rem;color:var(--flama-dim);font-style:italic;margin-bottom:20px}
.footer__socials{display:flex;gap:12px}
.footer__social{width:36px;height:36px;border-radius:0;border:1px solid var(--flama-border);display:flex;align-items:center;justify-content:center;color:var(--flama-dim);transition:border-color .3s,color .3s}
.footer__social:hover{border-color:var(--flama-orange);color:var(--flama-orange)}
.footer__col-title{font-family:'Space Mono',monospace;font-weight:700;font-size:.7rem;text-transform:uppercase;letter-spacing:.15em;color:var(--flama-muted);margin-bottom:16px}
.footer__link{display:block;font-family:'Inter',sans-serif;font-weight:400;font-size:.9rem;color:var(--flama-dim);line-height:2.2;transition:color .3s;background:none;border:none;cursor:pointer;padding:0;text-align:left}
.footer__link:hover{color:var(--flama-white)}
.footer__contact{font-family:'Inter',sans-serif;font-weight:400;font-size:.9rem;color:var(--flama-dim);line-height:2.2}
.footer__sep{height:1px;background:var(--flama-border);margin:40px 0 20px}
.footer__bottom{display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px}
.footer__copy,.footer__legal{font-family:'Inter',sans-serif;font-weight:400;font-size:.75rem;color:var(--flama-dim)}
.footer__watermark{text-align:center;margin-top:40px}
.footer__watermark img{margin:0 auto;width:300px;opacity:.03}
@media(max-width:768px){.footer__grid{grid-template-columns:1fr}.footer__bottom{flex-direction:column;align-items:center;text-align:center}}

/* ─ MARCHING ANTS (Photoshop selection border) ─ */
@keyframes marchingAnts{from{background-position:0 0,100% 0,0 100%,0 0}to{background-position:200px 0,calc(100% + 200px) 0,0 calc(100% + 200px),0 200px}}
.btn--primary,.btn--outline,.nav__cta,.final-cta__btn,.pricing__btn,.svc-tabs__panel-cta{position:relative}
.btn--primary::after,.btn--outline::after,.nav__cta::after,.final-cta__btn::after,.pricing__btn::after,.svc-tabs__panel-cta::after{content:'';position:absolute;inset:-3px;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .4s;background-image:linear-gradient(90deg,var(--flama-orange) 50%,transparent 50%),linear-gradient(90deg,var(--flama-orange) 50%,transparent 50%),linear-gradient(0deg,var(--flama-orange) 50%,transparent 50%),linear-gradient(0deg,var(--flama-orange) 50%,transparent 50%);background-size:12px 2px,12px 2px,2px 12px,2px 12px;background-position:0 0,0 100%,0 0,100% 0;background-repeat:repeat-x,repeat-x,repeat-y,repeat-y;animation:marchingAnts 1.2s linear infinite}
.btn--primary:hover::after,.btn--outline:hover::after,.nav__cta:hover::after,.final-cta__btn:hover::after,.pricing__btn:hover::after,.svc-tabs__panel-cta:hover::after{opacity:1}

/* ─ CODE BACKGROUND ─ */
.code-bg{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden}
.code-bg__line{position:absolute;font-family:'Space Mono',monospace;font-size:clamp(.55rem,1vw,.75rem);color:rgba(255,107,53,.04);white-space:nowrap;animation:codeDrift linear infinite;will-change:transform}
@keyframes codeDrift{0%{transform:translateX(0) translateY(0);opacity:0}10%{opacity:1}90%{opacity:1}100%{transform:translateX(60px) translateY(-30px);opacity:0}}

/* ─ DOOR TRANSITION (hero -> services) ─ */
.door-section{position:relative;z-index:2}
.door-section::before{content:'';position:absolute;bottom:0;left:0;right:0;height:200px;background:linear-gradient(to bottom,transparent 0%,var(--flama-void) 100%);z-index:3;pointer-events:none}
.door-section::after{content:'';position:absolute;bottom:-1px;left:50%;transform:translateX(-50%);width:60px;height:4px;background:var(--flama-orange);border-radius:2px;z-index:4;opacity:.6;box-shadow:0 0 20px var(--flama-glow)}
.door-next{position:relative;z-index:1;clip-path:inset(0);overflow:hidden}
.door-next::before{content:'';position:absolute;top:0;left:0;right:0;height:160px;background:linear-gradient(to bottom,var(--flama-void) 0%,transparent 100%);z-index:2;pointer-events:none}

/* ─ A11Y ─ */
@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.01ms !important;animation-iteration-count:1 !important;transition-duration:.01ms !important}
  .hero__columns,.marquee__track{animation:none !important}
  body::after{display:none}
  .code-bg{display:none}
  .btn--primary::after,.btn--outline::after,.nav__cta::after,.final-cta__btn::after,.pricing__btn::after,.svc-tabs__panel-cta::after{animation:none !important;display:none}
}
`}</style>
  );
}
