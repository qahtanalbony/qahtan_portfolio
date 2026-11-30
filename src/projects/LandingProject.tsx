import { useState, type FormEvent } from "react";
import { ProjectShell } from "./ProjectShell";

const features = [
  { title: "تصميم احترافي", desc: "واجهات عصرية تعكس هوية علامتك التجارية بوضوح." },
  { title: "سرعة فائقة", desc: "تحسين كامل لأوقات التحميل وتجربة مستخدم سلسة." },
  { title: "دعم متواصل", desc: "فريق دعم متاح للإجابة على استفساراتك في أي وقت." },
  { title: "أمان وموثوقية", desc: "حماية بياناتك بأحدث معايير الأمان والخصوصية." },
];

const plans = [
  { name: "الباقة الأساسية", price: "٩٩٩", features: ["موقع تعريفي", "٥ صفحات", "نموذج تواصل", "دعم ٣ أشهر"] },
  { name: "الباقة الاحترافية", price: "١٩٩٩", features: ["متجر إلكتروني", "صفحات غير محدودة", "بوابة دفع", "دعم ٦ أشهر"], popular: true },
  { name: "الباقة المخصصة", price: "حسب الطلب", features: ["حلول مخصصة", "تكامل مع أنظمة", "لوحة تحكم", "دعم سنوي"] },
];

export function LandingProject() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <ProjectShell
      title="صفحة هبوط لخدمة تجارية"
      subtitle="أقسام تعريفية، مزايا، باقات، ونموذج تواصل تفاعلي"
    >
      <div className="lp-hero">
        <div className="container">
          <span className="eyebrow">خدمة تطوير الويب</span>
          <h1 className="lp-hero-title">
            نبني حضورك الرقمي <br />
            <span className="grad">باحترافية تامة</span>
          </h1>
          <p className="lp-hero-desc">
            نساعدك على إطلاق موقعك أو متجرك الإلكتروني بأحدث التقنيات وأرقى
            التصاميم، مع دعم فني متواصل لضمان نجاح مشروعك.
          </p>
          <div className="lp-hero-actions">
            <a href="#lp-plans" className="pp-btn">استعرض الباقات</a>
            <a href="#lp-contact" className="pp-btn-ghost">تواصل معنا</a>
          </div>
        </div>
      </div>

      <section className="container lp-section">
        <div className="section-head">
          <span className="eyebrow">لماذا نحن</span>
          <h2 className="section-title">مزايانا</h2>
        </div>
        <div className="lp-features">
          {features.map((f) => (
            <div className="lp-feature" key={f.title}>
              <div className="lp-feature-icon" />
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container lp-section" id="lp-plans">
        <div className="section-head">
          <span className="eyebrow">الأسعار</span>
          <h2 className="section-title">اختر باقتك</h2>
        </div>
        <div className="lp-plans">
          {plans.map((p) => (
            <div className={`lp-plan ${p.popular ? "popular" : ""}`} key={p.name}>
              {p.popular && <span className="lp-plan-badge">الأكثر طلباً</span>}
              <h3 className="lp-plan-name">{p.name}</h3>
              <div className="lp-plan-price">
                <span className="lp-plan-amount">{p.price}</span>
                {p.price !== "حسب الطلب" && <span className="lp-plan-currency">ر.س</span>}
              </div>
              <ul className="lp-plan-features">
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a href="#lp-contact" className={`pp-btn ${p.popular ? "" : "pp-btn-ghost"}`}>
                ابدأ الآن
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="container lp-section" id="lp-contact">
        <div className="section-head">
          <span className="eyebrow">تواصل</span>
          <h2 className="section-title">أرسل لنا رسالة</h2>
        </div>
        {sent && <div className="pp-alert ok">تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.</div>}
        <form className="lp-form" onSubmit={submit}>
          <div className="field-row">
            <div className="field">
              <label>الاسم</label>
              <input
                className="pp-input"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="أدخل اسمك"
                required
              />
            </div>
            <div className="field">
              <label>البريد الإلكتروني</label>
              <input
                className="pp-input"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                required
              />
            </div>
          </div>
          <div className="field">
            <label>الرسالة</label>
            <textarea
              className="pp-input"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="اكتب رسالتك..."
              required
            />
          </div>
          <button type="submit" className="pp-btn">إرسال</button>
        </form>
      </section>
    </ProjectShell>
  );
}
