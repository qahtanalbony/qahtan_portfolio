import { useEffect, useRef, useState, type FormEvent } from "react";
import { supabase } from "./lib/supabase";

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
  {
    icon: Icon.Code,
    name: "HTML",
    desc: "هيكلة صفحات الويب بدلالات واضحة وتوافق مع معايير الوصول.",
    pct: 95,
  },
  {
    icon: Icon.Palette,
    name: "CSS",
    desc: "تصميم واجهات متجاوبة وحديثة مع الحركات والانتقالات السلسة.",
    pct: 92,
  },
  {
    icon: Icon.Server,
    name: "JavaScript",
    desc: "إضافة التفاعلية والمنطق البرمجي وبناء تطبيقات ويب ديناميكية.",
    pct: 88,
  },
  {
    icon: Icon.Wrench,
    name: "الدعم الفني",
    desc: "تشخيص الأعطال وحل المشكلات التقنية ومرافقة المستخدمين.",
    pct: 90,
  },
];

const WHATSAPP_NUMBER = "966548712782";
const EMAIL = "qahtanalbony1@gmail.com";

type Project = {
  tag: string;
  title: string;
  desc: string;
  full: string;
  tech: string[];
  client: string;
  year: string;
};

const projects: Project[] = [
  {
    tag: "واجهات أمامية",
    title: "لوحة تحكم تحليلية",
    desc: "لوحة تحكم تفاعلية لعرض البيانات والمؤشرات الحيّة مع رسوم بيانية لحظية وتصميم متجاوب بالكامل.",
    full: "لوحة تحكم متكاملة طوّرتها لشركة تقنية في الرياض، تعرض المؤشرات الحيّة للمبيعات والمستخدمين عبر رسوم بيانية لحظية. تتضمن تصفية متقدمة، تصدير تقارير بصيغة PDF، ونظام تنبيهات فوري عند تجاوز عتبات معيّنة. صُممت لتعمل بسلاسة على الجوال والكمبيوتر.",
    tech: ["React", "TypeScript", "Chart.js", "Tailwind"],
    client: "شركة البيان التقنية",
    year: "٢٠٢٦",
  },
  {
    tag: "تطبيق ويب",
    title: "متجر إلكتروني",
    desc: "منصة تجارة إلكترونية متكاملة مع سلة شراء وبوابة دفع آمنة وإدارة مخزون وسهل الاستخدام.",
    full: "متجر إلكتروني متكامل لعلامة تجارية محلية، يضم كتالوج منتجات ديناميكي، سلة شراء ذكية، بوابة دفع آمنة عبر مدورا، ولوحة تحكم لإدارة المخزون والطلبات. تم تحسين سرعة التحميل بنسبة ٦٠٪ وتجربة شراء سلسة من البداية حتى إتمام الطلب.",
    tech: ["React", "Supabase", "Stripe", "Vite"],
    client: "متجر روافد",
    year: "٢٠٢٦",
  },
  {
    tag: "هوية رقمية",
    title: "موقع شركة ناشئة",
    desc: "موقع تعريفي عصري لشركة ناشئة مع صفحة هبوط جذابة وحركات تفاعلية ونموذج تواصل مباشر.",
    full: "موقع تعريفي أنيق لشركة ناشئة في مجال الخدمات الاستشارية، يتضمن صفحة هبوط بحركات تفاعلية سلسة، قسم خدمات، آراء عملاء، ونموذج تواصل متصل بقاعدة بيانات. صُمم بهوية بصرية واضحة وخطوط عربية عصرية.",
    tech: ["React", "CSS3", "Supabase", "Framer Motion"],
    client: "مكمدون للاستشارات",
    year: "٢٠٢٦",
  },
  {
    tag: "تطبيق ويب",
    title: "منصة حجوزات مواعيد",
    desc: "نظام حجوزات إلكتروني لإدارة المواعيد مع تقويم تفاعلي وتنبيهات تلقائية للعملاء.",
    full: "منصة حجوزات طوّرتها لعيادة طبية، تتيح للمرضى حجز مواعيدهم إلكترونياً عبر تقويم تفاعلي، مع تنبيهات تلقائية عبر الرسائل النصية والبريد الإلكتروني. تتضمن لوحة تحكم للطاقم الطبي لإدارة المواعيد وسجل المرضى.",
    tech: ["React", "TypeScript", "Supabase", "FullCalendar"],
    client: "عيادة الشفاء",
    year: "٢٠٢٦",
  },
  {
    tag: "واجهات أمامية",
    title: "صفحة هبوط لمنتج تقني",
    desc: "صفحة هبوط احترافية لإطلاق منتج تقني مع حركات تمرير وتصميم محول عالي التأثير.",
    full: "صفحة هبوط عالية التأثير لإطلاق تطبيق ذكي، صُممت بأسلوب تسويقي يجمع بين الحركات التفاعلية والتصميم الأنيق. تتضمن قسم مزايا، مقارنة الباقات، أسئلة شائعة، ودعوة قوية للتسجيل. حققت معدل تحويل ٢٢٪ بعد الإطلاق.",
    tech: ["React", "CSS3", "Vite", "AOS"],
    client: "تطبيق يسر",
    year: "٢٠٢٦",
  },
  {
    tag: "هوية رقمية",
    title: "موقع مدونة تقنية",
    desc: "مدونة تقنية بنظام إدارة محتوى مبسّط وتصنيفات ذكية وتجربة قراءة مريحة.",
    full: "مدونة تقنية أنيقة بنظام إدارة محتوى مبسّط يتيح نشر المقالات بسهولة، مع تصنيفات ذكية، بحث متقدم، وتجربة قراءة مريحة على جميع الأجهزة. تشمل وضعاً داكناً للقراءة الليلية ومشاركة على وسائل التواصل.",
    tech: ["React", "Supabase", "CSS3", "TypeScript"],
    client: "مدونة رمز",
    year: "٢٠٢٦",
  },
];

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

