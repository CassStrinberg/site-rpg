const DATA = window.TITANIDE_DATA;
const STORE_KEY = "titanide-ficha-v2";
const OLD_STORE_KEY = "titanide-ficha-v1";
const ELEMENTS = ["Fogo", "Gelo", "Raio", "Terra", "Ar", "Água", "Sangue", "Natureza", "Escuridão", "Luz", "Veneno", "Metal", "Som", "Espaço"];
const LEVELS = ["Básica", "Intermediária", "Avançada", "Suprema", "Guardião"];
const ATTRS = [
  ["for", "Força", "FOR"],
  ["des", "Destreza", "DES"],
  ["res", "Resiliência", "RES"],
  ["arc", "Arcanismo", "ARC"],
  ["ins", "Instinto", "INS"],
  ["pre", "Presença", "PRE"],
];
const RULES = {
  ranks: {
    1: { attrCap: 2, attrPoints: 6, spellSlots: 2, maxSpellLevel: "Básica", profPoints: 2, relic: "Não desperta" },
    2: { attrCap: 2, attrPoints: 7, spellSlots: 3, maxSpellLevel: "Básica", profPoints: 3, relic: "Não desperta" },
    3: { attrCap: 2, attrPoints: 8, spellSlots: 3, maxSpellLevel: "Intermediária", profPoints: 4, relic: "Estágio 1: Despertar" },
    4: { attrCap: 3, attrPoints: 10, spellSlots: 4, maxSpellLevel: "Intermediária", profPoints: 5, relic: "Sem novo estágio" },
    5: { attrCap: 3, attrPoints: 11, spellSlots: 5, maxSpellLevel: "Avançada", profPoints: 6, relic: "Estágio 2: Manifestação" },
    6: { attrCap: 4, attrPoints: 13, spellSlots: 5, maxSpellLevel: "Avançada", profPoints: 7, relic: "Sem novo estágio" },
    7: { attrCap: 4, attrPoints: 15, spellSlots: 6, maxSpellLevel: "Avançada", profPoints: 8, relic: "Ápice Técnico" },
    8: { attrCap: 5, attrPoints: 17, spellSlots: 7, maxSpellLevel: "Suprema", profPoints: 9, relic: "Estágio 3: Maestria" },
    9: { attrCap: 5, attrPoints: 18, spellSlots: 7, maxSpellLevel: "Suprema", profPoints: 10, relic: "Sem novo estágio" },
    10: { attrCap: 6, attrPoints: 20, spellSlots: 8, maxSpellLevel: "Guardião", profPoints: 11, relic: "Estágio 4: Transcendência" },
  },
  spellLevelRank: { "Básica": 1, "Intermediária": 3, "Avançada": 5, "Suprema": 8, "Guardião": 10 },
  maxActiveProficiencies: 3,
};
const EQUIP_SLOTS = [
  { id: "weapon1", label: "Arma 1" },
  { id: "weapon2", label: "Arma 2" },
  { id: "armor", label: "Armadura" },
  { id: "shield", label: "Escudo" },
  { id: "equipment", label: "Equipamento" },
  { id: "quick", label: "Item rapido" },
];
const RELIC_STAGES = [
  {
    id: "stage1",
    rank: 3,
    title: "Estágio 1: Despertar",
    summary: "A Relíquia se manifesta e concede sua primeira habilidade ativa e um bônus passivo inicial.",
    guide: "Escolha um bônus passivo inicial: +1 em um atributo, +5 PV ou Redução de Dano 1. Também desbloqueia a primeira habilidade ativa.",
  },
  {
    id: "stage2",
    rank: 5,
    title: "Estágio 2: Manifestação",
    summary: "A Relíquia desbloqueia uma segunda habilidade ativa e aprimora a primeira.",
    guide: "A segunda técnica deve ser mais forte, versátil ou impactante. A primeira habilidade recebe aprimoramento como alcance, área, duração, condição, redução de custo, dano adicional ou utilidade.",
  },
  {
    id: "apex",
    rank: 7,
    title: "Ápice Técnico",
    summary: "O personagem atinge o limite do domínio mortal antes da transcendência.",
    guide: "Não é um novo estágio de Relíquia, mas marca o ápice técnico: Rank 7, 6 slots de magia e dano base da Relíquia passando a somar Rank.",
  },
  {
    id: "stage3",
    rank: 8,
    title: "Estágio 3: Maestria",
    summary: "A Relíquia desbloqueia uma terceira habilidade ativa mais potente. O bônus passivo dobra.",
    guide: "A segunda habilidade é aprimorada, a primeira atinge forma refinada e o bônus inicial dobra: +1 vira +2, +5 PV vira +10 PV, RD 1 vira RD 2.",
  },
  {
    id: "stage4",
    rank: 10,
    title: "Estágio 4: Transcendência",
    summary: "A Relíquia atinge seu ápice e desbloqueia uma Magia de Guardião.",
    guide: "Desbloqueia uma habilidade devastadora, normalmente 1 vez por Descanso Longo, custando entre 5 e 8 PM conforme força. Habilidades anteriores atingem potencial máximo.",
  },
];

const blankSheet = (name = "Novo Desperto") => ({
  id: globalThis.crypto?.randomUUID ? globalThis.crypto.randomUUID() : String(Date.now() + Math.random()),
  name,
  player: "",
  concept: "",
  status: "Normal",
  element: "Fogo",
  race: DATA.races[0]?.name || "",
  rank: 1,
  credits: 0,
  currentPv: 0,
  currentPm: 0,
  bonusPv: 0,
  bonusPm: 0,
  attrs: { for: 0, des: 0, res: 0, arc: 0, ins: 0, pre: 0 },
  equipAttrs: { for: 0, des: 0, res: 0, arc: 0, ins: 0, pre: 0 },
  tempAttrs: { for: 0, des: 0, res: 0, arc: 0, ins: 0, pre: 0 },
  proficiencies: [],
  spells: [],
  extraAbilities: "",
  relicName: "",
  relicDice: "",
  relicEffect: "",
  relicDescription: "",
  relicStages: {},
  amuletName: "",
  amuletDice: "",
  amuletEffect: "",
  equipmentBonus: "",
  inventory: "",
  inventoryItems: [],
  inventoryCols: 8,
  inventorySlotBonus: 0,
  petsNotes: "",
  mountsNotes: "",
  vehiclesNotes: "",
  notes: "",
});

let app = {
  activeId: "",
  sheets: [],
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const activeSheet = () => app.sheets.find((sheet) => sheet.id === app.activeId) || app.sheets[0];

function optionList(items, selected = "") {
  return items.map((item) => `<option value="${escapeHtml(item)}" ${item === selected ? "selected" : ""}>${escapeHtml(item)}</option>`).join("");
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);
}

function slug(value) {
  const v = String(value).toLowerCase();
  if (v.includes("fogo")) return "fire";
  if (v.includes("água") || v.includes("agua") || v.includes("gelo")) return "water";
  if (v.includes("luz") || v.includes("espaço") || v.includes("espaco")) return "arcane";
  return "";
}

function rankRules(sheet = activeSheet()) {
  const rank = Math.max(1, Math.min(10, Number(sheet.rank || 1)));
  return RULES.ranks[rank];
}

function levelOrder(level) {
  return RULES.spellLevelRank[level] || 99;
}

