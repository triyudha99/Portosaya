let itemsByRole = { attack: [], magic: [], defense: [] };
let allItems = [];
let selectedItems = [null, null, null, null, null, null];
let currentRole = 'attack';

async function loadItemData() {
  const res = await fetch('item_deskripsi.txt');
  const text = await res.text();
  const items = [];
  text.split('===').forEach(section => {
    const lines = section.trim().split('\n').filter(Boolean);
    if (!lines[0]) return;
    // Parse role dari judul, contoh: === Clock of Destiny === magic
    let [name, role] = lines[0].split('===');
    if (!role) {
      // Cek jika role di akhir nama
      const match = lines[0].match(/===\s*(.*?)\s*===\s*(\w+)$/);
      if (match) {
        name = match[1].trim();
        role = match[2].trim().toLowerCase();
      } else {
        name = lines[0].replace(/=/g, '').trim();
        role = 'attack'; // default
      }
    } else {
      name = name.trim();
      role = role.trim().toLowerCase();
    }
    if (!['attack','magic','defense'].includes(role)) role = 'attack';
    const stats = {};
    const passives = [], actives = [];
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (line.startsWith('+')) {
        const [k, v] = line.split('|').map(s => s.trim());
        if (k && v) stats[k] = v; else stats[k || v] = '';
      } else if (line.toLowerCase().includes('passive')) {
        passives.push(line);
      } else if (line.toLowerCase().includes('active')) {
        actives.push(line);
      }
    }
    const item = { name, role, stats, passives, actives };
    items.push(item);
    itemsByRole[role] = itemsByRole[role] || [];
    itemsByRole[role].push(item);
  });
  allItems = items;
}

function renderItemSlots() {
  const bar = document.getElementById('itemSlotsBar');
  bar.innerHTML = '';
  for (let i = 0; i < 6; i++) {
    const slot = document.createElement('div');
    slot.className = 'item-slot' + (selectedItems[i] ? ' filled' : '');
    slot.setAttribute('data-slot', i);
    if (selectedItems[i]) {
      slot.innerHTML = `<img src="item full/${selectedItems[i].name.toLowerCase().replace(/ /g, '-').replace(/'/g, '')}-png.png" alt="${selectedItems[i].name}">
        <button class="remove-btn" title="Hapus">&times;</button>`;
    } else {
      slot.innerHTML = '<span>+</span>';
    }
    slot.onclick = (e) => {
      if (e.target.classList.contains('remove-btn')) {
        selectedItems[i] = null;
        renderItemSlots();
        return;
      }
      // Pilih item dari daftar, highlight slot
      document.querySelectorAll('.item-slot').forEach(s => s.classList.remove('selected'));
      slot.classList.add('selected');
    };
    bar.appendChild(slot);
  }
}

function renderItemList(role) {
  const list = document.createElement('div');
  list.className = 'item-list';
  (itemsByRole[role]||[]).forEach(item => {
    const card = document.createElement('div');
    card.className = 'item-card';
    card.innerHTML = `
      <img src="item full/${item.name.toLowerCase().replace(/ /g, '-').replace(/'/g, '')}-png.png" alt="${item.name}">
      <div class="item-name">${item.name}</div>
      <button class="desc-toggle">deskripsi <span style="font-size:1.1em;">&#9660;</span></button>
      <div class="item-desc" style="display:none;"></div>
    `;
    // Pilih item ke slot yang sedang selected
    card.onclick = (e) => {
      if (e.target.classList.contains('desc-toggle')) {
        e.stopPropagation();
        const desc = card.querySelector('.item-desc');
        if (desc.style.display === 'none') {
          desc.innerHTML = `
            <div style="font-size:0.97em; color:#333; margin-bottom:4px;">${Object.keys(item.stats).map(k => `${k}: ${item.stats[k]}`).join(', ')}</div>
            <ul style="margin:0 0 0 16px; color:#444;">${(item.passives||[]).map(e=>`<li>${e}</li>`).join('')}${(item.actives||[]).map(e=>`<li>${e}</li>`).join('')}</ul>
          `;
          desc.style.display = 'block';
        } else {
          desc.style.display = 'none';
        }
        return;
      }
      // Cari slot yang sedang selected
      const sel = document.querySelector('.item-slot.selected');
      if (!sel) return;
      const idx = parseInt(sel.getAttribute('data-slot'));
      selectedItems[idx] = item;
      renderItemSlots();
    };
    list.appendChild(card);
  });
  const container = document.getElementById('itemListContainer');
  container.innerHTML = '';
  container.appendChild(list);
}

function setupTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentRole = btn.getAttribute('data-role');
      renderItemList(currentRole);
    };
  });
}

// Main
loadItemData().then(() => {
  renderItemSlots();
  renderItemList(currentRole);
  setupTabs();
}); 