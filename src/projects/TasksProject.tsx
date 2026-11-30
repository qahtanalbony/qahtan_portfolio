import { useMemo, useState } from "react";
import { ProjectShell } from "./ProjectShell";

type Priority = "عالية" | "متوسطة" | "منخفضة";
type Status = "قيد التنفيذ" | "مكتمل";

type Task = {
  id: number;
  title: string;
  priority: Priority;
  status: Status;
};

let nextId = 100;

const initialTasks: Task[] = [
  { id: 1, title: "تصميم صفحة الهبوط", priority: "عالية", status: "مكتمل" },
  { id: 2, title: "ربط نموذج التواصل", priority: "متوسطة", status: "قيد التنفيذ" },
  { id: 3, title: "تحسين سرعة التحميل", priority: "عالية", status: "قيد التنفيذ" },
  { id: 4, title: "كتابة محتوى الباقات", priority: "منخفضة", status: "مكتمل" },
  { id: 5, title: "مراجعة التجاوب مع الجوال", priority: "متوسطة", status: "قيد التنفيذ" },
];

const priorities: ("الكل" | Priority)[] = ["الكل", "عالية", "متوسطة", "منخفضة"];

export function TasksProject() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("متوسطة");
  const [filter, setFilter] = useState<"الكل" | Priority>("الكل");
  const [search, setSearch] = useState("");

  const add = () => {
    const t = title.trim();
    if (!t) return;
    setTasks((ts) => [
      { id: nextId++, title: t, priority, status: "قيد التنفيذ" },
      ...ts,
    ]);
    setTitle("");
  };

  const toggle = (id: number) =>
    setTasks((ts) =>
      ts.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "مكتمل" ? "قيد التنفيذ" : "مكتمل" }
          : t
      )
    );

  const remove = (id: number) =>
    setTasks((ts) => ts.filter((t) => t.id !== id));

  const filtered = useMemo(
    () =>
      tasks.filter(
        (t) =>
          (filter === "الكل" || t.priority === filter) &&
          t.title.includes(search.trim())
      ),
    [tasks, filter, search]
  );

  const active = filtered.filter((t) => t.status === "قيد التنفيذ");
  const done = filtered.filter((t) => t.status === "مكتمل");

  const renderCard = (t: Task) => (
    <div className={`kanban-card pri-${t.priority} ${t.status === "مكتمل" ? "done" : ""}`} key={t.id}>
      <div className="kanban-card-top">
        <span className={`kanban-pri pri-${t.priority}`}>{t.priority}</span>
        <button className="kanban-del" onClick={() => remove(t.id)} aria-label="حذف">×</button>
      </div>
      <p className="kanban-card-title">{t.title}</p>
      <button className="kanban-toggle" onClick={() => toggle(t.id)}>
        {t.status === "مكتمل" ? "إعادة فتح" : "إكمال"}
      </button>
    </div>
  );

  return (
    <ProjectShell
      title="تطبيق إدارة مهام ومواعيد"
      subtitle="أضف مهاماً، حدد الأولوية والحالة، صفّي واحذف بسهولة"
    >
      <div className="container">
        <div className="kanban-add">
          <input
            className="pp-input"
            placeholder="عنوان المهمة الجديدة..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && add()}
          />
          <select
            className="pp-select"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option value="عالية">عالية</option>
            <option value="متوسطة">متوسطة</option>
            <option value="منخفضة">منخفضة</option>
          </select>
          <button className="pp-btn" onClick={add}>إضافة</button>
        </div>

        <div className="kanban-controls">
          <input
            className="pp-input"
            placeholder="ابحث في المهام..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="pp-chips">
            {priorities.map((p) => (
              <button
                key={p}
                className={`pp-chip ${filter === p ? "active" : ""}`}
                onClick={() => setFilter(p)}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="kanban-board">
          <div className="kanban-col">
            <h3 className="kanban-col-title">قيد التنفيذ ({active.length})</h3>
            <div className="kanban-col-body">
              {active.map(renderCard)}
              {active.length === 0 && <p className="pp-empty">لا مهام.</p>}
            </div>
          </div>
          <div className="kanban-col">
            <h3 className="kanban-col-title">مكتمل ({done.length})</h3>
            <div className="kanban-col-body">
              {done.map(renderCard)}
              {done.length === 0 && <p className="pp-empty">لا مهام.</p>}
            </div>
          </div>
        </div>
      </div>
    </ProjectShell>
  );
}