function parseRacialAttrs(race) {
  const result = { for: 0, des: 0, res: 0, arc: 0, ins: 0, pre: 0 };
  const map = {
    FOR: "for",
    "FORÇA": "for",
    DES: "des",
    DESTREZA: "des",
    RES: "res",
    "RESILIÊNCIA": "res",
    ARC: "arc",
    ARCANISMO: "arc",
    INS: "ins",
    INSTINTO: "ins",
    PRE: "pre",
    "PRESENÇA": "pre",
  };
  const bonus = String(race?.bonus || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
  for (const match of bonus.matchAll(/([+-]\d+)\s*([A-ZÇ]+)/g)) {
    const key = map[match[2]];
    if (key) result[key] += Number(match[1]);
  }
  return result;
}

function totalAttrs(sheet = activeSheet()) {
  const race = DATA.races.find((item) => item.name === sheet.race);
  const racial = parseRacialAttrs(race);
  const itemAttrs = equippedItemBonuses(sheet).attrs;
  return Object.fromEntries(ATTRS.map(([key]) => [key, (sheet.attrs[key] || 0) + (racial[key] || 0) + (sheet.equipAttrs[key] || 0) + (sheet.tempAttrs[key] || 0) + (itemAttrs[key] || 0)]));
}

function mainAttrs(sheet = activeSheet()) {
  return Object.fromEntries(ATTRS.map(([key]) => [key, Number(sheet.attrs?.[key] || 0)]));
}

function emptyItemBonuses() {
  return { pv: 0, pm: 0, damage: 0, attrs: { for: 0, des: 0, res: 0, arc: 0, ins: 0, pre: 0 } };
}

function itemBonusEntries(item) {
  const entries = Array.isArray(item?.bonuses) ? [...item.bonuses] : [];
  if (item?.bonusType && Number(item?.bonusValue || 0)) entries.push({ type: item.bonusType, value: Number(item.bonusValue || 0) });
  return entries
    .map((entry) => ({ type: String(entry.type || ""), value: Number(entry.value || 0) }))
    .filter((entry) => entry.type && entry.value);
}

function equippedItemBonuses(sheet = activeSheet()) {
  const totals = emptyItemBonuses();
  for (const item of sheet.inventoryItems || []) {
    if (!item.equipped) continue;
    for (const bonus of itemBonusEntries(item)) {
      if (bonus.type === "pv") totals.pv += bonus.value;
      else if (bonus.type === "pm") totals.pm += bonus.value;
      else if (bonus.type === "damage") totals.damage += bonus.value;
      else if (totals.attrs[bonus.type] !== undefined) totals.attrs[bonus.type] += bonus.value;
    }
  }
  return totals;
}

function spentAttrPoints(sheet = activeSheet()) {
  return Object.values(sheet.attrs).reduce((sum, value) => sum + Math.max(0, Number(value || 0)), 0);
}

function profPointsSpent(sheet = activeSheet()) {
  return sheet.proficiencies.reduce((sum, prof) => sum + Number(prof.level || 1), 0);
}

function inventoryLines(sheet = activeSheet()) {
  return String(sheet.inventory || "").split(/\n+/).map((line) => line.trim()).filter(Boolean);
}

function usedInventorySlots(sheet = activeSheet()) {
  const manual = inventoryLines(sheet).length;
  const structured = (sheet.inventoryItems || [])
    .filter((item) => item.inBackpack !== false && !item.equipped && !["mount", "vehicle", "service"].includes(item.type))
    .reduce((sum, item) => sum + Math.max(0, Number(item.slots || 0)), 0);
  return manual + structured;
}

function itemShape(slots, rotation = 0, flipped = false, shapeVariant = "l") {
  const s = Math.max(0, Number(slots || 0));
  let cells;
  if (s <= 0) cells = [];
  else if (s === 1) cells = [[0, 0]];
  else if (s === 2) cells = [[0, 0], [1, 0]];
  else if (s === 3) cells = shapeVariant === "line" ? [[0, 0], [1, 0], [2, 0]] : [[0, 0], [1, 0], [0, 1]];
  else if (s === 4) cells = [[0, 0], [1, 0], [0, 1], [1, 1]];
  else {
    const width = Math.ceil(Math.sqrt(s));
    cells = Array.from({ length: s }, (_, idx) => [idx % width, Math.floor(idx / width)]);
  }
  for (let i = 0; i < (rotation % 4 + 4) % 4; i++) {
    cells = cells.map(([x, y]) => [y, -x]);
    const minX = Math.min(...cells.map(([x]) => x));
    const minY = Math.min(...cells.map(([, y]) => y));
    cells = cells.map(([x, y]) => [x - minX, y - minY]);
  }
  if (flipped && cells.length) {
    const maxX = Math.max(...cells.map(([x]) => x));
    cells = cells.map(([x, y]) => [maxX - x, y]);
    const minX = Math.min(...cells.map(([x]) => x));
    const minY = Math.min(...cells.map(([, y]) => y));
    cells = cells.map(([x, y]) => [x - minX, y - minY]);
  }
  return cells;
}

function shapeBounds(cells) {
  if (!cells.length) return { w: 0, h: 0 };
  return {
    w: Math.max(...cells.map(([x]) => x)) + 1,
    h: Math.max(...cells.map(([, y]) => y)) + 1,
  };
}

function normalInventoryCapacity(sheet = activeSheet()) {
  return Math.max(0, 10 + mainAttrs(sheet).for * 2 + Number(sheet.inventorySlotBonus || 0));
}

function inventoryCapacity(sheet = activeSheet()) {
  return normalInventoryCapacity(sheet) + 10;
}

function inventoryColumns(sheet = activeSheet()) {
  return Math.max(8, Number(sheet.inventoryCols || 8));
}

function inventoryCellSize() {
  if (window.matchMedia("(max-width: 520px)").matches) return 48;
  if (window.matchMedia("(max-width: 860px)").matches) return 68;
  return 88;
}

function inventoryRows(sheet = activeSheet()) {
  return Math.max(1, Math.ceil(inventoryCapacity(sheet) / inventoryColumns(sheet)));
}

function isInventoryBagItem(item) {
  return item.inBackpack !== false && !item.equipped && Number(item.slots || 0) > 0 && !["mount", "vehicle", "service"].includes(item.type);
}

function equippedMap(sheet = activeSheet()) {
  return Object.fromEntries(EQUIP_SLOTS.map((slot) => [slot.id, (sheet.inventoryItems || []).find((item) => item.equipped === slot.id)]));
}

function equipOptionsForItem(item) {
  if (!item || ["mount", "vehicle", "service"].includes(item.type)) return [];
  const text = `${item.name || ""} ${item.category || ""} ${item.type || ""}`.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  if (text.includes("escudo")) return ["shield"];
  if (text.includes("armadura") || text.includes("peitoral") || text.includes("couro") || text.includes("malha") || text.includes("casaco")) return ["armor"];
  if (text.includes("arma") || text.includes("espada") || text.includes("adaga") || text.includes("arco") || text.includes("besta") || text.includes("lanca") || text.includes("machado") || text.includes("martelo") || text.includes("cajado") || text.includes("foco") || text.includes("pistola")) return ["weapon1", "weapon2"];
  if (text.includes("pocao") || text.includes("consumivel") || text.includes("bomba") || text.includes("oleo") || text.includes("cura") || text.includes("mana")) return ["quick"];
  return ["equipment", "quick"];
}

function canPlace(occupied, item, x, y, cols, rows, capacity = cols * rows) {
  const cells = itemShape(item.slots, item.rotation || 0, Boolean(item.flipped), item.shapeVariant || "l");
  for (const [dx, dy] of cells) {
    const cx = x + dx;
    const cy = y + dy;
    const index = cy * cols + cx;
    if (cx < 0 || cy < 0 || cx >= cols || cy >= rows || index >= capacity || occupied.has(`${cx},${cy}`)) return false;
  }
  return true;
}

function markOccupied(occupied, item, x, y) {
  for (const [dx, dy] of itemShape(item.slots, item.rotation || 0, Boolean(item.flipped), item.shapeVariant || "l")) occupied.add(`${x + dx},${y + dy}`);
}

function autoPackInventory(sheet = activeSheet(), force = false) {
  const cols = inventoryColumns(sheet);
  const rows = inventoryRows(sheet);
  const capacity = inventoryCapacity(sheet);
  const occupied = new Set();
  for (const item of sheet.inventoryItems || []) {
    if (!isInventoryBagItem(item)) continue;
    if (!force && Number.isFinite(item.x) && Number.isFinite(item.y) && canPlace(occupied, item, item.x, item.y, cols, rows, capacity)) {
      markOccupied(occupied, item, item.x, item.y);
      continue;
    }
    let placed = false;
    for (let y = 0; y < rows && !placed; y++) {
      for (let x = 0; x < cols && !placed; x++) {
        if (canPlace(occupied, item, x, y, cols, rows, capacity)) {
          item.x = x;
          item.y = y;
          markOccupied(occupied, item, x, y);
          placed = true;
        }
      }
    }
    if (!placed) {
      item.x = -1;
      item.y = -1;
    }
  }
}

function moveInventoryItem(id, dx, dy) {
  const sheet = activeSheet();
  const item = sheet.inventoryItems.find((entry) => String(entry.id) === String(id));
  if (!item) return;
  const x = Number(item.x || 0) + dx;
  const y = Number(item.y || 0) + dy;
  placeInventoryItem(id, x, y);
}

function rotateInventoryItem(id) {
  const sheet = activeSheet();
  const item = sheet.inventoryItems.find((entry) => String(entry.id) === String(id));
  if (!item) return;
  const previous = item.rotation || 0;
  item.rotation = ((item.rotation || 0) + 1) % 4;
  const cols = inventoryColumns(sheet);
  const rows = inventoryRows(sheet);
  const capacity = inventoryCapacity(sheet);
  const occupied = new Set();
  for (const other of sheet.inventoryItems || []) {
    if (String(other.id) === String(id) || !isInventoryBagItem(other)) continue;
    markOccupied(occupied, other, Number(other.x || 0), Number(other.y || 0));
  }
  if (!canPlace(occupied, item, Number(item.x || 0), Number(item.y || 0), cols, rows, capacity)) {
    item.rotation = previous;
  }
  save();
  render();
}

function flipInventoryItem(id) {
  const sheet = activeSheet();
  const item = sheet.inventoryItems.find((entry) => String(entry.id) === String(id));
  if (!item) return;
  const previous = Boolean(item.flipped);
  item.flipped = !previous;
  const cols = inventoryColumns(sheet);
  const rows = inventoryRows(sheet);
  const capacity = inventoryCapacity(sheet);
  const occupied = new Set();
  for (const other of sheet.inventoryItems || []) {
    if (String(other.id) === String(id) || !isInventoryBagItem(other)) continue;
    markOccupied(occupied, other, Number(other.x || 0), Number(other.y || 0));
  }
  if (!canPlace(occupied, item, Number(item.x || 0), Number(item.y || 0), cols, rows, capacity)) {
    item.flipped = previous;
  }
  save();
  render();
}

function cycleInventoryShape(id) {
  const sheet = activeSheet();
  const item = sheet.inventoryItems.find((entry) => String(entry.id) === String(id));
  if (!item || Number(item.slots || 0) !== 3) return;
  const previous = item.shapeVariant || "l";
  item.shapeVariant = previous === "line" ? "l" : "line";
  const cols = inventoryColumns(sheet);
  const rows = inventoryRows(sheet);
  const capacity = inventoryCapacity(sheet);
  const occupied = new Set();
  for (const other of sheet.inventoryItems || []) {
    if (String(other.id) === String(id) || !isInventoryBagItem(other)) continue;
    markOccupied(occupied, other, Number(other.x || 0), Number(other.y || 0));
  }
  if (!canPlace(occupied, item, Number(item.x || 0), Number(item.y || 0), cols, rows, capacity)) {
    item.shapeVariant = previous;
  }
  save();
  render();
}

function shapeButton(item) {
  if (Number(item.slots || 0) !== 3) return "";
  return `<button type="button" data-shape-item="${escapeHtml(item.id)}" title="Alternar L/reto">Forma</button>`;
}

function placeInventoryItem(id, x, y) {
  const sheet = activeSheet();
  const item = sheet.inventoryItems.find((entry) => String(entry.id) === String(id));
  if (!item || Number(item.slots || 0) <= 0) return;
  item.equipped = "";
  const cols = inventoryColumns(sheet);
  const rows = inventoryRows(sheet);
  const capacity = inventoryCapacity(sheet);
  const occupied = new Set();
  for (const other of sheet.inventoryItems || []) {
    if (String(other.id) === String(id) || !isInventoryBagItem(other)) continue;
    markOccupied(occupied, other, Number(other.x || 0), Number(other.y || 0));
  }
  if (canPlace(occupied, item, x, y, cols, rows, capacity)) {
    item.inBackpack = true;
    item.x = x;
    item.y = y;
    save();
    render();
  }
}

function equipInventoryItem(id, slotId) {
  const sheet = activeSheet();
  const item = sheet.inventoryItems.find((entry) => String(entry.id) === String(id));
  if (!item || !EQUIP_SLOTS.some((slot) => slot.id === slotId) || !equipOptionsForItem(item).includes(slotId)) return;
  const current = sheet.inventoryItems.find((entry) => entry.equipped === slotId);
  if (current && current.id !== item.id) current.equipped = "";
  item.equipped = slotId;
  item.inBackpack = false;
  item.x = undefined;
  item.y = undefined;
  autoPackInventory(sheet, false);
  save();
  render();
}

function unequipInventoryItem(id) {
  const sheet = activeSheet();
  const item = sheet.inventoryItems.find((entry) => String(entry.id) === String(id));
  if (!item) return;
  item.equipped = "";
  item.inBackpack = true;
  autoPackInventory(sheet, false);
  save();
  render();
}

function setBackpackState(id, inBackpack) {
  const sheet = activeSheet();
  const item = sheet.inventoryItems.find((entry) => String(entry.id) === String(id));
  if (!item) return;
  item.equipped = "";
  item.inBackpack = Boolean(inBackpack);
  if (item.inBackpack) autoPackInventory(sheet, false);
  save();
  render();
}

function profNames(sheet = activeSheet()) {
  return sheet.proficiencies.map((prof) => prof.name.toLowerCase());
}

function spellRequirementNames(spell) {
  const text = String(spell.text || "");
  const req = (text.match(/Requisito:\s*(.*?)(?:\s+Ação:|\s+Custo:|\s+Alcance:|$)/s) || [])[1] || "";
  if (!req || /nenhum/i.test(req)) return [];
  return DATA.proficiencies
    .map((prof) => prof.name)
    .filter((name) => new RegExp(`\\b${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(req));
}

function spellElementCostInfo(spell, sheet = activeSheet()) {
  const element = String(spell?.element || "");
  const text = String(spell?.text || "");
  const isUniversal = /universal|sagrada/i.test(element) || /universal|sagrada/i.test(text);
  const isSameElement = element === sheet.element;
  return {
    isOtherElement: Boolean(element && !isUniversal && !isSameElement),
    label: "Outro elemento: custo x2",
  };
}

function spellStatus(spell, sheet = activeSheet()) {
  const rules = rankRules(sheet);
  const reasons = [];
  const known = sheet.spells.includes(spell.name);
  if (known) reasons.push("magia já aprendida");
  if (levelOrder(spell.level) > levelOrder(rules.maxSpellLevel)) reasons.push(`rank insuficiente: exige ${spell.level}`);
  if (!known && sheet.spells.length >= rules.spellSlots) reasons.push(`limite de slots atingido: ${sheet.spells.length}/${rules.spellSlots}`);
  const element = String(spell.element || "");
  const isUniversal = /universal|sagrada/i.test(element) || /universal|sagrada/i.test(spell.text || "");
  const isSameElement = element === sheet.element;
  const otherElement = !isUniversal && !isSameElement;
  const reqs = spellRequirementNames(spell);
  if (reqs.length && !reqs.some((req) => profNames(sheet).includes(req.toLowerCase()))) {
    reasons.push(`falta proficiência: ${reqs.join(" ou ")}`);
  }
  return { known, canLearn: !known && reasons.length === 0, blocked: reasons.length > 0, reasons, reqs, otherElement, elementCostLabel: "Outro elemento: custo x2" };
}

function sheetProblems(sheet = activeSheet()) {
  const rules = rankRules(sheet);
  const problems = [];
  const attrSpent = spentAttrPoints(sheet);
  if (attrSpent > rules.attrPoints) problems.push(`atributos acima do limite: ${attrSpent}/${rules.attrPoints}`);
  for (const [key, label] of ATTRS) {
    if ((sheet.attrs[key] || 0) > rules.attrCap) problems.push(`${label} base acima do teto ${rules.attrCap}`);
  }
  const profSpent = profPointsSpent(sheet);
  if (profSpent > rules.profPoints) problems.push(`proficiências acima dos pontos: ${profSpent}/${rules.profPoints}`);
  if (sheet.proficiencies.length > RULES.maxActiveProficiencies) problems.push(`proficiências ativas acima do limite: ${sheet.proficiencies.length}/${RULES.maxActiveProficiencies}`);
  if (sheet.spells.length > rules.spellSlots) problems.push(`magias acima dos slots: ${sheet.spells.length}/${rules.spellSlots}`);
  const normalCapacity = normalInventoryCapacity(sheet);
  const capacity = inventoryCapacity(sheet);
  const used = usedInventorySlots(sheet);
  if (used > normalCapacity && used <= capacity) problems.push(`sobrecarregado: ${used}/${normalCapacity}`);
  if (used > capacity) problems.push(`inventário acima do máximo: ${used}/${capacity}`);
  return problems;
}

function normalizeSheet(raw, fallbackName = "Desperto") {
  const base = blankSheet(fallbackName);
  const inventoryItems = Array.isArray(raw?.inventoryItems) ? raw.inventoryItems.map((item) => {
    const catalog = (DATA.shopItems || []).find((entry) => entry.id === item.catalogId || entry.id === item.id || entry.name === item.name);
    return catalog ? { ...item, ...catalog, id: item.id, catalogId: catalog.id, x: item.x, y: item.y, rotation: item.rotation } : item;
  }) : [];
  return {
    ...base,
    ...raw,
    attrs: { ...base.attrs, ...(raw?.attrs || {}) },
    equipAttrs: { ...base.equipAttrs, ...(raw?.equipAttrs || {}) },
    tempAttrs: { ...base.tempAttrs, ...(raw?.tempAttrs || {}) },
    relicStages: { ...base.relicStages, ...(raw?.relicStages || {}) },
    inventoryItems,
  };
}

function load() {
  const saved = localStorage.getItem(STORE_KEY);
  if (saved) {
    app = JSON.parse(saved);
    app.sheets = app.sheets.map((sheet) => normalizeSheet(sheet, sheet.name));
  } else {
    const old = localStorage.getItem(OLD_STORE_KEY);
    app.sheets = [normalizeSheet(old ? JSON.parse(old) : blankSheet(), "Desperto")];
    app.activeId = app.sheets[0].id;
  }
  if (!app.sheets.length) app.sheets = [blankSheet()];
  if (!app.activeId || !app.sheets.some((sheet) => sheet.id === app.activeId)) app.activeId = app.sheets[0].id;
}

function save() {
  localStorage.setItem(STORE_KEY, JSON.stringify(app));
}

function bindBasics() {
  $("#elementSelect").innerHTML = optionList(ELEMENTS);
  $("#raceSelect").innerHTML = optionList(DATA.races.map((race) => race.name));
  $("#profSelect").innerHTML = `<option value="">Adicionar proficiência</option>${optionList(DATA.proficiencies.map((prof) => prof.name))}`;
  $("#spellElementFilter").innerHTML = `<option value="">Todos os elementos/tipos</option>${optionList([...new Set(DATA.spells.map((spell) => spell.element).filter(Boolean))].sort())}`;
  $("#spellLevelFilter").innerHTML = `<option value="">Todos os níveis</option>${optionList(LEVELS)}`;
  $("#spellProfFilter").innerHTML = `<option value="">Todas as proficiências</option>${optionList(DATA.proficiencies.map((prof) => prof.name))}`;
  $("#shopCategoryFilter").innerHTML = `<option value="">Todas as categorias</option>${optionList([...new Set((DATA.shopItems || []).map((item) => item.category).filter(Boolean))].sort())}`;

  $$("[data-field]").forEach((input) => {
    input.addEventListener("input", () => {
      const sheet = activeSheet();
      sheet[input.dataset.field] = input.type === "number" ? Number(input.value || 0) : input.value;
      clampVitals(sheet);
      render();
      save();
    });
  });
  $$("[data-bonus-field]").forEach((button) => {
    button.addEventListener("click", () => {
      const sheet = activeSheet();
      const field = button.dataset.bonusField;
      sheet[field] = Number(sheet[field] || 0) + Number(button.dataset.delta || 0);
      clampVitals(sheet);
      render();
      save();
    });
  });
  $("#pvSlider").addEventListener("input", (event) => {
    activeSheet().currentPv = Number(event.target.value || 0);
    clampVitals(activeSheet());
    render();
    save();
  });
  $("#pmSlider").addEventListener("input", (event) => {
    activeSheet().currentPm = Number(event.target.value || 0);
    clampVitals(activeSheet());
    render();
    save();
  });
  $("#bonusPvSlider").addEventListener("input", (event) => {
    activeSheet().bonusPv = Number(event.target.value || 0);
    clampVitals(activeSheet());
    render();
    save();
  });
  $("#bonusPmSlider").addEventListener("input", (event) => {
    activeSheet().bonusPm = Number(event.target.value || 0);
    clampVitals(activeSheet());
    render();
    save();
  });

  $(".tabs").addEventListener("click", (event) => {
    const tab = event.target.closest(".tab");
    if (!tab) return;
    $$(".tab").forEach((btn) => btn.classList.toggle("active", btn === tab));
    $$(".view").forEach((view) => view.classList.toggle("active", view.id === tab.dataset.tab));
  });

  $("#sheetSelect").addEventListener("change", (event) => {
    app.activeId = event.target.value;
    render();
    save();
  });
  $("#newSheetBtn").addEventListener("click", () => {
    const sheet = blankSheet(`Desperto ${app.sheets.length + 1}`);
    app.sheets.push(sheet);
    app.activeId = sheet.id;
    render();
    save();
  });
  $("#deleteSheetBtn").addEventListener("click", () => {
    if (app.sheets.length === 1) return;
    const index = app.sheets.findIndex((sheet) => sheet.id === app.activeId);
    app.sheets.splice(index, 1);
    app.activeId = app.sheets[Math.max(0, index - 1)].id;
    render();
    save();
  });

  $("#profSelect").addEventListener("change", (event) => {
    const sheet = activeSheet();
    const name = event.target.value;
    if (!name || sheet.proficiencies.some((prof) => prof.name === name)) return;
    if (sheet.proficiencies.length >= RULES.maxActiveProficiencies || profPointsSpent(sheet) + 1 > rankRules(sheet).profPoints) {
      event.target.value = "";
      render();
      return;
    }
    sheet.proficiencies.push({ name, level: 1 });
    event.target.value = "";
    render();
    save();
  });

  $("#clearSpellsBtn").addEventListener("click", () => {
    activeSheet().spells = [];
    render();
    save();
  });
  $("#buyItemBtn").addEventListener("click", buyItem);
  $$("[data-close-modal]").forEach((item) => item.addEventListener("click", closeModal));
  document.addEventListener("click", (event) => {
    const detailButton = event.target.closest("[data-detail-type]");
    if (detailButton) openDetail(detailButton.dataset.detailType, detailButton.dataset.detailId);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  ["spellSearch", "spellElementFilter", "spellLevelFilter", "spellLearnFilter", "spellProfFilter", "shopSearch", "shopCategoryFilter", "shopTypeFilter", "shopAffordFilter", "craftSearch", "craftFilter", "bestiarySearch", "bestiaryFilter", "refSearch", "refType"].forEach((id) => {
    $(`#${id}`).addEventListener("input", render);
  });
  $("#autoPackBtn").addEventListener("click", () => {
    autoPackInventory(activeSheet(), true);
    render();
    save();
  });

  $("#saveBtn").addEventListener("click", () => {
    save();
    $("#saveBtn").textContent = "Salvo";
    setTimeout(() => ($("#saveBtn").textContent = "Salvar"), 900);
  });
  $("#printBtn").addEventListener("click", () => window.print());
  $("#exportBtn").addEventListener("click", exportSheets);
  $("#importFile").addEventListener("change", importSheets);
}

function renderSheetPicker() {
  $("#sheetSelect").innerHTML = app.sheets.map((sheet) => `<option value="${sheet.id}" ${sheet.id === app.activeId ? "selected" : ""}>${escapeHtml(sheet.name || "Sem nome")}</option>`).join("");
  $("#deleteSheetBtn").disabled = app.sheets.length === 1;
}

function renderFields() {
  const sheet = activeSheet();
  $$("[data-field]").forEach((input) => {
    if (document.activeElement !== input) input.value = sheet[input.dataset.field] ?? "";
  });
}

function relicDamageScale(rank) {
  const value = Number(rank || 1);
  if (value >= 10) return "3d10 + Atributo + Rank";
  if (value >= 7) return "2d10 + Atributo + Rank";
  if (value >= 3) return "2d10 + Atributo";
  return "Bloqueado";
}

function renderRelic() {
  const sheet = activeSheet();
  const rank = Number(sheet.rank || 1);
  const unlocked = RELIC_STAGES.filter((stage) => rank >= stage.rank);
  const next = RELIC_STAGES.find((stage) => rank < stage.rank);
  ["relicName", "relicDice", "relicEffect", "relicDescription"].forEach((field) => {
    const input = `[data-field="${field}"]`;
    const node = $(input);
    if (node) node.disabled = rank < 3;
  });
  $("#relicSummary").innerHTML = `
    <span class="pill ${rank >= 3 ? "good" : "bad"}">${rank >= 3 ? "Desperta" : "Bloqueada até Rank 3"}</span>
    <span class="pill">Estágio atual: ${escapeHtml(unlocked.at(-1)?.title || "Não desperta")}</span>
    <span class="pill">Dano base: ${escapeHtml(relicDamageScale(rank))}</span>
    ${next ? `<span class="pill">Próximo: ${escapeHtml(next.title)} no Rank ${next.rank}</span>` : `<span class="pill good">Potencial máximo</span>`}
  `;
  $("#relicStages").innerHTML = RELIC_STAGES.map((stage) => {
    const open = rank >= stage.rank;
    const data = sheet.relicStages?.[stage.id] || {};
    return `
      <article class="relic-stage ${open ? "unlocked" : "locked"}">
        <div class="stage-head">
          <div>
            <strong>${escapeHtml(stage.title)}</strong>
            <span>Rank ${stage.rank}</span>
          </div>
          <b>${open ? "Liberado" : "Bloqueado"}</b>
        </div>
        <p>${escapeHtml(stage.summary)}</p>
        <small>${escapeHtml(stage.guide)}</small>
        <label>Nome / Habilidade<input data-relic-stage="${escapeHtml(stage.id)}" data-relic-field="name" value="${escapeHtml(data.name || "")}" ${open ? "" : "disabled"} /></label>
        <label>Efeito<textarea data-relic-stage="${escapeHtml(stage.id)}" data-relic-field="effect" rows="3" ${open ? "" : "disabled"}>${escapeHtml(data.effect || "")}</textarea></label>
      </article>
    `;
  }).join("");
  $$("[data-relic-stage]").forEach((input) => {
    input.addEventListener("input", () => {
      const active = activeSheet();
      active.relicStages ||= {};
      active.relicStages[input.dataset.relicStage] ||= {};
      active.relicStages[input.dataset.relicStage][input.dataset.relicField] = input.value;
      save();
    });
  });
}

function renderAttributes() {
  const sheet = activeSheet();
  const rules = rankRules(sheet);
  const race = DATA.races.find((item) => item.name === sheet.race);
  const racial = parseRacialAttrs(race);
  const totals = totalAttrs(sheet);
  const spent = spentAttrPoints(sheet);
  $("#attributeSummary").innerHTML = `
    <span class="pill ${spent <= rules.attrPoints ? "good" : "bad"}">Pontos: ${spent}/${rules.attrPoints}</span>
    <span class="pill">Teto base: ${rules.attrCap}</span>
    <span class="pill">Derivados usam so pontos distribuidos</span>
    <span class="pill">Bônus raciais aplicados depois do teto</span>
  `;
  $("#attributes").innerHTML = ATTRS.map(([key, label, short]) => `
    <div class="attr-row">
      <div><strong>${label}</strong><small>${short}</small></div>
      <div class="stepper">
        <button data-attr="${key}" data-delta="-1" title="Diminuir">-</button>
        <span>${sheet.attrs[key]}</span>
        <button data-attr="${key}" data-delta="1" title="Aumentar">+</button>
      </div>
      <div class="bonus-cell" title="Bônus racial">${racial[key] >= 0 ? "+" : ""}${racial[key]}</div>
      <input class="bonus-input" data-equip-attr="${key}" type="number" value="${sheet.equipAttrs[key] || 0}" title="Bônus de equipamento" />
      <input class="bonus-input" data-temp-attr="${key}" type="number" value="${sheet.tempAttrs[key] || 0}" title="Bônus temporário" />
      <div class="total-cell" title="Total final">${totals[key]}</div>
    </div>
  `).join("");

  $$("#attributes button").forEach((button) => {
    button.addEventListener("click", () => {
      const active = activeSheet();
      const key = button.dataset.attr;
      active.attrs[key] = Math.max(-1, Math.min(rules.attrCap, active.attrs[key] + Number(button.dataset.delta)));
      render();
      save();
    });
  });
  $$("[data-equip-attr]").forEach((input) => {
    input.addEventListener("input", () => {
      activeSheet().equipAttrs[input.dataset.equipAttr] = Number(input.value || 0);
      render();
      save();
    });
  });
  $$("[data-temp-attr]").forEach((input) => {
    input.addEventListener("input", () => {
      activeSheet().tempAttrs[input.dataset.tempAttr] = Number(input.value || 0);
      render();
      save();
    });
  });
}

function raceBase(race) {
  const match = String(race?.base || "").match(/(\d+)\s*(?:PV)?\s*\/\s*(\d+)/i);
  return match ? { pv: Number(match[1]), pm: Number(match[2]) } : { pv: 20, pm: 20 };
}

function vitalTotals(sheet = activeSheet()) {
  const race = DATA.races.find((item) => item.name === sheet.race);
  const base = raceBase(race);
  const attrs = mainAttrs(sheet);
  const itemBonuses = equippedItemBonuses(sheet);
  const rankGain = Math.max(0, Number(sheet.rank || 1) - 1) * 5;
  const basePv = base.pv + attrs.res * 2 + rankGain;
  const basePm = base.pm + attrs.arc * 2 + rankGain;
  const bonusPv = Math.max(0, Math.min(20, Number(sheet.bonusPv || 0) + itemBonuses.pv));
  const bonusPm = Math.max(0, Math.min(20, Number(sheet.bonusPm || 0) + itemBonuses.pm));
  const totalPv = Math.max(0, basePv + bonusPv);
  const totalPm = Math.max(0, basePm + bonusPm);
  return { basePv, basePm, totalPv, totalPm, bonusPv, bonusPm, itemBonusPv: itemBonuses.pv, itemBonusPm: itemBonuses.pm };
}

function clampVitals(sheet = activeSheet()) {
  sheet.bonusPv = Math.max(0, Math.min(20, Number(sheet.bonusPv || 0)));
  sheet.bonusPm = Math.max(0, Math.min(20, Number(sheet.bonusPm || 0)));
  const totals = vitalTotals(sheet);
  sheet.currentPv = Math.max(0, Math.min(Number(sheet.currentPv || 0), totals.totalPv));
  sheet.currentPm = Math.max(0, Math.min(Number(sheet.currentPm || 0), totals.totalPm));
}

function renderRace() {
  const sheet = activeSheet();
  const race = DATA.races.find((item) => item.name === sheet.race) || DATA.races[0];
  if (!race) return;
  $("#raceCard").innerHTML = `
    <strong>${escapeHtml(race.name)}</strong>
    <p>${escapeHtml(race.classification)} | ${escapeHtml(race.base)} PV/PM | ${escapeHtml(race.bonus)}</p>
    <p>${escapeHtml(race.traits || "Consulte a referência para detalhes completos desta raça.")}</p>
  `;
  $("#racialAbilities").innerHTML = escapeHtml(race.traits || "As habilidades raciais aparecem aqui quando extraídas do PDF.");
}

function renderDerived() {
  const sheet = activeSheet();
  const attrs = mainAttrs(sheet);
  const rules = rankRules(sheet);
  const totals = vitalTotals(sheet);
  const itemBonuses = equippedItemBonuses(sheet);
  clampVitals(sheet);
  $("#pvTotal").textContent = totals.totalPv;
  $("#pmTotal").textContent = totals.totalPm;
  $("#pvBaseText").textContent = `Base ${totals.basePv} + bônus ${Number(sheet.bonusPv || 0)}`;
  $("#pmBaseText").textContent = `Base ${totals.basePm} + bônus ${Number(sheet.bonusPm || 0)}`;
  $("#pvBaseText").textContent = `Base ${totals.basePv} + bonus ${totals.bonusPv}`;
  $("#pmBaseText").textContent = `Base ${totals.basePm} + bonus ${totals.bonusPm}`;
  renderVitalBars(sheet, totals);
  $("#defenseTotal").textContent = 10 + attrs.des;
  $("#perceptionTotal").textContent = 10 + attrs.ins;
  $("#influenceTotal").textContent = 10 + attrs.pre;
  $("#loadTotal").textContent = normalInventoryCapacity(sheet);
  $("#progressSummary").innerHTML = `
    <span class="pill">Rank ${sheet.rank}</span>
    <span class="pill">Magia máxima: ${rules.maxSpellLevel}</span>
    <span class="pill">Slots: ${rules.spellSlots}</span>
    ${itemBonuses.damage ? `<span class="pill good">Dano extra equipado +${itemBonuses.damage}</span>` : ""}
    <span class="pill">Relíquia: ${rules.relic}</span>
  `;
}

function setPercent(selector, value) {
  const node = $(selector);
  if (node) node.style.width = `${Math.max(0, Math.min(100, value))}%`;
}

function renderVitalBars(sheet, totals) {
  const pvPct = totals.totalPv ? (Number(sheet.currentPv || 0) / totals.totalPv) * 100 : 0;
  const pmPct = totals.totalPm ? (Number(sheet.currentPm || 0) / totals.totalPm) * 100 : 0;
  const pvBonusPct = totals.totalPv ? (Math.max(0, Number(totals.bonusPv || 0)) / totals.totalPv) * 100 : 0;
  const pmBonusPct = totals.totalPm ? (Math.max(0, Number(totals.bonusPm || 0)) / totals.totalPm) * 100 : 0;
  setPercent("#pvFill", pvPct);
  setPercent("#pmFill", pmPct);
  setPercent("#pvBonusMark", pvBonusPct);
  setPercent("#pmBonusMark", pmBonusPct);
  setPercent("#bonusPvFill", Math.max(0, Number(totals.bonusPv || 0)) / 20 * 100);
  setPercent("#bonusPmFill", Math.max(0, Number(totals.bonusPm || 0)) / 20 * 100);
  $("#pvSlider").max = totals.totalPv;
  $("#pmSlider").max = totals.totalPm;
  $("#pvSlider").value = sheet.currentPv || 0;
  $("#pmSlider").value = sheet.currentPm || 0;
  $("#bonusPvSlider").value = sheet.bonusPv || 0;
  $("#bonusPmSlider").value = sheet.bonusPm || 0;
  $("#bonusPvText").textContent = `${sheet.bonusPv || 0}/20 de bônus`;
  $("#bonusPmText").textContent = `${sheet.bonusPm || 0}/20 de bônus`;
  $("#bonusPvText").textContent = `${totals.bonusPv || 0}/20 de bonus${totals.itemBonusPv ? ` (itens +${totals.itemBonusPv})` : ""}`;
  $("#bonusPmText").textContent = `${totals.bonusPm || 0}/20 de bonus${totals.itemBonusPm ? ` (itens +${totals.itemBonusPm})` : ""}`;
}

function renderProficiencies() {
  const sheet = activeSheet();
  const rules = rankRules(sheet);
  const spent = profPointsSpent(sheet);
  $("#profSummary").innerHTML = `
    <span class="pill ${spent <= rules.profPoints ? "good" : "bad"}">Pontos: ${spent}/${rules.profPoints}</span>
    <span class="pill ${sheet.proficiencies.length <= RULES.maxActiveProficiencies ? "good" : "bad"}">Ativas: ${sheet.proficiencies.length}/${RULES.maxActiveProficiencies}</span>
    <span class="pill">Nível 4 mantém bônus +3</span>
  `;
  $("#chosenProfs").innerHTML = sheet.proficiencies.length ? sheet.proficiencies.map((picked, index) => {
    const prof = DATA.proficiencies.find((item) => item.name === picked.name);
    return `
      <div class="picked-item">
        <div>
          <strong>${escapeHtml(picked.name)}</strong>
          <p>${escapeHtml(prof?.attributes || "")} | ${escapeHtml((prof?.description || "").slice(0, 180))}</p>
        </div>
        <select data-prof-level="${index}">${[1, 2, 3, 4].map((n) => `<option value="${n}" ${picked.level === n ? "selected" : ""}>Nível ${n}</option>`).join("")}</select>
        <button data-remove-prof="${index}" title="Remover">Remover</button>
      </div>
    `;
  }).join("") : `<p class="muted">Nenhuma proficiência escolhida.</p>`;

  $$("[data-prof-level]").forEach((select) => {
    select.addEventListener("change", () => {
      const active = activeSheet();
      const idx = Number(select.dataset.profLevel);
      const old = active.proficiencies[idx].level;
      active.proficiencies[idx].level = Number(select.value);
      if (profPointsSpent(active) > rankRules(active).profPoints) active.proficiencies[idx].level = old;
      render();
      save();
    });
  });
  $$("[data-remove-prof]").forEach((button) => {
    button.addEventListener("click", () => {
      activeSheet().proficiencies.splice(Number(button.dataset.removeProf), 1);
      render();
      save();
    });
  });
}

function spellCard(spell, withButton = true) {
  const status = spellStatus(spell);
  const known = status.known;
  return `
    <article class="card ${status.blocked && !known ? "blocked" : ""}">
      <h3>${escapeHtml(spell.name)}</h3>
      <div class="meta">
        <span class="pill ${slug(spell.element)}">${escapeHtml(spell.element)}</span>
        <span class="pill">${escapeHtml(spell.level)}</span>
        ${spell.cost ? `<span class="pill">${escapeHtml(spell.cost)}</span>` : ""}
        ${status.otherElement ? `<span class="pill bad">${escapeHtml(status.elementCostLabel)}</span>` : ""}
        ${spell.action ? `<span class="pill">${escapeHtml(spell.action)}</span>` : ""}
        ${status.canLearn ? `<span class="pill good">Pode aprender</span>` : ""}
      </div>
      <p>${escapeHtml(spell.effect || spell.text)}</p>
      ${status.reasons.length ? `<div class="reason">${escapeHtml(status.reasons.join("; "))}</div>` : ""}
      <button data-detail-type="spell" data-detail-id="${escapeHtml(spell.name)}">Ver detalhes</button>
      ${withButton ? `<button data-spell="${escapeHtml(spell.name)}" ${!known && !status.canLearn ? "disabled" : ""}>${known ? "Remover da ficha" : "Adicionar à ficha"}</button>` : ""}
    </article>
  `;
}

function renderKnownSpells() {
  const sheet = activeSheet();
  const rules = rankRules(sheet);
  const spells = sheet.spells.map((name) => DATA.spells.find((spell) => spell.name === name)).filter(Boolean);
  $("#spellSummary").innerHTML = `
    <span class="pill ${sheet.spells.length <= rules.spellSlots ? "good" : "bad"}">Slots: ${sheet.spells.length}/${rules.spellSlots}</span>
    <span class="pill">Nível máximo: ${rules.maxSpellLevel}</span>
    <span class="pill">Elemento: ${sheet.element}</span>
    <span class="pill">Outro elemento custa x2 PM</span>
  `;
  $("#knownSpells").innerHTML = spells.length ? spells.map((spell) => spellCard(spell, false)).join("") : `<p class="muted">Nenhuma magia escolhida.</p>`;
}

function renderSpellCatalog() {
  const sheet = activeSheet();
  const query = $("#spellSearch").value.trim().toLowerCase();
  const element = $("#spellElementFilter").value;
  const level = $("#spellLevelFilter").value;
  const learn = $("#spellLearnFilter").value;
  const prof = $("#spellProfFilter").value;
  const filtered = DATA.spells.filter((spell) => {
    const haystack = `${spell.name} ${spell.element} ${spell.level} ${spell.type} ${spell.cost} ${spell.effect} ${spell.text}`.toLowerCase();
    const status = spellStatus(spell, sheet);
    const reqs = spellRequirementNames(spell);
    const learnOk =
      !learn ||
      (learn === "can" && status.canLearn) ||
      (learn === "blocked" && !status.known && !status.canLearn) ||
      (learn === "known" && status.known) ||
      (learn === "unknown" && !status.known);
    return (!query || haystack.includes(query)) &&
      (!element || spell.element === element) &&
      (!level || spell.level === level) &&
      (!prof || reqs.includes(prof)) &&
      learnOk;
  });
  $("#spellCount").textContent = `${filtered.length} magia(s) encontrada(s) para ${sheet.name || "a ficha ativa"}`;
  $("#spellCatalog").innerHTML = filtered.slice(0, 160).map((spell) => spellCard(spell)).join("");
  if (filtered.length > 160) $("#spellCatalog").insertAdjacentHTML("beforeend", `<p class="muted">Mostrando as primeiras 160. Use a busca para afinar.</p>`);
  $$("[data-spell]").forEach((button) => {
    button.addEventListener("click", () => {
      const active = activeSheet();
      const name = button.dataset.spell;
      const spell = DATA.spells.find((item) => item.name === name);
      const status = spellStatus(spell, active);
      active.spells = active.spells.includes(name) ? active.spells.filter((item) => item !== name) : (status.canLearn ? [...active.spells, name] : active.spells);
      render();
      save();
    });
  });
}

function renderReference() {
  const query = $("#refSearch").value.trim().toLowerCase();
  const type = $("#refType").value;
  const cards = [];
  if (type === "all" || type === "races") {
    DATA.races.forEach((race) => {
      const text = `${race.name} ${race.classification} ${race.base} ${race.bonus} ${race.traits}`.toLowerCase();
      if (!query || text.includes(query)) cards.push(`
        <article class="card">
          <h3>${escapeHtml(race.name)}</h3>
          <div class="meta"><span class="pill">${escapeHtml(race.classification)}</span><span class="pill">${escapeHtml(race.base)}</span><span class="pill">${escapeHtml(race.bonus)}</span></div>
          <p>${escapeHtml(race.traits || race.source || "Raça listada no resumo do sistema.")}</p>
          <button data-detail-type="race" data-detail-id="${escapeHtml(race.name)}">Ver detalhes</button>
          <button data-set-race="${escapeHtml(race.name)}">Usar nesta ficha</button>
        </article>
      `);
    });
  }
  if (type === "all" || type === "proficiencies") {
    DATA.proficiencies.forEach((prof) => {
      const text = `${prof.name} ${prof.attributes} ${prof.description}`.toLowerCase();
      if (!query || text.includes(query)) cards.push(`
        <article class="card">
          <h3>${escapeHtml(prof.name)}</h3>
          <div class="meta"><span class="pill">${escapeHtml(prof.attributes)}</span></div>
          <p>${escapeHtml(prof.description)}</p>
          <button data-detail-type="proficiency" data-detail-id="${escapeHtml(prof.name)}">Ver detalhes</button>
          <button data-add-prof="${escapeHtml(prof.name)}">Adicionar à ficha</button>
        </article>
      `);
    });
  }
  if (type === "all" || type === "items") {
    (DATA.shopItems || []).forEach((item) => {
      const text = `${item.name} ${item.category} ${item.type} ${item.price} ${item.detail}`.toLowerCase();
      if (!query || text.includes(query)) cards.push(`
        <article class="card">
          <h3>${escapeHtml(item.name)}</h3>
          <div class="meta"><span class="pill">${escapeHtml(item.category)}</span><span class="pill">${escapeHtml(item.price)} C</span><span class="pill">${escapeHtml(item.slots ?? 0)} slot(s)</span><span class="pill">${escapeHtml(item.type)}</span></div>
          <p>${escapeHtml(item.detail || "Item listado no PDF.")}</p>
          <button data-detail-type="shopItem" data-detail-id="${escapeHtml(item.id)}">Ver detalhes</button>
          <button data-buy-catalog="${escapeHtml(item.id)}" ${shopItemStatus(item).canBuy ? "" : "disabled"}>Comprar</button>
        </article>
      `);
    });
  }
  $("#referenceList").innerHTML = cards.join("");
  $$("[data-set-race]").forEach((button) => {
    button.addEventListener("click", () => {
      activeSheet().race = button.dataset.setRace;
      render();
      save();
    });
  });
  $$("[data-add-prof]").forEach((button) => {
    button.addEventListener("click", () => {
      const sheet = activeSheet();
      if (!sheet.proficiencies.some((prof) => prof.name === button.dataset.addProf) &&
          sheet.proficiencies.length < RULES.maxActiveProficiencies &&
          profPointsSpent(sheet) + 1 <= rankRules(sheet).profPoints) {
        sheet.proficiencies.push({ name: button.dataset.addProf, level: 1 });
      }
      render();
      save();
    });
  });
  $$("[data-buy-catalog]").forEach((button) => button.addEventListener("click", () => buyCatalogItem(button.dataset.buyCatalog)));
}

function paragraphs(text) {
  let clean = String(text || "")
    .replace(/=== PAGE \d+ ===/g, "")
    .replace(/[ \t]*\n[ \t]*/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
  clean = clean
    .replace(/\s+(Mecânicas de Jogo|Traços Raciais|Interpretação|Aparência Física|Comportamento|História|Nível \d|Habilidade Suprema|Efeito|Requisito|Ação|Custo|Alcance|Duração|Teste):?/g, "\n\n$1: ");
  if (!clean) return "<p>Sem detalhes extraídos ainda.</p>";
  return `<pre>${escapeHtml(clean)}</pre>`;
}

function openDetail(type, id) {
  const modal = $("#detailModal");
  const actions = $("#modalActions");
  actions.innerHTML = "";
  if (type === "race") {
    const race = DATA.races.find((item) => item.name === id);
    if (!race) return;
    $("#modalKicker").textContent = "Raça";
    $("#modalTitle").textContent = race.name;
    $("#modalMeta").innerHTML = `
      <span class="pill">${escapeHtml(race.classification)}</span>
      <span class="pill">${escapeHtml(race.base)} PV/PM</span>
      <span class="pill">${escapeHtml(race.bonus)}</span>
      ${race.life ? `<span class="pill">Vida: ${escapeHtml(race.life)}</span>` : ""}
      ${race.height ? `<span class="pill">Altura: ${escapeHtml(race.height)}</span>` : ""}
    `;
    $("#modalBody").innerHTML = `<p><strong>Traços:</strong> ${escapeHtml(race.traits)}</p>${paragraphs(race.source)}`;
    actions.innerHTML = `<button data-modal-set-race="${escapeHtml(race.name)}">Usar nesta ficha</button>`;
    actions.querySelector("[data-modal-set-race]").addEventListener("click", () => {
      activeSheet().race = race.name;
      closeModal();
      render();
      save();
    });
  }
  if (type === "proficiency") {
    const prof = DATA.proficiencies.find((item) => item.name === id);
    if (!prof) return;
    $("#modalKicker").textContent = "Proficiência";
    $("#modalTitle").textContent = prof.name;
    $("#modalMeta").innerHTML = `<span class="pill">${escapeHtml(prof.attributes)}</span>`;
    $("#modalBody").innerHTML = paragraphs(prof.description);
    actions.innerHTML = `<button data-modal-add-prof="${escapeHtml(prof.name)}">Adicionar à ficha</button>`;
    actions.querySelector("[data-modal-add-prof]").addEventListener("click", () => {
      const sheet = activeSheet();
      if (!sheet.proficiencies.some((item) => item.name === prof.name) &&
          sheet.proficiencies.length < RULES.maxActiveProficiencies &&
          profPointsSpent(sheet) + 1 <= rankRules(sheet).profPoints) {
        sheet.proficiencies.push({ name: prof.name, level: 1 });
      }
      closeModal();
      render();
      save();
    });
  }
  if (type === "spell") {
    const spell = DATA.spells.find((item) => item.name === id);
    if (!spell) return;
    const status = spellStatus(spell);
    $("#modalKicker").textContent = "Magia";
    $("#modalTitle").textContent = spell.name;
    $("#modalMeta").innerHTML = `
      <span class="pill ${slug(spell.element)}">${escapeHtml(spell.element)}</span>
      <span class="pill">${escapeHtml(spell.level)}</span>
      ${spell.cost ? `<span class="pill">${escapeHtml(spell.cost)}</span>` : ""}
      ${status.otherElement ? `<span class="pill bad">${escapeHtml(status.elementCostLabel)}</span>` : ""}
      ${spell.action ? `<span class="pill">${escapeHtml(spell.action)}</span>` : ""}
      ${status.canLearn ? `<span class="pill good">Pode aprender</span>` : `<span class="pill bad">${escapeHtml(status.reasons[0] || "bloqueada")}</span>`}
    `;
    $("#modalBody").innerHTML = `
      ${spell.effect ? `<p><strong>Efeito:</strong> ${escapeHtml(spell.effect)}</p>` : ""}
      ${status.reasons.length ? `<p class="reason">${escapeHtml(status.reasons.join("; "))}</p>` : ""}
      ${paragraphs(spell.text)}
    `;
    actions.innerHTML = `<button data-modal-spell="${escapeHtml(spell.name)}" ${!status.known && !status.canLearn ? "disabled" : ""}>${status.known ? "Remover da ficha" : "Adicionar à ficha"}</button>`;
    actions.querySelector("[data-modal-spell]").addEventListener("click", () => {
      const sheet = activeSheet();
      const current = spellStatus(spell, sheet);
      sheet.spells = sheet.spells.includes(spell.name) ? sheet.spells.filter((item) => item !== spell.name) : (current.canLearn ? [...sheet.spells, spell.name] : sheet.spells);
      closeModal();
      render();
      save();
    });
  }
  if (type === "shopItem") {
    const item = (DATA.shopItems || []).find((entry) => entry.id === id || entry.name === id);
    if (!item) return;
    const status = shopItemStatus(item);
    $("#modalKicker").textContent = "Loja";
    $("#modalTitle").textContent = item.name;
    $("#modalMeta").innerHTML = `
      <span class="pill">${escapeHtml(item.category)}</span>
      <span class="pill">${escapeHtml(item.price)} C</span>
      <span class="pill">${escapeHtml(item.slots ?? 0)} slot(s)</span>
      ${item.grade ? `<span class="pill">Grau ${escapeHtml(item.grade)}</span>` : ""}
      <span class="pill">Estoque ${escapeHtml(item.stock ?? "-")}</span>
      ${item.limit ? `<span class="pill">Limite ${escapeHtml(item.limit)}</span>` : ""}
      ${item.origin ? `<span class="pill">${escapeHtml(item.origin)}</span>` : ""}
      <span class="pill">${escapeHtml(item.type)}</span>
    `;
    $("#modalBody").innerHTML = `
      <p>${escapeHtml(item.detail || "Item listado no PDF.")}</p>
      ${status.reasons.length ? `<p class="reason">${escapeHtml(status.reasons.join("; "))}</p>` : ""}
    `;
    actions.innerHTML = `<button data-modal-buy-item="${escapeHtml(item.id)}" ${status.canBuy ? "" : "disabled"}>Comprar</button>`;
    actions.querySelector("[data-modal-buy-item]").addEventListener("click", () => {
      buyCatalogItem(item.id);
      closeModal();
    });
  }
  if (type === "craftGuide") {
    const guide = (DATA.craftGuides || []).find((entry) => entry.id === id);
    if (!guide) return;
    const status = craftStatus(guide);
    if (!status.unlocked) return;
    $("#modalKicker").textContent = "Ofício";
    $("#modalTitle").textContent = guide.title;
    $("#modalMeta").innerHTML = `
      <span class="pill">${escapeHtml(guide.category)}</span>
      <span class="pill good">Liberado por ${escapeHtml(status.matched.join(", "))}</span>
    `;
    $("#modalBody").innerHTML = paragraphs(guide.text);
    actions.innerHTML = "";
  }
  if (type === "creature") {
    const creature = (DATA.bestiary || []).find((entry) => entry.name === id);
    if (!creature) return;
    $("#modalKicker").textContent = "Bestiário";
    $("#modalTitle").textContent = creature.name;
    $("#modalMeta").innerHTML = `
      ${creature.danger ? `<span class="pill">${escapeHtml(creature.danger)}</span>` : ""}
      ${creature.size ? `<span class="pill">${escapeHtml(creature.size)}</span>` : ""}
      ${creature.vitality ? `<span class="pill">${escapeHtml(creature.vitality)}</span>` : ""}
      ${creature.flags?.mountable ? `<span class="pill good">Montável</span>` : ""}
      ${creature.flags?.domesticable ? `<span class="pill good">Domesticável</span>` : ""}
      ${creature.flags?.traction ? `<span class="pill">Tração</span>` : ""}
      ${creature.flags?.cargo ? `<span class="pill">Carga</span>` : ""}
      ${creature.flags?.notMountable ? `<span class="pill bad">Não montável</span>` : ""}
    `;
    $("#modalBody").innerHTML = `
      <p><strong>Logística:</strong> ${escapeHtml(creature.logistics || "Não informada")}</p>
      <p><strong>Defesa:</strong> ${escapeHtml(creature.defense || "-")} | <strong>Ataque:</strong> ${escapeHtml(creature.attack || "-")} | <strong>Dano:</strong> ${escapeHtml(creature.damage || "-")}</p>
      ${paragraphs(creature.text)}
    `;
    actions.innerHTML = "";
  }
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  const modal = $("#detailModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function renderInventory() {
  const sheet = activeSheet();
  const normalCapacity = normalInventoryCapacity(sheet);
  const capacity = inventoryCapacity(sheet);
  const used = usedInventorySlots(sheet);
  const problems = sheetProblems(sheet);
  autoPackInventory(sheet, false);
  $("#inventorySummary").innerHTML = `
    <span class="pill ${used <= normalCapacity ? "good" : "bad"}">Slots normais: ${used}/${normalCapacity}</span>
    <span class="pill ${used <= capacity ? "" : "bad"}">Máximo com sobrecarga: ${capacity}</span>
    <span class="pill">Slot 0 fica fora da mochila</span>
    <span class="pill">Arraste para organizar</span>
    <span class="pill">Equipado nao pesa</span>
    ${problems.map((problem) => `<span class="pill bad">${escapeHtml(problem)}</span>`).join("")}
  `;
  renderEquipmentSlots(sheet);
  renderInventoryGrid(sheet);
}

function renderEquipmentSlots(sheet = activeSheet()) {
  const equipped = equippedMap(sheet);
  $("#equipmentSlots").innerHTML = EQUIP_SLOTS.map((slot) => {
    const item = equipped[slot.id];
    return `
      <div class="equip-slot ${item ? "filled" : ""}">
        <span>${escapeHtml(slot.label)}</span>
        ${item ? `
          <strong>${escapeHtml(item.name)}</strong>
          <small>${escapeHtml(item.category || item.type || "Item")}</small>
          <button data-unequip-item="${escapeHtml(item.id)}">Desequipar</button>
        ` : `<em>Vazio</em>`}
      </div>
    `;
  }).join("");
}

function itemEquipButtons(item) {
  if (item.equipped) return `<button data-unequip-item="${escapeHtml(item.id)}">Desequipar</button>`;
  const options = equipOptionsForItem(item);
  return options.map((slotId) => {
    const slot = EQUIP_SLOTS.find((entry) => entry.id === slotId);
    return `<button data-equip-item="${escapeHtml(item.id)}" data-equip-slot="${escapeHtml(slotId)}">Equipar ${escapeHtml(slot?.label || slotId)}</button>`;
  }).join("");
}

function itemBonusText(item) {
  const labels = { pv: "Vida extra", pm: "Mana extra", damage: "Dano extra", for: "FOR extra", des: "DES extra", res: "RES extra", arc: "ARC extra", ins: "INS extra", pre: "PRE extra" };
  return itemBonusEntries(item).map((bonus) => `${labels[bonus.type] || bonus.type} ${bonus.value >= 0 ? "+" : ""}${bonus.value}`).join(", ");
}

function itemDetailText(item) {
  const bonusText = itemBonusText(item);
  const parts = [
    item.category || item.type || "Item",
    `${item.price ?? item.cost ?? 0} C`,
    `${item.slots ?? 0} slot(s)`,
    item.grade ? `Grau ${item.grade}` : "",
    item.origin || "",
    bonusText ? `Bonus: ${bonusText}` : "",
    item.detail || item.note || "",
  ].filter(Boolean);
  return parts.join(" | ");
}

function backpackButtons(item) {
  if (item.equipped || ["mount", "vehicle", "service"].includes(item.type) || Number(item.slots || 0) <= 0) return "";
  return item.inBackpack === false
    ? `<button data-backpack-item="${escapeHtml(item.id)}" data-in-backpack="true">Colocar na mochila</button>`
    : `<button data-backpack-item="${escapeHtml(item.id)}" data-in-backpack="false">Tirar da mochila</button>`;
}

function renderInventoryGrid(sheet = activeSheet()) {
  const cols = inventoryColumns(sheet);
  const rows = inventoryRows(sheet);
  const capacity = inventoryCapacity(sheet);
  const cell = inventoryCellSize();
  const grid = $("#inventoryGrid");
  grid.style.setProperty("--cols", cols);
  grid.style.setProperty("--rows", rows);
  grid.style.setProperty("--cell", `${cell}px`);
  const bagItems = (sheet.inventoryItems || []).filter(isInventoryBagItem);
  const allItems = sheet.inventoryItems || [];
  const cellsHtml = Array.from({ length: capacity }, (_, index) => {
    const x = index % cols;
    const y = Math.floor(index / cols);
    const overloaded = index >= normalInventoryCapacity(sheet);
    return `<span class="inventory-cell ${overloaded ? "overload" : ""}" style="left:${x * cell}px;top:${y * cell}px"></span>`;
  }).join("");
  grid.innerHTML = cellsHtml + bagItems.map((item) => {
    const cells = itemShape(item.slots, item.rotation || 0, Boolean(item.flipped), item.shapeVariant || "l");
    const bounds = shapeBounds(cells);
    const invalid = Number(item.x) < 0 || Number(item.y) < 0;
    const left = Math.max(0, Number(item.x || 0)) * cell;
    const top = Math.max(0, Number(item.y || 0)) * cell;
    return `
      <div class="grid-item ${invalid ? "invalid" : ""}" style="left:${left}px;top:${top}px;width:${bounds.w * cell}px;height:${bounds.h * cell}px" title="${escapeHtml(item.name)}">
        ${cells.map(([dx, dy]) => `<span class="grid-cell" draggable="true" data-drag-item="${escapeHtml(item.id)}" style="left:${dx * cell}px;top:${dy * cell}px"></span>`).join("")}
        <div class="grid-label">${escapeHtml(item.name)}<br>${escapeHtml(item.slots)} slot(s)</div>
        <div class="grid-actions">
          <button type="button" data-rotate-item="${escapeHtml(item.id)}" title="Girar">Girar</button>
          <button type="button" data-flip-item="${escapeHtml(item.id)}" title="Flipar">Flip</button>
          ${shapeButton(item)}
        </div>
      </div>
    `;
  }).join("");
  $("#outsideInventory").innerHTML = allItems.length ? allItems.map((item) => `
    <div class="picked-item inventory-list-item">
      <div>
        <strong>${escapeHtml(item.name)}</strong>
        <p>${escapeHtml(itemDetailText(item))}</p>
      </div>
      <span class="pill">${escapeHtml(item.equipped ? (EQUIP_SLOTS.find((slot) => slot.id === item.equipped)?.label || "Equipado") : item.inBackpack === false ? "Fora" : Number(item.slots || 0) <= 0 ? "Slot 0" : "Mochila")}</span>
      ${itemEquipButtons(item)}
      ${backpackButtons(item)}
      ${Number(item.slots || 0) === 3 ? `<button data-shape-item="${escapeHtml(item.id)}">Forma ${escapeHtml((item.shapeVariant || "l") === "line" ? "reta" : "L")}</button>` : ""}
      <button data-remove-item="${escapeHtml(item.id)}">Remover</button>
    </div>
  `).join("") : `<p class="muted">Nenhum item comprado.</p>`;
  $$("[data-drag-item]").forEach((item) => {
    item.addEventListener("dragstart", (event) => {
      if (event.target.closest("button")) {
        event.preventDefault();
        return;
      }
      event.dataTransfer.setData("text/plain", item.dataset.dragItem);
      event.dataTransfer.effectAllowed = "move";
    });
  });
  grid.ondragover = (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  };
  grid.ondrop = (event) => {
    event.preventDefault();
    const id = event.dataTransfer.getData("text/plain");
    const rect = grid.getBoundingClientRect();
    const x = Math.floor((event.clientX - rect.left + grid.scrollLeft) / cell);
    const y = Math.floor((event.clientY - rect.top + grid.scrollTop) / cell);
    placeInventoryItem(id, x, y);
  };
}

function buyItem() {
  const sheet = activeSheet();
  const name = $("#shopItemName").value.trim();
  const cost = Number($("#shopItemCost").value || 0);
  const rank = Number($("#shopItemRank").value || 1);
  const slots = Number($("#shopItemSlots").value || 0);
  const note = $("#shopItemNote").value.trim();
  const bonusType = $("#shopItemBonusType")?.value || "";
  const bonusValue = Number($("#shopItemBonusValue")?.value || 0);
  const bonuses = bonusType && bonusValue ? [{ type: bonusType, value: bonusValue }] : [];
  const capacity = inventoryCapacity(sheet);
  const nextUsed = usedInventorySlots(sheet) + slots;
  const message = $("#shopMessage");
  if (!name) {
    message.textContent = "Informe o nome do item.";
    return;
  }
  if (cost > Number(sheet.credits || 0)) {
    message.textContent = `créditos insuficientes: ${sheet.credits || 0}/${cost}`;
    return;
  }
  if (rank > Number(sheet.rank || 1)) {
    message.textContent = `rank insuficiente: item Rank ${rank}`;
    return;
  }
  if (nextUsed > capacity) {
    message.textContent = `slots insuficientes: ${nextUsed}/${capacity}`;
    return;
  }
  sheet.credits = Number(sheet.credits || 0) - cost;
  sheet.inventoryItems.push({ id: Date.now() + Math.random(), name, price: cost, rank, slots, note, bonuses, type: "item", category: "Manual" });
  $("#shopItemName").value = "";
  $("#shopItemNote").value = "";
  $("#shopItemBonusType").value = "";
  $("#shopItemBonusValue").value = "0";
  message.textContent = "";
  render();
  save();
}

function shopItemStatus(item, sheet = activeSheet()) {
  const reasons = [];
  const price = Number(item.price || 0);
  const grade = Number(item.grade || 0);
  const ownedCount = (sheet.inventoryItems || []).filter((owned) => (owned.catalogId || owned.id) === item.id).length;
  if (price > Number(sheet.credits || 0)) reasons.push(`créditos insuficientes: ${sheet.credits || 0}/${price}`);
  if (grade > 0 && grade > Number(sheet.rank || 1)) reasons.push(`Rank insuficiente para Grau ${grade}`);
  if (Number(item.stock || 0) <= 0) reasons.push("sem estoque");
  if (Number(item.limit || 0) > 0 && ownedCount >= Number(item.limit || 0)) reasons.push(`limite por jogador atingido: ${ownedCount}/${item.limit}`);
  const capacity = inventoryCapacity(sheet);
  const nextUsed = usedInventorySlots(sheet) + Number(item.slots || 0);
  if (item.type !== "mount" && item.type !== "vehicle" && item.type !== "service" && nextUsed > capacity) reasons.push(`slots insuficientes: ${nextUsed}/${capacity}`);
  return { canBuy: reasons.length === 0, reasons };
}

function craftStatus(guide, sheet = activeSheet()) {
  const owned = profNames(sheet);
  const matched = (guide.requires || []).filter((prof) => owned.includes(prof.toLowerCase()));
  return {
    unlocked: matched.length > 0,
    matched,
    missing: (guide.requires || []).filter((prof) => !owned.includes(prof.toLowerCase())),
  };
}

function buyCatalogItem(itemId) {
  const sheet = activeSheet();
  const item = (DATA.shopItems || []).find((entry) => entry.id === itemId || entry.name === itemId);
  if (!item) return;
  const status = shopItemStatus(item, sheet);
  if (!status.canBuy) return;
  sheet.credits = Number(sheet.credits || 0) - Number(item.price || 0);
  sheet.inventoryItems.push({ ...item, catalogId: item.id, id: Date.now() + Math.random() });
  render();
  save();
}

function renderShopCatalog() {
  const query = $("#shopSearch").value.trim().toLowerCase();
  const category = $("#shopCategoryFilter").value;
  const type = $("#shopTypeFilter").value;
  const afford = $("#shopAffordFilter").value;
  const items = (DATA.shopItems || []).filter((item) => {
    const status = shopItemStatus(item);
    const haystack = `${item.name} ${item.category} ${item.type} ${item.detail}`.toLowerCase();
    const affordOk = !afford || (afford === "can" && status.canBuy) || (afford === "blocked" && !status.canBuy);
    return (!query || haystack.includes(query)) &&
      (!category || item.category === category) &&
      (!type || item.type === type) &&
      affordOk;
  });
  $("#shopCount").textContent = `${items.length} item(ns) no catálogo`;
  $("#shopCatalog").innerHTML = items.map((item) => {
    const status = shopItemStatus(item);
    return `
      <article class="card ${status.canBuy ? "" : "blocked"}">
        <h3>${escapeHtml(item.name)}</h3>
        <div class="meta">
          <span class="pill">${escapeHtml(item.category)}</span>
          <span class="pill">${escapeHtml(item.price)} C</span>
          <span class="pill">${escapeHtml(item.slots ?? 0)} slot(s)</span>
          ${item.grade ? `<span class="pill">Grau ${escapeHtml(item.grade)}</span>` : ""}
          <span class="pill">Estoque ${escapeHtml(item.stock ?? "-")}</span>
          ${item.limit ? `<span class="pill">Limite ${escapeHtml(item.limit)}</span>` : ""}
          <span class="pill">${escapeHtml(item.type)}</span>
        </div>
        <p>${escapeHtml(item.detail || "Item listado no PDF.")}</p>
        ${status.reasons.length ? `<div class="reason">${escapeHtml(status.reasons.join("; "))}</div>` : ""}
        <button data-buy-catalog="${escapeHtml(item.id)}" ${status.canBuy ? "" : "disabled"}>Comprar</button>
      </article>
    `;
  }).join("");
  $$("[data-buy-catalog]").forEach((button) => button.addEventListener("click", () => buyCatalogItem(button.dataset.buyCatalog)));
}

function renderCraftGuides() {
  const query = $("#craftSearch").value.trim().toLowerCase();
  const filter = $("#craftFilter").value;
  const sheet = activeSheet();
  const guides = (DATA.craftGuides || []).filter((guide) => {
    const status = craftStatus(guide, sheet);
    const haystack = `${guide.title} ${guide.category} ${(guide.requires || []).join(" ")} ${guide.summary}`.toLowerCase();
    return (!query || haystack.includes(query)) &&
      (!filter || (filter === "unlocked" && status.unlocked) || (filter === "locked" && !status.unlocked));
  });
  const unlocked = (DATA.craftGuides || []).filter((guide) => craftStatus(guide, sheet).unlocked).length;
  $("#craftSummary").textContent = `${unlocked}/${(DATA.craftGuides || []).length} guia(s) liberado(s) pela ficha ativa`;
  $("#craftGuides").innerHTML = guides.map((guide) => {
    const status = craftStatus(guide, sheet);
    return `
      <article class="card ${status.unlocked ? "" : "blocked"}">
        <h3>${escapeHtml(guide.title)}</h3>
        <div class="meta">
          <span class="pill">${escapeHtml(guide.category)}</span>
          <span class="pill ${status.unlocked ? "good" : "bad"}">${status.unlocked ? "Liberado" : "Bloqueado"}</span>
        </div>
        <p>${escapeHtml(guide.summary)}</p>
        <div class="${status.unlocked ? "" : "reason"}">
          ${status.unlocked ? `Liberado por: ${escapeHtml(status.matched.join(", "))}` : `Precisa de: ${escapeHtml((guide.requires || []).join(", "))}`}
        </div>
        <button data-detail-type="craftGuide" data-detail-id="${escapeHtml(guide.id)}" ${status.unlocked ? "" : "disabled"}>Ler guia</button>
      </article>
    `;
  }).join("");
}

function renderBestiary() {
  const query = $("#bestiarySearch").value.trim().toLowerCase();
  const filter = $("#bestiaryFilter").value;
  const creatures = (DATA.bestiary || []).filter((creature) => {
    const haystack = `${creature.name} ${creature.danger} ${creature.size} ${creature.logistics} ${creature.text}`.toLowerCase();
    const flagOk = !filter || Boolean(creature.flags?.[filter]);
    return (!query || haystack.includes(query)) && flagOk;
  });
  $("#bestiaryCount").textContent = `${creatures.length} criatura(s) encontrada(s)`;
  $("#bestiaryCatalog").innerHTML = creatures.map((creature) => `
    <article class="card">
      <h3>${escapeHtml(creature.name)}</h3>
      <div class="meta">
        ${creature.danger ? `<span class="pill">${escapeHtml(creature.danger)}</span>` : ""}
        ${creature.size ? `<span class="pill">${escapeHtml(creature.size)}</span>` : ""}
        ${creature.vitality ? `<span class="pill">${escapeHtml(creature.vitality)}</span>` : ""}
        ${creature.flags?.mountable ? `<span class="pill good">Montável</span>` : ""}
        ${creature.flags?.domesticable ? `<span class="pill good">Domesticável</span>` : ""}
        ${creature.flags?.traction ? `<span class="pill">Tração</span>` : ""}
        ${creature.flags?.cargo ? `<span class="pill">Carga</span>` : ""}
        ${creature.flags?.notMountable ? `<span class="pill bad">Não montável</span>` : ""}
      </div>
      <p>${escapeHtml(creature.logistics || creature.text || "Criatura do bestiário.")}</p>
      <button data-detail-type="creature" data-detail-id="${escapeHtml(creature.name)}">Ver detalhes</button>
    </article>
  `).join("");
}

function renderStructuredInventory() {
  const sheet = activeSheet();
  const groups = [
    ["Equipados", (item) => Boolean(item.equipped)],
    ["Itens na Mochila", (item) => !item.equipped && !["mount", "vehicle", "service"].includes(item.type)],
    ["Animais, Pets e Montarias", (item) => item.type === "mount"],
    ["Veiculos", (item) => item.type === "vehicle"],
    ["Servicos e Outros", (item) => item.type === "service"],
  ];
  $("#structuredInventory").innerHTML = sheet.inventoryItems.length ? groups.map(([title, predicate]) => {
    const entries = sheet.inventoryItems.filter(predicate);
    if (!entries.length) return "";
    return `
      <div class="asset-group">
        <h3>${title}</h3>
        ${entries.map((item) => `
          <div class="picked-item">
            <div>
              <strong>${escapeHtml(item.name)}</strong>
              <p>${escapeHtml(itemDetailText(item))}</p>
              ${Number(item.slots || 0) > 0 && !["mount", "vehicle", "service"].includes(item.type) ? `
                <div class="item-controls">
                  ${!item.equipped ? `
                    <button data-move-item="${escapeHtml(item.id)}" data-dx="-1" data-dy="0">&lt;</button>
                    <button data-move-item="${escapeHtml(item.id)}" data-dx="1" data-dy="0">&gt;</button>
                    <button data-move-item="${escapeHtml(item.id)}" data-dx="0" data-dy="-1">^</button>
                    <button data-move-item="${escapeHtml(item.id)}" data-dx="0" data-dy="1">v</button>
                    <button data-rotate-item="${escapeHtml(item.id)}">Girar</button>
                    <button data-flip-item="${escapeHtml(item.id)}">Flipar</button>
                  ` : ""}
                  ${itemEquipButtons(item)}
                </div>
              ` : ""}
            </div>
            <span class="pill">${escapeHtml(item.equipped ? (EQUIP_SLOTS.find((slot) => slot.id === item.equipped)?.label || "Equipado") : (item.type || "item"))}</span>
            <button data-remove-item="${escapeHtml(item.id)}">Remover</button>
          </div>
        `).join("")}
      </div>
    `;
  }).join("") : `<p class="muted">Nenhum bem comprado.</p>`;
  $$("[data-remove-item]").forEach((button) => {
    button.addEventListener("click", () => {
      activeSheet().inventoryItems = activeSheet().inventoryItems.filter((item) => String(item.id) !== String(button.dataset.removeItem));
      render();
      save();
    });
  });
  $$("[data-move-item]").forEach((button) => {
    button.addEventListener("click", () => moveInventoryItem(button.dataset.moveItem, Number(button.dataset.dx), Number(button.dataset.dy)));
  });
  $$("[data-rotate-item]").forEach((button) => {
    button.addEventListener("click", () => rotateInventoryItem(button.dataset.rotateItem));
  });
  $$("[data-flip-item]").forEach((button) => {
    button.addEventListener("click", () => flipInventoryItem(button.dataset.flipItem));
  });
  $$("[data-shape-item]").forEach((button) => {
    button.addEventListener("click", () => cycleInventoryShape(button.dataset.shapeItem));
  });
  $$("[data-equip-item]").forEach((button) => {
    button.addEventListener("click", () => equipInventoryItem(button.dataset.equipItem, button.dataset.equipSlot));
  });
  $$("[data-unequip-item]").forEach((button) => {
    button.addEventListener("click", () => unequipInventoryItem(button.dataset.unequipItem));
  });
  $$("[data-backpack-item]").forEach((button) => {
    button.addEventListener("click", () => setBackpackState(button.dataset.backpackItem, button.dataset.inBackpack === "true"));
  });
}

function exportSheets() {
  const blob = new Blob([JSON.stringify(app, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "fichas-titanide.json";
  a.click();
  URL.revokeObjectURL(a.href);
}

function importSheets(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const incoming = JSON.parse(reader.result);
    if (incoming.sheets) {
      app = incoming;
      app.sheets = app.sheets.map((sheet) => normalizeSheet(sheet, sheet.name));
    } else {
      const sheet = normalizeSheet(incoming, incoming.name || "Importada");
      app.sheets.push(sheet);
      app.activeId = sheet.id;
    }
    render();
    save();
  };
  reader.readAsText(file);
}

function render() {
  clampVitals(activeSheet());
  renderSheetPicker();
  renderFields();
  renderAttributes();
  renderRace();
  renderDerived();
  renderRelic();
  renderProficiencies();
  renderKnownSpells();
  renderSpellCatalog();
  renderReference();
  renderInventory();
  renderShopCatalog();
  renderCraftGuides();
  renderBestiary();
  renderStructuredInventory();
}

load();
bindBasics();
render();
