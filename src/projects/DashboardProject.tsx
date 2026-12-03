import { useMemo, useState } from "react";
import { ProjectShell } from "./ProjectShell";
import { useI18n } from "../i18n";

type Sale = {
  id: number;
  productKey: string;
  client: string;
  amount: number;
  status: "done" | "progress" | "cancel";
  date: string;
};

const sales: Sale[] = [
  { id: 1, productKey: "store.p1", client: "شركة البيان", amount: 1990, status: "done", date: "2026/03/12" },
  { id: 2, productKey: "store.p2", client: "متجر روافد", amount: 3490, status: "done", date: "2026/03/15" },
  { id: 3, productKey: "store.p4", client: "أحمد محمد", amount: 899, status: "progress", date: "2026/03/18" },
  { id: 4, productKey: "store.p6", client: "مكتب التقنية", amount: 777, status: "done", date: "2026/03/20" },
  { id: 5, productKey: "store.p7", client: "سارة علي", amount: 316, status: "cancel", date: "2026/03/22" },
  { id: 6, productKey: "store.p8", client: "فيصل خالد", amount: 447, status: "progress", date: "2026/03/25" },
  { id: 7, productKey: "store.p5", client: "نورة إبراهيم", amount: 356, status: "done", date: "2026/03/28" },
  { id: 8, productKey: "store.p3", client: "خالد العتيبي", amount: 516, status: "done", date: "2026/04/01" },
];

const statusFilters = ["all", "done", "progress", "cancel"] as const;

export function DashboardProject() {
  const { tr, lang } = useI18n();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<(typeof statusFilters)[number]>("all");

  const statusLabel = (s: Sale["status"]) =>
    s === "done" ? tr("dash.stDone") : s === "progress" ? tr("dash.stProgress") : tr("dash.stCancel");

  const filtered = useMemo(
    () =>
      sales.filter((s) => {
        const product = tr(s.productKey);
        const q = search.trim().toLowerCase();
        return (
          (status === "all" || s.status === status) &&
          (product.toLowerCase().includes(q) || s.client.includes(search.trim()))
        );
      }),
    [search, status, lang]
  );

  const totalRevenue = sales.filter((s) => s.status === "done").reduce((s, i) => s + i.amount, 0);
  const completed = sales.filter((s) => s.status === "done").length;
  const pending = sales.filter((s) => s.status === "progress").length;
  const cancelled = sales.filter((s) => s.status === "cancel").length;
  const maxAmount = Math.max(...sales.map((s) => s.amount));

  const kpis = [
    { label: tr("dash.kpi1"), value: `${totalRevenue.toLocaleString()}`, pct: 100 },
    { label: tr("dash.kpi2"), value: `${completed}`, pct: Math.round((completed / sales.length) * 100) },
    { label: tr("dash.kpi3"), value: `${pending}`, pct: Math.round((pending / sales.length) * 100) },
    { label: tr("dash.kpi4"), value: `${cancelled}`, pct: Math.round((cancelled / sales.length) * 100) },
  ];

  const cur = lang === "ar" ? "ر.س" : "SAR";

  return (
    <ProjectShell title={tr("dash.title")} subtitle={tr("dash.sub")}>
      <div className="container">
        <div className="dash-kpis">
          {kpis.map((k) => (
            <div className="dash-kpi" key={k.label}>
              <span className="dash-kpi-label">{k.label}</span>
              <span className="dash-kpi-value">
                {k.value} {k.label === tr("dash.kpi1") ? cur : ""}
              </span>
              <div className="dash-kpi-bar">
                <div className="dash-kpi-fill" style={{ width: `${k.pct}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="dash-chart">
          <h3 className="dash-chart-title">{tr("dash.chartTitle")}</h3>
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
            <span><i className="legend-dot st-done" /> {tr("dash.stDone")}</span>
            <span><i className="legend-dot st-progress" /> {tr("dash.stProgress")}</span>
            <span><i className="legend-dot st-cancel" /> {tr("dash.stCancel")}</span>
          </div>
        </div>

        <div className="dash-table-wrap">
          <div className="dash-table-controls">
            <input
              className="pp-input"
              placeholder={tr("dash.search")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className="pp-chips">
              {statusFilters.map((st) => (
                <button
                  key={st}
                  className={`pp-chip ${status === st ? "active" : ""}`}
                  onClick={() => setStatus(st)}
                >
                  {st === "all" ? tr("dash.all") : statusLabel(st)}
                </button>
              ))}
            </div>
          </div>
          <table className="dash-table">
            <thead>
              <tr>
                <th>{tr("dash.colId")}</th>
                <th>{tr("dash.colProduct")}</th>
                <th>{tr("dash.colClient")}</th>
                <th>{tr("dash.colAmount")}</th>
                <th>{tr("dash.colStatus")}</th>
                <th>{tr("dash.colDate")}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td>{tr(s.productKey)}</td>
                  <td>{s.client}</td>
                  <td dir="ltr">{s.amount.toLocaleString()} {cur}</td>
                  <td>
                    <span className={`dash-status st-${s.status}`}>{statusLabel(s.status)}</span>
                  </td>
                  <td dir="ltr">{s.date}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="pp-empty">{tr("dash.noResults")}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </ProjectShell>
  );
}
