import { useMemo, useState } from "react";
import { ProjectShell } from "./ProjectShell";

const serviceOptions = [
  { id: "website", name: "موقع تعريفي", base: 1500 },
  { id: "store", name: "متجر إلكتروني", base: 3000 },
  { id: "dashboard", name: "لوحة تحكم", base: 2500 },
  { id: "landing", name: "صفحة هبوط", base: 800 },
];

const featureOptions = [
  { id: "responsive", name: "تصميم متجاوب", price: 300 },
  { id: "seo", name: "تحسين محركات البحث", price: 500 },
  { id: "multiLang", name: "متعدد اللغات", price: 700 },
  { id: "analytics", name: "لوحة تحليلات", price: 600 },
  { id: "chat", name: "محادثة مباشرة", price: 400 },
  { id: "payments", name: "بوابة دفع", price: 900 },
];

export function CalculatorProject() {
  const [service, setService] = useState(serviceOptions[0].id);
  const [features, setFeatures] = useState<string[]>(["responsive"]);
  const [pages, setPages] = useState(5);
  const [months, setMonths] = useState(3);

  const toggleFeature = (id: string) =>
    setFeatures((fs) =>
      fs.includes(id) ? fs.filter((f) => f !== id) : [...fs, id]
    );

  const calc = useMemo(() => {
    const svc = serviceOptions.find((s) => s.id === service)!;
    const featuresCost = features.reduce(
      (sum, id) => sum + (featureOptions.find((f) => f.id === id)?.price || 0),
      0
    );
    const pagesCost = pages * 150;
    const maintenance = months * 250;
    const subtotal = svc.base + featuresCost + pagesCost + maintenance;
    const vat = Math.round(subtotal * 0.15);
    const total = subtotal + vat;
    return {
      svc,
      featuresCost,
      pagesCost,
      maintenance,
      subtotal,
      vat,
      total,
    };
  }, [service, features, pages, months]);

  return (
    <ProjectShell
      title="حاسبة تكاليف وعروض أسعار"
      subtitle="اختر الخدمة والمزايا وعدد الصفحات ومدة الصيانة لتحصل على تقدير فوري"
    >
      <div className="container">
        <div className="calc-layout">
          <div className="calc-options">
            <div className="calc-section">
              <h3 className="calc-section-title">نوع الخدمة</h3>
              <div className="calc-services">
                {serviceOptions.map((s) => (
                  <button
                    key={s.id}
                    className={`calc-service ${service === s.id ? "active" : ""}`}
                    onClick={() => setService(s.id)}
                  >
                    <span className="calc-service-name">{s.name}</span>
                    <span className="calc-service-base">من {s.base} ر.س</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="calc-section">
              <h3 className="calc-section-title">المزايا الإضافية</h3>
              <div className="calc-features">
                {featureOptions.map((f) => (
                  <button
                    key={f.id}
                    className={`calc-feature ${features.includes(f.id) ? "active" : ""}`}
                    onClick={() => toggleFeature(f.id)}
                  >
                    <span className="calc-feature-check">
                      {features.includes(f.id) ? "✓" : ""}
                    </span>
                    <span className="calc-feature-name">{f.name}</span>
                    <span className="calc-feature-price">+{f.price} ر.س</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="calc-section">
              <h3 className="calc-section-title">عدد الصفحات</h3>
              <div className="calc-slider-row">
                <input
                  type="range"
                  min="1"
                  max="30"
                  value={pages}
                  onChange={(e) => setPages(+e.target.value)}
                  className="calc-slider"
                />
                <span className="calc-slider-val">{pages} صفحة</span>
              </div>
              <span className="calc-slider-hint">١٥٠ ر.س لكل صفحة</span>
            </div>

            <div className="calc-section">
              <h3 className="calc-section-title">مدة الصيانة والدعم</h3>
              <div className="calc-slider-row">
                <input
                  type="range"
                  min="0"
                  max="12"
                  value={months}
                  onChange={(e) => setMonths(+e.target.value)}
                  className="calc-slider"
                />
                <span className="calc-slider-val">{months} شهر</span>
              </div>
              <span className="calc-slider-hint">٢٥٠ ر.س شهرياً</span>
            </div>
          </div>

          <aside className="calc-summary">
            <h3 className="calc-summary-title">ملخص التكلفة</h3>
            <div className="calc-summary-rows">
              <div className="calc-summary-row">
                <span>{calc.svc.name}</span>
                <span>{calc.svc.base} ر.س</span>
              </div>
              <div className="calc-summary-row">
                <span>المزايا الإضافية</span>
                <span>{calc.featuresCost} ر.س</span>
              </div>
              <div className="calc-summary-row">
                <span>الصفحات ({pages})</span>
                <span>{calc.pagesCost} ر.س</span>
              </div>
              <div className="calc-summary-row">
                <span>الصيانة ({months} شهر)</span>
                <span>{calc.maintenance} ر.س</span>
              </div>
              <div className="calc-summary-row sub">
                <span>المجموع قبل الضريبة</span>
                <span>{calc.subtotal} ر.س</span>
              </div>
              <div className="calc-summary-row">
                <span>ضريبة القيمة المضافة (١٥٪)</span>
                <span>{calc.vat} ر.س</span>
              </div>
            </div>
            <div className="calc-total">
              <span>الإجمالي</span>
              <span>{calc.total.toLocaleString()} ر.س</span>
            </div>
            <button className="pp-btn calc-send">إرسال عرض السعر</button>
          </aside>
        </div>
      </div>
    </ProjectShell>
  );
}
