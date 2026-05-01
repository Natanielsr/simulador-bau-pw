const dropTable = [
  { id: "frag_imortal", name: "Fragmento de Pedra Imortal", image: "./referencia_files/3366.png", chance: 16, amount: 20, rarity: "common" },
  { id: "poder_hercules", name: "Poder do Hércules", image: "./referencia_files/18229.png", chance: 15, amount: 10, rarity: "common" },
  { id: "duble_corpo", name: "Dublê de Corpo", image: "./referencia_files/36309.png", chance: 12.051, amount: 1, rarity: "common" },
  { id: "perg_treino", name: "Pergaminho de Treino", image: "./referencia_files/12967.png", chance: 8, amount: 1, rarity: "uncommon" },
  { id: "livro_branco", name: "Livro em Branco Divino", image: "./referencia_files/18185.png", chance: 7.489, amount: 1, rarity: "uncommon" },
  { id: "pedra_nuvens_6", name: "Pedra das Nuvens Nv.6", image: "./referencia_files/6374.png", chance: 6.49, amount: 1, rarity: "uncommon" },
  { id: "pedra_maligna", name: "Pedra Maligna", image: "./referencia_files/12751.png", chance: 5, amount: 1, rarity: "uncommon" },
  { id: "pedra_ceu", name: "Pedra do Céu", image: "./referencia_files/12750.png", chance: 5, amount: 1, rarity: "uncommon" },
  { id: "pedra_amarela_6", name: "Pedra Amarela Nv.6", image: "./referencia_files/6384.png", chance: 5, amount: 1, rarity: "uncommon" },
  { id: "pedra_vermelha_6", name: "Pedra Vermelha Ardente Nv.6", image: "./referencia_files/6369.png", chance: 5, amount: 1, rarity: "uncommon" },
  { id: "hiero_platina", name: "Hierograma de Platina", image: "./referencia_files/15760.png", chance: 3.143, amount: 1, rarity: "rare" },
  { id: "pedra_ceu_terra", name: "Pedra do Céu e da Terra", image: "./referencia_files/12980.png", chance: 3, amount: 1, rarity: "rare" },
  { id: "amuleto_platina", name: "Amuleto de Platina", image: "./referencia_files/15761.png", chance: 2, amount: 1, rarity: "rare" },
  { id: "tintura_preta", name: "Tintura Preta", image: "./referencia_files/27121.png", chance: 2, amount: 1, rarity: "rare" },
  { id: "tintura_branca", name: "Tintura Branca", image: "./referencia_files/27120.png", chance: 2, amount: 1, rarity: "rare" },
  { id: "essencia_crepusculo", name: "Essência do Crepúsculo", image: "./referencia_files/15461.png", chance: 2, amount: 5, rarity: "rare" },
  { id: "rei_galo", name: "Rei Galo", image: "./referencia_files/60059.png", chance: 0.1, amount: 1, rarity: "epic" },
  { id: "ovo_dragao", name: "Ovo de Dragão Flamejante", image: "./referencia_files/47183.png", chance: 0.1, amount: 1, rarity: "epic" },
  { id: "dragao_acorrentado", name: "Dragão Acorrentado", image: "./referencia_files/64154.png", chance: 0.1, amount: 1, rarity: "epic" },
  { id: "fenix_branca", name: "Fênix Branca", image: "./referencia_files/64151.png", chance: 0.1, amount: 1, rarity: "epic" },
  { id: "veneno_verde", name: "Veneno Verde", image: "./referencia_files/64153.png", chance: 0.1, amount: 1, rarity: "epic" },
  { id: "manual_gelo", name: "Manual do Gelo", image: "./referencia_files/63580.png", chance: 0.1, amount: 1, rarity: "epic" },
  { id: "pacote_radiante_m", name: "Pacote Radiante (M)", image: "./referencia_files/63588.png", chance: 0.05, amount: 1, rarity: "legendary" },
  { id: "pacote_radiante_f", name: "Pacote Radiante (F)", image: "./referencia_files/63589.png", chance: 0.05, amount: 1, rarity: "legendary" },
  { id: "pacote_matador_m", name: "Pacote Matador (M)", image: "./referencia_files/35300.png", chance: 0.05, amount: 1, rarity: "legendary" },
  { id: "pacote_videira_f", name: "Pacote Videira (F)", image: "./referencia_files/63590.png", chance: 0.05, amount: 1, rarity: "legendary" },
  { id: "ovo_marmota", name: "Ovo de Rei Marmota", image: "./referencia_files/43882.png", chance: 0.01, amount: 1, rarity: "mythic" },
  { id: "ovo_hades", name: "Ovo de Fera de Hades", image: "./referencia_files/60131.png", chance: 0.01, amount: 1, rarity: "mythic" },
  { id: "vale_hercules", name: "Vale de Ovo de Hércules", image: "./referencia_files/18183.png", chance: 0.007, amount: 1, rarity: "mythic" }
];

