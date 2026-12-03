import { useEffect, useRef, useState, type FormEvent } from "react";
import { supabase } from "./lib/supabase";
import { I18nProvider, LangToggle, useI18n } from "./i18n";
import { StoreProject } from "./projects/StoreProject";
import { DashboardProject } from "./projects/DashboardProject";
import { LandingProject } from "./projects/LandingProject";
import { TasksProject } from "./projects/TasksProject";
import { ClinicProject } from "./projects/ClinicProject";
import { CalculatorProject } from "./projects/CalculatorProject";

/* ---------------- Icons (inline SVG) ---------------- */
const Icon = {
  Menu: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  ),
  ArrowLeft: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  ),
  Mail: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  ),
  Phone: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  ),
  Pin: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  Code: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
    </svg>
  ),
  Palette: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
      <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
      <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.555C21.965 6.012 17.461 2 12 2Z" />
    </svg>
  ),
  Server: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="8" rx="2" />
      <rect x="2" y="13" width="20" height="8" rx="2" />
      <path d="M6 7h.01M6 17h.01" />
    </svg>
  ),
  Wrench: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a4 4 0 0 0-5.6 5.6L3 18l3 3 6.1-6.1a4 4 0 0 0 5.6-5.6l-2.2 2.2-2.4-2.4 2.2-2.2Z" />
    </svg>
  ),
  Send: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m22 2-7 20-4-9-9-4 20-7Z" />
    </svg>
  ),
};

/* ---------------- Data ---------------- */
const skills = [
  { icon: Icon.Code, name: "HTML", key: "skills.html", pct: 95 },
  { icon: Icon.Palette, name: "CSS", key: "skills.css", pct: 92 },
  { icon: Icon.Server, name: "JavaScript", key: "skills.js", pct: 88 },
  { icon: Icon.Wrench, name: "الدعم الفني", key: "skills.support", pct: 90 },
];

const WHATSAPP_NUMBER = "966548712782";
const EMAIL = "qahtanalbony1@gmail.com";

const projectSlugs = ["store", "dashboard", "landing", "tasks", "clinic", "calculator"];

/* ---------------- Reveal-on-scroll hook ---------------- */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/* ---------------- Simple hash router ---------------- */
function useHashRoute() {
  const [route, setRoute] = useState(window.location.hash);
  useEffect(() => {
    const onChange = () => {
      setRoute(window.location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

function renderProject(slug: string) {
  switch (slug) {
    case "store":
      return <StoreProject />;
    case "dashboard":
      return <DashboardProject />;
    case "landing":
      return <LandingProject />;
    case "tasks":
      return <TasksProject />;
    case "clinic":
      return <ClinicProject />;
    case "calculator":
      return <CalculatorProject />;
    default:
      return null;
  }
}

/* ---------------- Components ---------------- */
function Navbar() {
  const { tr } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#home", key: "nav.home" },
    { href: "#skills", key: "nav.skills" },
    { href: "#projects", key: "nav.projects" },
    { href: "#contact", key: "nav.contact" },
  ];

  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <span className="logo">ق</span>
          <span>قحطان البني</span>
        </a>
        <div className={`nav-links ${open ? "open" : ""}`}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {tr(l.key)}
            </a>
          ))}
          <div className="lang-toggle-wrap-mobile">
            <LangToggle />
          </div>
        </div>
        <a href="#contact" className="nav-cta" onClick={() => setOpen(false)}>
          {tr("nav.cta")}
        </a>
        <div className="nav-end">
          <div className="lang-toggle-wrap">
            <LangToggle />
          </div>
          <button
            className="nav-toggle"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon.Menu />
          </button>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  const { tr } = useI18n();
  return (
    <header className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-text">
          <span className="hero-tag">
            <span className="dot" />
            {tr("hero.tag")}
          </span>
          <h1>
            {tr("hero.title1")}
            <br />
            <span className="grad">{tr("hero.title2")}</span>
          </h1>
          <p className="hero-desc">{tr("hero.desc")}</p>
          <div className="hero-actions">
            <a href="#contact" className="btn-primary">
              {tr("hero.cta")}
              <Icon.ArrowLeft />
            </a>
            <a href="#projects" className="btn-ghost">
              {tr("hero.works")}
            </a>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="num">{tr("hero.stat1v")}</div>
              <div className="lbl">{tr("hero.stat1")}</div>
            </div>
            <div className="hero-stat">
              <div className="num">{tr("hero.stat2v")}</div>
              <div className="lbl">{tr("hero.stat2")}</div>
            </div>
            <div className="hero-stat">
              <div className="num">{tr("hero.stat3v")}</div>
              <div className="lbl">{tr("hero.stat3")}</div>
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="ring r1" />
          <div className="ring r2" />
          <div className="ring r3" />
          <div className="core">
            <span>&lt;/&gt;</span>
          </div>
          <div className="chip c1">React</div>
          <div className="chip c2">TypeScript</div>
          <div className="chip c3">UI / UX</div>
        </div>
      </div>
    </header>
  );
}

function SkillCard({
  icon: SkillIcon,
  name,
  descKey,
  pct,
}: {
  icon: () => JSX.Element;
  name: string;
  descKey: string;
  pct: number;
}) {
  const { tr } = useI18n();
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      className="skill-card"
      ref={ref}
      style={{ ["--w" as string]: `${pct / 100}` }}
    >
      <div className="skill-icon">
        <SkillIcon />
      </div>
      <h3 className="skill-name">{name}</h3>
      <p className="skill-desc">{tr(descKey)}</p>
      <div className="skill-bar">
        <div className="fill" />
      </div>
      <div className="skill-pct">{pct}٪</div>
    </div>
  );
}

