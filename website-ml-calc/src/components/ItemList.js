import { useState } from "react";

export default function ItemList({ items, onSelect }) {
  return (
    <div style={{
      display: "flex", flexWrap: "wrap", gap: 18, background: "#bfe2e2",
      borderRadius: "0 0 16px 16px/0 0 32px 32px", padding: "24px 18px 32px 18px", minHeight: 180
    }}>
      {items.map(item => <ItemCard key={item.name} item={item} onSelect={onSelect} />)}
    </div>
  );
}

function ItemCard({ item, onSelect }) {
  const [showDesc, setShowDesc] = useState(false);
  return (
    <div style={{
      background: "#e3f2e1", borderRadius: 18, padding: "10px 10px 8px 10px", width: 110,
      display: "flex", flexDirection: "column", alignItems: "center", boxShadow: "0 2px 8px #0001", position: "relative"
    }}
      onClick={() => onSelect(item)}
    >
      <img src={item.image} alt={item.name} style={{ width: 56, height: 56, borderRadius: "50%", border: "2px solid #4caf50", background: "#fff" }} />
      <div style={{ fontSize: "0.98rem", fontWeight: "bold", margin: "6px 0 2px 0", textAlign: "center" }}>{item.name}</div>
      <button
        style={{ background: "none", border: "none", color: "#1976a5", fontSize: "0.95rem", cursor: "pointer", marginTop: 2 }}
        onClick={e => { e.stopPropagation(); setShowDesc(v => !v); }}
      >deskripsi <span style={{ fontSize: "1.1em" }}>▼</span></button>
      {showDesc && (
        <div style={{
          background: "#fff", color: "#333", borderRadius: 8, marginTop: 6, padding: "7px 10px", fontSize: "0.95rem", boxShadow: "0 2px 8px #0001"
        }}>
          <div style={{ fontSize: "0.97em", color: "#333", marginBottom: 4 }}>
            {Object.keys(item.stats).map(k => `${k}: ${item.stats[k]}`).join(", ")}
          </div>
          <ul style={{ margin: "0 0 0 16px", color: "#444" }}>
            {(item.passives || []).map((e, i) => <li key={i}>{e}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
} 