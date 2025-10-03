export default function ItemSlotBar({ slots, onSlotClick, onRemove, activeSlot }) {
  return (
    <div style={{ display: "flex", gap: 24, justifyContent: "center", marginBottom: 32 }}>
      {slots.map((item, idx) => (
        <div
          key={idx}
          style={{
            width: 64, height: 64, borderRadius: "50%", background: "#2d9cce",
            display: "flex", alignItems: "center", justifyContent: "center",
            border: "3px solid #1976a5", position: "relative",
            boxShadow: activeSlot === idx ? "0 0 0 4px #ffd700" : undefined,
            cursor: "pointer"
          }}
          onClick={() => onSlotClick(idx)}
        >
          {item ? (
            <>
              <img src={item.image} alt={item.name} style={{ width: 56, height: 56, borderRadius: "50%" }} />
              <button
                style={{
                  position: "absolute", top: -8, right: -8, background: "#e94560", color: "#fff",
                  border: "none", borderRadius: "50%", width: 22, height: 22, fontSize: "1rem", cursor: "pointer"
                }}
                onClick={e => { e.stopPropagation(); onRemove(idx); }}
              >×</button>
            </>
          ) : <span style={{ fontSize: "2.5rem", color: "#fff" }}>+</span>}
        </div>
      ))}
    </div>
  );
} 