import { useMemo, useState } from "react";
import { ProjectShell } from "./ProjectShell";
import { useI18n } from "../i18n";

type Product = {
  id: number;
  nameKey: string;
  price: number;
  catKey: string;
  emoji: string;
};

const products: Product[] = [
  { id: 1, nameKey: "store.p1", price: 199, catKey: "store.electronics", emoji: "🎧" },
  { id: 2, nameKey: "store.p2", price: 349, catKey: "store.electronics", emoji: "⌚" },
  { id: 3, nameKey: "store.p3", price: 129, catKey: "store.accessories", emoji: "🎒" },
  { id: 4, nameKey: "store.p4", price: 899, catKey: "store.electronics", emoji: "📷" },
  { id: 5, nameKey: "store.p5", price: 89, catKey: "store.accessories", emoji: "🕶️" },
  { id: 6, nameKey: "store.p6", price: 259, catKey: "store.electronics", emoji: "⌨️" },
  { id: 7, nameKey: "store.p7", price: 79, catKey: "store.accessories", emoji: "👛" },
  { id: 8, nameKey: "store.p8", price: 149, catKey: "store.electronics", emoji: "🔊" },
];

export function StoreProject() {
  const { tr, lang } = useI18n();
  const [cat, setCat] = useState("all");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [ordered, setOrdered] = useState(false);

  const categories = [
    { id: "all", key: "store.all" },
    { id: "electronics", key: "store.electronics" },
    { id: "accessories", key: "store.accessories" },
  ];

  const filtered = useMemo(
    () =>
      products.filter((p) => {
        const name = tr(p.nameKey);
        return (
          (cat === "all" || p.catKey === cat) &&
          name.toLowerCase().includes(search.trim().toLowerCase())
        );
      }),
    [cat, search, lang]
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
    <ProjectShell title={tr("store.title")} subtitle={tr("store.sub")}>
      <div className="container">
        {ordered && <div className="pp-alert ok">{tr("store.ordered")}</div>}
        <div className="store-layout">
          <div className="store-main">
            <div className="store-controls">
              <input
                className="pp-input"
                placeholder={tr("store.search")}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className="pp-chips">
                {categories.map((c) => (
                  <button
                    key={c.id}
                    className={`pp-chip ${cat === c.id ? "active" : ""}`}
                    onClick={() => setCat(c.id)}
                  >
                    {tr(c.key)}
                  </button>
                ))}
              </div>
            </div>
            <div className="store-grid">
              {filtered.map((p) => (
                <div className="store-card" key={p.id}>
                  <div className="store-card-emoji">{p.emoji}</div>
                  <div className="store-card-info">
                    <span className="store-card-cat">{tr(p.catKey)}</span>
                    <h3>{tr(p.nameKey)}</h3>
                    <div className="store-card-bottom">
                      <span className="store-card-price">
                        {p.price} {lang === "ar" ? "ر.س" : "SAR"}
                      </span>
                      <button className="pp-btn-sm" onClick={() => add(p.id)}>
                        {tr("store.addToCart")}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {filtered.length === 0 && (
                <p className="pp-empty">{tr("store.noMatch")}</p>
              )}
            </div>
          </div>

          <aside className="store-cart">
            <h3 className="store-cart-title">
              {tr("store.cart")} ({count})
            </h3>
            {cartItems.length === 0 ? (
              <p className="pp-empty">{tr("store.cartEmpty")}</p>
            ) : (
              <>
                <div className="store-cart-list">
                  {cartItems.map((i) => (
                    <div className="store-cart-row" key={i.id}>
                      <span className="store-cart-emoji">{i.emoji}</span>
                      <div className="store-cart-meta">
                        <span className="store-cart-name">{tr(i.nameKey)}</span>
                        <span className="store-cart-price">
                          {i.price} × {i.qty} = {i.price * i.qty}{" "}
                          {lang === "ar" ? "ر.س" : "SAR"}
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
                  <span>{tr("store.total")}</span>
                  <span>
                    {total} {lang === "ar" ? "ر.س" : "SAR"}
                  </span>
                </div>
                <button className="pp-btn" onClick={checkout}>
                  {tr("store.checkout")}
                </button>
              </>
            )}
          </aside>
        </div>
      </div>
    </ProjectShell>
  );
}