/* ---------------- Components ---------------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#home", label: "الرئيسية" },
    { href: "#skills", label: "المهارات" },
    { href: "#projects", label: "المشاريع" },
    { href: "#contact", label: "تواصل" },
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
              {l.label}
            </a>
          ))}
        </div>
        <a href="#contact" className="nav-cta" onClick={() => setOpen(false)}>
          تواصل معي
        </a>
        <button
          className="nav-toggle"
          aria-label="القائمة"
          onClick={() => setOpen((v) => !v)}
        >
          <Icon.Menu />
        </button>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <header className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-text">
          <span className="hero-tag">
            <span className="dot" />
            متاح لمشاريع جديدة
          </span>
          <h1>
            مطوّر واجهات ويب
            <br />
            <span className="grad">أصنع تجارب رقمية سلسة</span>
          </h1>
          <p className="hero-desc">
            مرحباً، أنا قحطان — مطوّر واجهات أمامية متخصص في بناء مواقع وتطبيقات
            ويب سريعة وأنيقة وسهلة الاستخدام، مع اهتمام بالتفاصيل وتجربة المستخدم.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn-primary">
              تواصل معي
              <Icon.ArrowLeft />
            </a>
            <a href="#projects" className="btn-ghost">
              استعرض أعمالي
            </a>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="num">٢</div>
              <div className="lbl">سنوات خبرة</div>
            </div>
            <div className="hero-stat">
              <div className="num">+٤٠</div>
              <div className="lbl">مشروع منجز</div>
            </div>
            <div className="hero-stat">
              <div className="num">١٠٠٪</div>
              <div className="lbl">رضا العملاء</div>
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
  desc,
  pct,
}: {
  icon: () => JSX.Element;
  name: string;
  desc: string;
  pct: number;
}) {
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
      <p className="skill-desc">{desc}</p>
      <div className="skill-bar">
        <div className="fill" />
      </div>
      <div className="skill-pct">{pct}٪</div>
    </div>
  );
}

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-head reveal in-view">
          <span className="eyebrow">مهاراتي</span>
          <h2 className="section-title">ما الذي أتقنه</h2>
          <p className="section-sub">
            مجموعة من المهارات التقنية التي أمتلكها لتقديم حلول ويب متكاملة
            وعصرية.
          </p>
        </div>
        <div className="skills-grid">
          {skills.map((s) => (
            <SkillCard key={s.name} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (p: Project) => void;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <article className="project-card" ref={ref}>
      <div className="project-cover">
        <span className="project-cover-num">0{projects.indexOf(project) + 1}</span>
      </div>
      <div className="project-body">
        <span className="project-tag">{project.tag}</span>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.desc}</p>
        <button className="project-link" onClick={() => onOpen(project)}>
          عرض التفاصيل
          <Icon.ArrowLeft />
        </button>
      </div>
    </article>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="إغلاق">
          ×
        </button>
        <div className="modal-cover">
          <span className="modal-cover-num">
            0{projects.indexOf(project) + 1}
          </span>
        </div>
        <div className="modal-body">
          <span className="project-tag">{project.tag}</span>
          <h3 className="modal-title">{project.title}</h3>
          <p className="modal-full">{project.full}</p>
          <div className="modal-meta">
            <div className="modal-meta-item">
              <span className="modal-meta-label">العميل</span>
              <span className="modal-meta-value">{project.client}</span>
            </div>
            <div className="modal-meta-item">
              <span className="modal-meta-label">السنة</span>
              <span className="modal-meta-value">{project.year}</span>
            </div>
          </div>
          <div className="modal-tech">
            {project.tech.map((t) => (
              <span key={t} className="modal-tech-chip">{t}</span>
            ))}
          </div>
          <a href="#contact" className="btn-primary modal-cta" onClick={onClose}>
            تواصل معي حول هذا المشروع
            <Icon.ArrowLeft />
          </a>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-head reveal in-view">
          <span className="eyebrow">أعمالي</span>
          <h2 className="section-title">معرض الأعمال</h2>
          <p className="section-sub">
            مجموعة من المشاريع الوهمية التي صممتها لتعكس أسلوبي في التصميم والتطوير.
            انقر على أي مشروع لاستعراض تفاصيله.
          </p>
        </div>
        <div className="projects-grid">
          {projects.map((p) => (
            <ProjectCard key={p.title} project={p} onOpen={setSelected} />
          ))}
        </div>
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

type Status = { type: "ok" | "err"; msg: string } | null;

function Contact() {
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
      setStatus({ type: "err", msg: "يرجى تعبئة جميع الحقول." });
      return;
    }

    setLoading(true);
    setStatus(null);
    try {
      const { error } = await supabase
        .from("contact_messages")
        .insert({ name, email, subject, message });
      if (error) throw error;
      setStatus({
        type: "ok",
        msg: "تم إرسال رسالتك بنجاح! سأعود إليك في أقرب وقت.",
      });
      form.reset();
    } catch {
      setStatus({
        type: "err",
        msg: "حدث خطأ أثناء الإرسال. حاول مرة أخرى لاحقاً.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-head reveal in-view">
          <span className="eyebrow">تواصل</span>
          <h2 className="section-title">لنبدأ العمل معاً</h2>
          <p className="section-sub">
            لديك فكرة أو مشروع؟ أرسل لي رسالة وسأرد عليك في أسرع وقت.
          </p>
        </div>
        <div className="contact-grid">
          <div className="contact-info">
            <h3>معلومات التواصل</h3>
            <p>
              يسعدني التواصل معك لمناقشة مشروعك أو الإجابة عن أي استفسار تقني.
              اختر الطريقة الأنسب لك.
            </p>
            <div className="contact-list">
              <a className="contact-item" href={`mailto:${EMAIL}`}>
                <span className="ic">
                  <Icon.Mail />
                </span>
                <div className="meta">
                  <div className="t">البريد الإلكتروني</div>
                  <div className="v">qahtanalbony1@gmail.com</div>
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
                  <div className="t">الهاتف</div>
                  <div className="v">‎+966548712782</div>
                </div>
              </a>
              <div className="contact-item">
                <span className="ic">
                  <Icon.Pin />
                </span>
                <div className="meta">
                  <div className="t">الموقع</div>
                  <div className="v">الرياض، المملكة العربية السعودية</div>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="field-row">
              <div className="field">
                <label htmlFor="name">الاسم الكامل</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="أدخل اسمك"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="email">البريد الإلكتروني</label>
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
              <label htmlFor="subject">الموضوع</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="موضوع الرسالة"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="message">الرسالة</label>
              <textarea
                id="message"
                name="message"
                placeholder="اكتب رسالتك هنا..."
                required
              />
            </div>
            {status && (
              <div className={`form-status ${status.type}`}>{status.msg}</div>
            )}
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "جارٍ الإرسال..." : "إرسال الرسالة"}
              {!loading && <Icon.Send />}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© ٢٠٢٦ قحطان البني — جميع الحقوق محفوظة</span>
        <span>
          صُمم بكل حب باستخدام <a href="#home">React</a>
        </span>
      </div>
    </footer>
  );
}

export default function App() {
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
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