function Skills() {
  const { tr } = useI18n();
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-head reveal in-view">
          <span className="eyebrow">{tr("skills.eyebrow")}</span>
          <h2 className="section-title">{tr("skills.title")}</h2>
          <p className="section-sub">{tr("skills.sub")}</p>
        </div>
        <div className="skills-grid">
          {skills.map((s) => (
            <SkillCard key={s.name} icon={s.icon} name={s.name} descKey={s.key} pct={s.pct} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ slug }: { slug: string }) {
  const { tr } = useI18n();
  const ref = useReveal<HTMLDivElement>();
  return (
    <article className="project-card" ref={ref}>
      <div className="project-cover">
        <span className="project-cover-num">
          0{projectSlugs.indexOf(slug) + 1}
        </span>
      </div>
      <div className="project-body">
        <span className="project-tag">{tr(`p.${slug}.tag`)}</span>
        <h3 className="project-title">{tr(`p.${slug}.title`)}</h3>
        <p className="project-desc">{tr(`p.${slug}.desc`)}</p>
        <a href={`#project/${slug}`} className="project-link">
          {tr("projects.view")}
          <Icon.ArrowLeft />
        </a>
      </div>
    </article>
  );
}

function Projects() {
  const { tr } = useI18n();
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-head reveal in-view">
          <span className="eyebrow">{tr("projects.eyebrow")}</span>
          <h2 className="section-title">{tr("projects.title")}</h2>
          <p className="section-sub">{tr("projects.sub")}</p>
        </div>
        <div className="projects-grid">
          {projectSlugs.map((slug) => (
            <ProjectCard key={slug} slug={slug} />
          ))}
        </div>
      </div>
    </section>
  );
}

type Status = { type: "ok" | "err"; msg: string } | null;

function Contact() {
  const { tr } = useI18n();
  const [status, setStatus] = useState<Status>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !subject || !message) {
      setStatus({ type: "err", msg: tr("contact.errFill") });
      return;
    }

    setLoading(true);
    setStatus(null);
    try {
      const { error } = await supabase
        .from("contact_messages")
        .insert({ name, email, subject, message });
      if (error) throw error;
      setStatus({ type: "ok", msg: tr("contact.ok") });
      form.reset();
    } catch {
      setStatus({ type: "err", msg: tr("contact.err") });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-head reveal in-view">
          <span className="eyebrow">{tr("contact.eyebrow")}</span>
          <h2 className="section-title">{tr("contact.title")}</h2>
          <p className="section-sub">{tr("contact.sub")}</p>
        </div>
        <div className="contact-grid">
          <div className="contact-info">
            <h3>{tr("contact.infoTitle")}</h3>
            <p>{tr("contact.infoDesc")}</p>
            <div className="contact-list">
              <a className="contact-item" href={`mailto:${EMAIL}`}>
                <span className="ic">
                  <Icon.Mail />
                </span>
                <div className="meta">
                  <div className="t">{tr("contact.email")}</div>
                  <div className="v" dir="ltr">qahtanalbony1@gmail.com</div>
                </div>
              </a>
              <a
                className="contact-item"
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="ic">
                  <Icon.Phone />
                </span>
                <div className="meta">
                  <div className="t">{tr("contact.phone")}</div>
                  <div className="v" dir="ltr">+966548712782</div>
                </div>
              </a>
              <div className="contact-item">
                <span className="ic">
                  <Icon.Pin />
                </span>
                <div className="meta">
                  <div className="t">{tr("contact.location")}</div>
                  <div className="v">{tr("contact.locationVal")}</div>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="field-row">
              <div className="field">
                <label htmlFor="name">{tr("contact.name")}</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder={tr("contact.namePh")}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="email">{tr("contact.email")}</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="subject">{tr("contact.subject")}</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder={tr("contact.subjectPh")}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="message">{tr("contact.message")}</label>
              <textarea
                id="message"
                name="message"
                placeholder={tr("contact.messagePh")}
                required
              />
            </div>
            {status && (
              <div className={`form-status ${status.type}`}>{status.msg}</div>
            )}
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? tr("contact.sending") : tr("contact.send")}
              {!loading && <Icon.Send />}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const { tr } = useI18n();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>{tr("footer.rights")}</span>
        <span>
          {tr("footer.made")} <a href="#home">React</a>
        </span>
      </div>
    </footer>
  );
}

function Main() {
  const route = useHashRoute();
  const projectSlug = route.startsWith("#project/")
    ? route.replace("#project/", "")
    : null;

  return (
    <>
      <div className="bg-fx" aria-hidden="true">
        <div className="grid" />
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="blob b3" />
      </div>
      <Navbar />
      <main>
        {projectSlug ? (
          renderProject(projectSlug)
        ) : (
          <>
            <Hero />
            <Skills />
            <Projects />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <Main />
    </I18nProvider>
  );
}
