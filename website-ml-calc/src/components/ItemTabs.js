export default function ItemTabs({ role, setRole }) {
  return (
    <div style={{ display: "flex", marginBottom: 0 }}>
      {["attack", "magic", "defense"].map(r => (
        <button
          key={r}
          style={{
            flex: 1, background: role === r ? "#2d9cce" : "#16213e", color: "#fff",
            fontWeight: "bold", fontSize: "1.1rem", border: "none",
            borderRadius: "0 0 24px 24px/0 0 32px 32px", padding: "10px 0", cursor: "pointer"
          }}
          onClick={() => setRole(r)}
        >{r}</button>
      ))}
    </div>
  );
} 