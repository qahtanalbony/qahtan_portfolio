import { useState, type FormEvent } from "react";
import { ProjectShell } from "./ProjectShell";

const services = [
  { name: "استشارة عامة", desc: "فحص شامل وتشخيص أولي للحالة.", emoji: "🩺" },
  { name: "طب الأسنان", desc: "تنظيف وحشو وتقويم الأسنان.", emoji: "🦷" },
  { name: "تحاليل مخبرية", desc: "تحاليل دم وبول شاملة.", emoji: "🔬" },
  { name: "الأشعة", desc: "أشعة سينية ورنين مغناطيسي.", emoji: "📸" },
];

const departments = ["الاستشاريون", "الأطفال", "النساء والولادة", "الطوارئ"];

const doctors = [
  { name: "د. أحمد الزهراني", spec: "استشاري باطنة", emoji: "👨‍⚕️" },
  { name: "د. سارة القحطاني", spec: "أخصائية أسنان", emoji: "👩‍⚕️" },
  { name: "د. خالد المطيري", spec: "استشاري أطفال", emoji: "👨‍⚕️" },
  { name: "د. نورة العتيبي", spec: "استشارية نساء", emoji: "👩‍⚕️" },
];

const timeSlots = ["٩:٠٠ ص", "١٠:٠٠ ص", "١١:٠٠ ص", "١٢:٠٠ ظ", "٤:٠٠ م", "٥:٠٠ م", "٦:٠٠ م", "٧:٠٠ م"];

export function ClinicProject() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: services[0].name,
    doctor: doctors[0].name,
    date: "",
    time: "",
  });
  const [confirmed, setConfirmed] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.date || !form.time) return;
    setConfirmed(true);
  };

  const reset = () => {
    setConfirmed(false);
    setForm({
      name: "",
      phone: "",
      service: services[0].name,
      doctor: doctors[0].name,
      date: "",
      time: "",
    });
  };

  return (
    <ProjectShell
      title="مركز الشفاء الطبي"
      subtitle="عرض الخدمات والأقسام والفريق الطبي مع حجز موعد فوري"
    >
      <div className="container">
        <section className="lp-section">
          <div className="section-head">
            <span className="eyebrow">خدماتنا</span>
            <h2 className="section-title">أقسام المركز</h2>
          </div>
          <div className="clinic-services">
            {services.map((s) => (
              <div className="clinic-service" key={s.name}>
                <span className="clinic-service-emoji">{s.emoji}</span>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="lp-section">
          <div className="section-head">
            <span className="eyebrow">الأقسام</span>
            <h2 className="section-title">تخصصاتنا</h2>
          </div>
          <div className="pp-chips pp-chips-center">
            {departments.map((d) => (
              <span className="pp-chip" key={d}>{d}</span>
            ))}
          </div>
        </section>

        <section className="lp-section">
          <div className="section-head">
            <span className="eyebrow">الفريق</span>
            <h2 className="section-title">الفريق الطبي</h2>
          </div>
          <div className="clinic-doctors">
            {doctors.map((d) => (
              <div className="clinic-doctor" key={d.name}>
                <span className="clinic-doctor-emoji">{d.emoji}</span>
                <h3>{d.name}</h3>
                <p>{d.spec}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="lp-section" id="clinic-book">
          <div className="section-head">
            <span className="eyebrow">حجز موعد</span>
            <h2 className="section-title">احجز موعدك الآن</h2>
          </div>

          {confirmed ? (
            <div className="clinic-confirm">
              <div className="clinic-confirm-icon">✓</div>
              <h3>تم تأكيد حجز موعدك!</h3>
              <div className="clinic-confirm-details">
                <div className="clinic-confirm-row"><span>الاسم:</span> {form.name}</div>
                <div className="clinic-confirm-row"><span>الخدمة:</span> {form.service}</div>
                <div className="clinic-confirm-row"><span>الطبيب:</span> {form.doctor}</div>
                <div className="clinic-confirm-row"><span>التاريخ:</span> {form.date}</div>
                <div className="clinic-confirm-row"><span>الوقت:</span> {form.time}</div>
              </div>
              <button className="pp-btn" onClick={reset}>حجز موعد آخر</button>
            </div>
          ) : (
            <form className="clinic-form" onSubmit={submit}>
              <div className="field-row">
                <div className="field">
                  <label>الاسم الكامل</label>
                  <input
                    className="pp-input"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="أدخل اسمك"
                    required
                  />
                </div>
                <div className="field">
                  <label>رقم الجوال</label>
                  <input
                    className="pp-input"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="05xxxxxxxx"
                    required
                  />
                </div>
              </div>
              <div className="field-row">
                <div className="field">
                  <label>الخدمة</label>
                  <select
                    className="pp-select"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                  >
                    {services.map((s) => (
                      <option key={s.name}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>الطبيب</label>
                  <select
                    className="pp-select"
                    value={form.doctor}
                    onChange={(e) => setForm({ ...form, doctor: e.target.value })}
                  >
                    {doctors.map((d) => (
                      <option key={d.name}>{d.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="field">
                <label>التاريخ</label>
                <input
                  className="pp-input"
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  required
                />
              </div>
              <div className="field">
                <label>الوقت المتاح</label>
                <div className="clinic-slots">
                  {timeSlots.map((t) => (
                    <button
                      type="button"
                      key={t}
                      className={`pp-chip ${form.time === t ? "active" : ""}`}
                      onClick={() => setForm({ ...form, time: t })}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <button type="submit" className="pp-btn">تأكيد الحجز</button>
            </form>
          )}
        </section>
      </div>
    </ProjectShell>
  );
}
