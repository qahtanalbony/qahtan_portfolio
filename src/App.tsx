import { useEffect, useState } from "react";

/* ---------------- Data ---------------- */
const WHATSAPP_NUMBER = "966548712782";
const EMAIL = "qahtanalbony1@gmail.com";
const TELEGRAM_URL = "https://t.me/qah_n";

/* ---------------- Icons (inline SVG) ---------------- */
const Icon = {
  Mail: () => (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  ),
  WhatsApp: () => (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.1 3.2 5.1 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2-1.42.25-.7.25-1.3.18-1.42-.07-.13-.27-.2-.57-.35ZM12.04 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.85 9.85 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.83 9.83 0 0 1 7 2.9 9.83 9.83 0 0 1 2.9 7c0 5.45-4.45 9.87-9.91 9.87Zm8.42-18.29A11.82 11.82 0 0 0 12.04 0C5.46 0 .11 5.34.1 11.92a11.86 11.86 0 0 0 1.59 5.96L0 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.58 0 11.93-5.35 11.94-11.93a11.86 11.86 0 0 0-3.47-8.36Z" />
    </svg>
  ),
  Telegram: () => (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.91 3.79 20.3 20.84c-.25 1.21-.98 1.5-1.97.94l-5.5-4.07-2.66 2.57c-.3.3-.55.56-1.1.56l.4-5.6 10.16-9.18c.44-.4-.1-.62-.68-.22L6.32 13.21.9 11.53c-1.18-.37-1.2-1.18.25-1.75L21.4 2.28c1-.37 1.86.22 1.51 1.51Z" />
    </svg>
  ),
};

/* ---------------- Luffy Jolly Roger ---------------- */
const LuffyFlag = () => (
  <svg
    width="88"
    height="88"
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
  >
    {/* crossbones */}
    <g stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round">
      <path d="M10 52 L54 12" />
      <path d="M10 12 L54 52" />
    </g>
    <g fill="#ffffff">
      <circle cx="10" cy="52" r="4" />
      <circle cx="54" cy="12" r="4" />
      <circle cx="10" cy="12" r="4" />
      <circle cx="54" cy="52" r="4" />
    </g>
    {/* skull */}
    <circle cx="32" cy="33" r="15" fill="#ffffff" />
    <path d="M25 44 h14 v4 a3 3 0 0 1-3 3 h-8 a3 3 0 0 1-3-3 Z" fill="#ffffff" />
    {/* eyes + nose */}
    <circle cx="26.5" cy="32" r="3.2" fill="#000000" />
    <circle cx="37.5" cy="32" r="3.2" fill="#000000" />
    <path d="M32 36.5 l2 3.5 h-4 Z" fill="#000000" />
    {/* teeth lines */}
    <path d="M29 47 v4 M32 47 v4 M35 47 v4" stroke="#000000" strokeWidth="1" />
    {/* straw hat */}
    <ellipse cx="32" cy="22" rx="17" ry="4" fill="#e8c547" />
    <path d="M22 21 a10 8 0 0 1 20 0 Z" fill="#f2d06b" />
    <rect x="22" y="17.5" width="20" height="3.4" rx="1.6" fill="#c0392b" />
  </svg>
);

/* ---------------- Contact methods ---------------- */
const contactMethods = [
  {
    name: "WhatsApp",
    desc: "محادثة فورية على واتساب",
    descEn: "Instant chat on WhatsApp",
    value: "+966548712782",
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    external: true,
    icon: Icon.WhatsApp,
  },
  {
    name: "Telegram",
    desc: "محادثة فورية على تيليجرام",
    descEn: "Instant chat on Telegram",
    value: "@qah_n",
    href: TELEGRAM_URL,
    external: true,
    icon: Icon.Telegram,
  },
  {
    name: "Email",
    desc: "راسلني عبر البريد الإلكتروني",
    descEn: "Reach me via email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    external: false,
    icon: Icon.Mail,
  },
];

/* ---------------- App ---------------- */
export default function App() {
  const [greeting, setGreeting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setGreeting(true), 80);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="bg-fx" aria-hidden="true">
        <div className="blob b1" />
        <div className="blob b2" />
      </div>

      <main className="contact-page">
        <div className="container">
          <section className={`welcome ${greeting ? "show" : ""}`}>
            <span className="welcome-wave">
              <LuffyFlag />
            </span>
            <h1 className="welcome-name">Qahtan Al-Bony</h1>
            <h2 className="welcome-title">
              أهلاً وسهلاً بكم في صفحتي الشخصية
            </h2>
            <p className="welcome-msg">
              يسعدني وجودكم هنا! هذه الصفحة هي جسر التواصل بيني وبينكم —
              اختر طريقة التواصل الأنسب لك أدناه وسأرد عليك في أسرع وقت.
              شكراً لزيارتكم.
            </p>
          </section>

          <section className={`contact-methods ${greeting ? "show" : ""}`}>
            {contactMethods.map((m, i) => (
              <a
                key={m.name}
                className="contact-card"
                href={m.href}
                target={m.external ? "_blank" : undefined}
                rel={m.external ? "noopener noreferrer" : undefined}
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <span className="contact-card-icon">
                  <m.icon />
                </span>
                <span className="contact-card-name">{m.name}</span>
                <span className="contact-card-desc">{m.desc}</span>
                <span className="contact-card-value" dir="ltr">{m.value}</span>
              </a>
            ))}
          </section>

          <footer className="contact-footer">
            <span>© ٢٠٢٦ Qahtan Al-Bony</span>
          </footer>
        </div>
      </main>
    </>
  );
}
