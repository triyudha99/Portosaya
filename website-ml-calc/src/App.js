import React, { useEffect, useState } from "react";
import ItemSlotBar from "./components/ItemSlotBar";
import ItemTabs from "./components/ItemTabs";
import ItemList from "./components/ItemList";

function App() {
  const [items, setItems] = useState([]);
  const [role, setRole] = useState("attack");
  const [selectedSlots, setSelectedSlots] = useState([null, null, null, null, null, null]);
  const [activeSlot, setActiveSlot] = useState(0);

  useEffect(() => {
    fetch("/items.json")
      .then(res => res.json())
      .then(setItems);
  }, []);

  const itemsByRole = items.filter(item => item.role === role);

  const handleSelectItem = (item) => {
    const newSlots = [...selectedSlots];
    newSlots[activeSlot] = item;
    setSelectedSlots(newSlots);
  };

  const handleRemoveItem = (idx) => {
    const newSlots = [...selectedSlots];
    newSlots[idx] = null;
    setSelectedSlots(newSlots);
  };

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", background: "#fff", borderRadius: 16, boxShadow: "0 4px 24px #0001", padding: 32 }}>
      <ItemSlotBar
        slots={selectedSlots}
        onSlotClick={setActiveSlot}
        onRemove={handleRemoveItem}
        activeSlot={activeSlot}
      />
      <ItemTabs role={role} setRole={setRole} />
      <ItemList items={itemsByRole} onSelect={handleSelectItem} />
    </div>
  );
}

export default App; 