const ticketItem = {
  id: "ticket_rubi",
  name: "Ticket de Troca: Rubi",
  image: "https://pw126.theclassic.games/assets/img/pw126/pw126_theclassic.ico",
  amount: 1,
  rarity: "ticket"
};

let inventory = {};
let totalOpened = 0;

// Initialize inventory
const initInventory = () => {
  inventory[ticketItem.id] = { ...ticketItem, count: 0 };
  dropTable.forEach(item => {
    inventory[item.id] = { ...item, count: 0 };
  });
  renderInventory();
};

const getRandomItem = () => {
  const rand = Math.random() * 100;
  let cumulative = 0;
  for (let item of dropTable) {
    cumulative += item.chance;
    if (rand <= cumulative) {
      return item;
    }
  }
  return dropTable[0]; // Fallback just in case
};

const openChest = (times) => {
  const drops = {};
  let logs = [];
  
  // Trigger animation
  const chestImg = document.getElementById("chest-img");
  chestImg.classList.remove("shake");
  void chestImg.offsetWidth; // trigger reflow
  chestImg.classList.add("shake");

  for (let i = 0; i < times; i++) {
    const item = getRandomItem();
    
    // Add to local drops
    if (drops[item.id]) {
      drops[item.id].count += item.amount;
    } else {
      drops[item.id] = { ...item, count: item.amount };
    }
    
    // Always add 1 ticket
    if (drops[ticketItem.id]) {
      drops[ticketItem.id].count += 1;
    } else {
      drops[ticketItem.id] = { ...ticketItem, count: 1 };
    }

    // Add to log
    logs.unshift(item); // add to top
  }

  // Update total
  totalOpened += times;
  document.getElementById("total-opened").innerText = totalOpened;

  // Merge local drops to global inventory
  for (let id in drops) {
    inventory[id].count += drops[id].count;
  }

  updateLog(logs);
  renderInventory();
};

const updateLog = (newLogs) => {
  const logList = document.getElementById("log-list");
  
  // Keep log concise if many items, only keep last 50
  newLogs.forEach(item => {
    const el = document.createElement("div");
    el.className = `log-item rarity-${item.rarity}`;
    el.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="log-item-details">
        <span class="log-item-name">${item.name}</span>
        <span class="log-item-amount">Qtd: ${item.amount}</span>
      </div>
    `;
    logList.prepend(el);
  });

  while (logList.children.length > 50) {
    logList.removeChild(logList.lastChild);
  }
};

const renderInventory = () => {
  const invGrid = document.getElementById("inventory-grid");
  invGrid.innerHTML = "";

  // Sort inventory: Tickets first, then by rarity (Mythic -> Common), then count
  const rarityOrder = { "ticket": 0, "mythic": 1, "legendary": 2, "epic": 3, "rare": 4, "uncommon": 5, "common": 6 };
  
  const sortedItems = Object.values(inventory)
    .filter(item => item.count > 0)
    .sort((a, b) => {
      if (rarityOrder[a.rarity] !== rarityOrder[b.rarity]) {
        return rarityOrder[a.rarity] - rarityOrder[b.rarity];
      }
      return b.count - a.count;
    });

  const totalSlots = Math.max(32, Math.ceil(sortedItems.length / 8) * 8);

  for (let i = 0; i < totalSlots; i++) {
    const el = document.createElement("div");
    
    if (i < sortedItems.length) {
      const item = sortedItems[i];
      el.className = `inv-item rarity-${item.rarity}`;
      el.innerHTML = `
        <img src="${item.image}" alt="${item.name}" title="${item.name}">
        <div class="inv-item-count">${item.count}</div>
      `;
    } else {
      el.className = "inv-slot-empty";
    }
    invGrid.appendChild(el);
  }
};

const renderRates = () => {
  const ratesList = document.getElementById("rates-list");
  if (!ratesList) return;
  ratesList.innerHTML = "";

  dropTable.forEach(item => {
    const el = document.createElement("div");
    el.className = `rate-item rarity-${item.rarity}`;
    el.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="rate-details">
        <div class="rate-name">${item.name}</div>
        <div class="rate-chance">${item.chance}%</div>
      </div>
    `;
    ratesList.appendChild(el);
  });
};

// Event Listeners
document.getElementById("btn-open-1").addEventListener("click", () => openChest(1));
document.getElementById("btn-open-10").addEventListener("click", () => openChest(10));
document.getElementById("btn-open-100").addEventListener("click", () => openChest(100));

// Init
initInventory();
renderRates();
