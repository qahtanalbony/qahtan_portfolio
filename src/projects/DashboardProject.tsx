import { useMemo, useState } from "react";
import { ProjectShell } from "./ProjectShell";

type Sale = {
  id: number;
  product: string;
  client: string;
  amount: number;
  status: "مكتمل" | "قيد التنفيذ" | "ملغي";
  date: string;
};

const sales: Sale[] = [
  { id: 1, product: "سماعات لاسلكية", client: "شركة البيان", amount: 1990, status: "مكتمل", date: "٢٠٢٦/٠٣/١٢" },
  { id: 2, product: "ساعة ذكية", client: "متجر روافد", amount: 3490, status: "مكتمل", date: "٢٠٢٦/٠٣/١٥" },
  { id: 3, product: "كاميرا رقمية", client: "أحمد محمد", amount: 899, status: "قيد التنفيذ", date: "٢٠٢٦/٠٣/١٨" },
  { id: 4, product: "لوحة مفاتيح", client: "مكتب التقنية", amount: 777, status: "مكتمل", date: "٢٠٢٦/٠٣/٢٠" },
  { id: 5, product: "محفظة جلدية", client: "سارة علي", amount: 316, status: "ملغي", date: "٢٠٢٦/٠٣/٢٢" },
  { id: 6, product: "مكبر صوت", client: "فيصل خالد", amount: 447, status: "قيد التنفيذ", date: "٢٠٢٦/٠٣/٢٥" },
  { id: 7, product: "نظارة شمسية", client: "نورة إبراهيم", amount: 356, status: "مكتمل", date: "٢٠٢٦/٠٣/٢٨" },
  { id: 8, product: "حقيبة ظهر", client: "خالد العتيبي", amount: 516, status: "مكتمل", date: "٢٠٢٦/٠٤/٠١" },
];

const statuses = ["الكل", "مكتمل", "قيد التنفيذ", "ملغي"];

export function DashboardProject() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("الكل");

  const filtered = useMemo(
    () =>
      sales.filter(
        (s) =>
          (status === "الكل" || s.status === status) &&
          (s.product.includes(search.trim()) ||
            s.client.includes(search.trim()))
      ),
    [search, status]
  );

  const totalRevenue = sales
    .filter((s) => s.status === "مكتمل")
    .reduce((s, i) => s + i.amount, 0);
  const completed = sales.filter((s) => s.status === "مكتمل").length;
  const pending = sales.filter((s) => s.status === "قيد التنفيذ").length;
  const cancelled = sales.filter((s) => s.status === "ملغي").length;
  const maxAmount = Math.max(...sales.map((s) => s.amount));

  const kpis = [
    { label: "إجمالي المبيعات", value: `${totalRevenue.toLocaleString()} ر.س`, pct: 100 },
    { label: "طلبات مكتملة", value: `${completed}`, pct: Math.round((completed / sales.length) * 100) },
    { label: "قيد التنفيذ", value: `${pending}`, pct: Math.round((pending / sales.length) * 100) },
    { label: "ملغي", value: `${cancelled}`, pct: Math.round((cancelled / sales.length) * 100) },
  ];

  return (
    <ProjectShell
      title="لوحة تحكم مبيعات ومهام"
      subtitle="مؤشرات أداء، مخطط تقدم، وجدول بيانات قابل للبحث والتصفية"
    >
      <div className="container">
        <div className="dash-kpis">
          {kpis.map((k) => (
            <div className="dash-kpi" key={k.label}>
              <span className="dash-kpi-label">{k.label}</span>
              <span className="dash-kpi-value">{k.value}</span>
              <div className="dash-kpi-bar">
                <div className="dash-kpi-fill" style={{ width: `${k.pct}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="dash-chart">
          <h3 className="dash-chart-title">المبيعات حسب الطلب</h3>
          <div className="dash-chart-bars">
            {sales.map((s) => (
              <div className="dash-chart-item" key={s.id}>
                <div className="dash-chart-bar-wrap">
                  <div
                    className={`dash-chart-bar st-${s.status}`}
                    style={{ height: `${(s.amount / maxAmount) * 100}%` }}
                  >
                    <span className="dash-chart-val">{s.amount}</span>
                  </div>
                </div>
                <span className="dash-chart-lbl">#{s.id}</span>
              </div>
            ))}
          </div>
          <div className="dash-chart-legend">
            <span><i className="legend-dot st-مكتمل" /> مكتمل</span>
            <span><i className="legend-dot st-قيد التنفيذ" /> قيد التنفيذ</span>
            <span><i className="legend-dot st-ملغي" /> ملغي</span>
          </div>
        </div>

        <div className="dash-table-wrap">
          <div className="dash-table-controls">
            <input
              className="pp-input"
              placeholder="ابحث بالمنتج أو العميل..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className="pp-chips">
              {statuses.map((st) => (
                <button
                  key={st}
                  className={`pp-chip ${status === st ? "active" : ""}`}
                  onClick={() => setStatus(st)}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
          <table className="dash-table">
            <thead>
              <tr>
                <th>#</th>
                <th>المنتج</th>
                <th>العميل</th>
                <th>المبلغ</th>
                <th>الحالة</th>
                <th>التاريخ</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td>{s.product}</td>
                  <td>{s.client}</td>
                  <td>{s.amount.toLocaleString()} ر.س</td>
                  <td>
                    <span className={`dash-status st-${s.status}`}>{s.status}</span>
                  </td>
                  <td>{s.date}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="pp-empty">لا توجد نتائج.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </ProjectShell>
  );
}
