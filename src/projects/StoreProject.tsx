import { useMemo, useState } from "react";
import { ProjectShell } from "./ProjectShell";

type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  emoji: string;
};

const products: Product[] = [
  { id: 1, name: "سماعات لاسلكية", price: 199, category: "إلكترونيات", emoji: "🎧" },
  { id: 2, name: "ساعة ذكية", price: 349, category: "إلكترونيات", emoji: "⌚" },
  { id: 3, name: "حقيبة ظهر", price: 129, category: "إكسسوارات", emoji: "🎒" },
  { id: 4, name: "كاميرا رقمية", price: 899, category: "إلكترونيات", emoji: "📷" },
  { id: 5, name: "نظارة شمسية", price: 89, category: "إكسسوارات", emoji: "🕶️" },
  { id: 6, name: "لوحة مفاتيح ميكانيكية", price: 259, category: "إلكترونيات", emoji: "⌨️" },
  { id: 7, name: "محفظة جلدية", price: 79, category: "إكسسوارات", emoji: "👛" },
  { id: 8, name: "مكبر صوت محمول", price: 149, category: "إلكترونيات", emoji: "🔊" },
];

const categories = ["الكل", "إلكترونيات", "إكسسوارات"];

export function StoreProject() {
  const [cat, setCat] = useState("الكل");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [ordered, setOrdered] = useState(false);

  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          (cat === "الكل" || p.category === cat) &&
          p.name.includes(search.trim())
      ),
    [cat, search]
  );

  const cartItems = Object.entries(cart)
    .map(([id, qty]) => ({ ...products.find((p) => p.id === +id)!, qty }))
    .filter((i) => i.qty > 0);
  const total = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cartItems.reduce((s, i) => s + i.qty, 0);

  const add = (id: number) =>
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const sub = (id: number) =>
    setCart((c) => {
      const n = (c[id] || 0) - 1;
      const copy = { ...c };
      if (n <= 0) delete copy[id];
      else copy[id] = n;
      return copy;
    });

  const checkout = () => {
    if (count === 0) return;
    setOrdered(true);
    setCart({});
    setTimeout(() => setOrdered(false), 4000);
  };

  return (
    <ProjectShell
      title="متجر إلكتروني تفاعلي"
      subtitle="تصفح المنتجات، فلتر حسب التصنيف، أضف إلى السلة وأتمم الطلب"
    >
      <div className="container">
        {ordered && (
          <div className="pp-alert ok">
            تم إتمام الطلب بنجاح! شكراً لتسوقك.
          </div>
        )}
        <div className="store-layout">
          <div className="store-main">
            <div className="store-controls">
              <input
                className="pp-input"
                placeholder="ابحث عن منتج..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className="pp-chips">
                {categories.map((c) => (
                  <button
                    key={c}
                    className={`pp-chip ${cat === c ? "active" : ""}`}
                    onClick={() => setCat(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div className="store-grid">
              {filtered.map((p) => (
                <div className="store-card" key={p.id}>
                  <div className="store-card-emoji">{p.emoji}</div>
                  <div className="store-card-info">
                    <span className="store-card-cat">{p.category}</span>
                    <h3>{p.name}</h3>
                    <div className="store-card-bottom">
                      <span className="store-card-price">{p.price} ر.س</span>
                      <button
                        className="pp-btn-sm"
                        onClick={() => add(p.id)}
                      >
                        أضف للسلة
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {filtered.length === 0 && (
                <p className="pp-empty">لا توجد منتجات مطابقة.</p>
              )}
            </div>
          </div>

          <aside className="store-cart">
            <h3 className="store-cart-title">سلة المشتريات ({count})</h3>
            {cartItems.length === 0 ? (
              <p className="pp-empty">السلة فارغة.</p>
            ) : (
              <>
                <div className="store-cart-list">
                  {cartItems.map((i) => (
                    <div className="store-cart-row" key={i.id}>
                      <span className="store-cart-emoji">{i.emoji}</span>
                      <div className="store-cart-meta">
                        <span className="store-cart-name">{i.name}</span>
                        <span className="store-cart-price">
                          {i.price} × {i.qty} = {i.price * i.qty} ر.س
                        </span>
                      </div>
                      <div className="store-cart-qty">
                        <button onClick={() => sub(i.id)}>−</button>
                        <span>{i.qty}</span>
                        <button onClick={() => add(i.id)}>+</button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="store-cart-total">
                  <span>المجموع</span>
                  <span>{total} ر.س</span>
                </div>
                <button className="pp-btn" onClick={checkout}>
                  إتمام الطلب
                </button>
              </>
            )}
          </aside>
        </div>
      </div>
    </ProjectShell>
  );
}
