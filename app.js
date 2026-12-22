/* =========================================================
   Meu Caixa — App 100% Client-Side (HTML + CSS + JS puro)
   Ícones SVG estilo Lucide | Persistência em localStorage
   ========================================================= */

const STORAGE_KEY = "meu_caixa_v1_data";
const THEME_KEY = "meu_caixa_v1_theme";
const PRIVACY_KEY = "meu_caixa_v1_privacy";
const LAST_BACKUP_KEY = "meu_caixa_v1_last_backup";
const BACKUP_DISMISS_KEY = "meu_caixa_v1_backup_dismiss";

/* ---------- Biblioteca de Ícones SVG ---------- */
const ICONS = {
  "wallet": '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  "shopping-cart": '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  "fuel": '<line x1="3" x2="15" y1="22" y2="22"/><line x1="4" x2="14" y1="9" y2="9"/><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"/><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5"/>',
  "heart-pulse": '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  "pill": '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>',
  "home": '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  "zap": '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  "droplet": '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
  "wifi": '<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
  "smartphone": '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
  "utensils": '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  "coffee": '<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',
  "baby": '<path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/>',
  "paw-print": '<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/>',
  "graduation-cap": '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  "book-open": '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  "dumbbell": '<path d="M14.4 14.4 9.6 9.6"/><path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z"/><path d="m21.5 21.5-1.4-1.4"/><path d="M3.9 3.9 2.5 2.5"/><path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z"/>',
  "car": '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  "bus": '<path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/>',
  "wrench": '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  "plane": '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  "gamepad-2": '<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>',
  "tv": '<rect width="20" height="15" x="2" y="7" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/>',
  "repeat": '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  "scissors": '<circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/>',
  "sparkles": '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
  "shopping-bag": '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  "credit-card": '<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>',
  "landmark": '<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
  "shield-check": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  "piggy-bank": '<path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z"/><path d="M2 9v1c0 1.1.9 2 2 2h1"/><path d="M16 11h.01"/>',
  "trending-up": '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
  "briefcase": '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
  "gift": '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
  "heart": '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  "layout-dashboard": '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
  "clock": '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  "file-text": '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  "copy": '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  "plus": '<path d="M5 12h14"/><path d="M12 5v14"/>',
  "sliders": '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
  "chevron-left": '<path d="m15 18-6-6 6-6"/>',
  "chevron-right": '<path d="m9 18 6-6-6-6"/>',
  "eye": '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  "eye-off": '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
  "palette": '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
  "x": '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  "check": '<path d="M20 6 9 17l-5-5"/>',
  "trash": '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  "edit": '<path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/>',
  "download": '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
  "upload": '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
  "file-spreadsheet": '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M8 13h2"/><path d="M14 13h2"/><path d="M8 17h2"/><path d="M14 17h2"/>'
};

const PICKER_ICONS = [
  "shopping-cart", "utensils", "coffee", "fuel", "car", "bus", "wrench",
  "home", "zap", "droplet", "wifi", "smartphone", "tv", "repeat",
  "heart-pulse", "pill", "dumbbell", "scissors", "baby", "paw-print",
  "graduation-cap", "book-open", "plane", "gamepad-2", "shopping-bag", "gift",
  "sparkles", "credit-card", "landmark", "shield-check", "piggy-bank", "trending-up",
  "briefcase", "wallet", "heart"
];

const DONUT_COLORS = ["#38bdf8", "#10b981", "#f59e0b", "#f43f5e", "#a855f7", "#06b6d4", "#ec4899"];

function svgIcon(name, size = 18) {
  const path = ICONS[name] || ICONS["wallet"];
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

/* ---------- Utilitários ---------- */
const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
let privacyMode = localStorage.getItem(PRIVACY_KEY) === "true";
let currentEnvHistoryText = "";

function fmtMoney(v, forceShow = false) {
  if (privacyMode && !forceShow) return "R$ •••••";
  return brl.format(Number(v) || 0);
}

function fmtDateBR(datetime = "") {
  const [datePart, timePart] = datetime.split("T");
  if (!datePart || !datePart.includes("-")) return datetime || "--";
  const [y, m, d] = datePart.split("-");
  return `${d}/${m}/${y}${timePart ? ` ${timePart.slice(0, 5)}` : ""}`;
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function nowMonthKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function shiftMonthKey(key, delta) {
  const [y, m] = key.split("-").map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function formatMonthLabel(key) {
  const [y, m] = key.split("-").map(Number);
  const d = new Date(y, m - 1, 1);
  return d.toLocaleDateString("pt-BR", { month: "short", year: "numeric" }).replace(".", "");
}

function nowDatetimeLocal() {
  const d = new Date();
  const pad = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showToast(msg) {
  const container = document.getElementById("toast-container");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

/* ---------- Cálculo Tabela Price ---------- */
function calcPriceLoan(principal, monthlyRatePct, installments) {
  const P = Number(principal) || 0;
  const n = Math.max(1, parseInt(installments, 10) || 1);
  const i = (Number(monthlyRatePct) || 0) / 100;

  let pmt = 0;
  if (i === 0) {
    pmt = P / n;
  } else {
    const factor = Math.pow(1 + i, n);
    pmt = P * ((i * factor) / (factor - 1));
  }
  pmt = Math.round(pmt * 100) / 100;
  const total = Math.round(pmt * n * 100) / 100;
  const interest = Math.max(0, Math.round((total - P) * 100) / 100);
  return { pmt, total, interest, n };
}

/* ---------- Estado Inicial Limpo ---------- */
function createEmptyData() {
  const mKey = nowMonthKey();
  return {
    months: {
      [mKey]: { categories: [], incomes: [], transactions: [] }
    },
    caixinhas: [],
    pendingLoans: []
  };
}

/* ---------- Estado Global ---------- */
let state = loadState();
let currentMonth = nowMonthKey();
let currentTab = "painel";
let extratoFilterType = "todos";
let launchType = "despesa";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.months) {
        if (!Array.isArray(parsed.caixinhas)) parsed.caixinhas = [];
        if (!Array.isArray(parsed.pendingLoans)) parsed.pendingLoans = [];
        return parsed;
      }
    }
  } catch (e) {
    console.warn("Erro ao ler localStorage:", e);
  }
  const seed = createEmptyData();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
  return seed;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getMonthData(key = currentMonth) {
  return state.months[key] || null;
}

function ensureMonthData(key = currentMonth) {
  if (!state.months[key]) {
    state.months[key] = { categories: [], incomes: [], transactions: [] };
  }
  return state.months[key];
}

function injectPendingLoans(monthKey) {
  if (!state.pendingLoans || !state.pendingLoans.length) return;
  const mData = ensureMonthData(monthKey);
  const remaining = [];
  for (const item of state.pendingLoans) {
    if (item.startMonth === monthKey) {
      mData.categories.push({ ...item.category });
    } else {
      remaining.push(item);
    }
  }
  state.pendingLoans = remaining;
}

/* ---------- Alerta de Backup (15 dias) ---------- */
function checkBackupReminder() {
  const banner = document.getElementById("backup-alert");
  if (!banner) return;

  const dismissed = Number(localStorage.getItem(BACKUP_DISMISS_KEY) || 0);
  if (Date.now() - dismissed < 3 * 24 * 60 * 60 * 1000) {
    banner.classList.add("hidden");
    return;
  }

  const totalTx = Object.values(state.months).reduce((sum, m) => sum + (m.transactions?.length || 0), 0);
  if (totalTx < 5) {
    banner.classList.add("hidden");
    return;
  }

  const lastBackup = Number(localStorage.getItem(LAST_BACKUP_KEY) || 0);
  const daysSince = lastBackup ? (Date.now() - lastBackup) / (1000 * 60 * 60 * 24) : 999;
  banner.classList.toggle("hidden", daysSince < 15);
}

/* ---------- Cálculos do Mês ---------- */
function computeMonthMetrics(mData) {
  if (!mData) {
    return {
      rendaPlan: 0, rendaReal: 0,
      despesaPlan: 0, despesaReal: 0,
      rawDespesaReal: 0, caixinhaNet: 0,
      saldoPlan: 0, saldoReal: 0,
      spentByCat: {}, receivedByInc: {}
    };
  }

  const spentByCat = {};
  const receivedByInc = {};
  let despesaReal = 0;
  let rendaReal = 0;
  let caixinhaOut = 0;
  let loanIncomePlan = 0;

  for (const tx of mData.transactions) {
    const val = Number(tx.amount) || 0;
    if (tx.type === "despesa") {
      despesaReal += val;
      if (tx.categoryId) {
        spentByCat[tx.categoryId] = (spentByCat[tx.categoryId] || 0) + val;
      }
    } else if (tx.type === "receita") {
      rendaReal += val;
      if (tx.categoryId) {
        receivedByInc[tx.categoryId] = (receivedByInc[tx.categoryId] || 0) + val;
      }
    } else if (tx.type === "caixinha") {
      if (tx.op === "resgatar") {
        rendaReal += val;
        if (tx.isLoanDisbursement || (tx.desc || "").startsWith("Empréstimo cofrinho")) {
          loanIncomePlan += val;
        }
      } else {
        caixinhaOut += val;
        if (tx.loanCatId) {
          spentByCat[tx.loanCatId] = (spentByCat[tx.loanCatId] || 0) + val;
        } else if (tx.investCatId) {
          spentByCat[tx.investCatId] = (spentByCat[tx.investCatId] || 0) + val;
        } else {
          const linkedInv = mData.categories.find(
            c => c.kind === "investimento" && c.caixinhaId === tx.categoryId
          );
          if (linkedInv) {
            spentByCat[linkedInv.id] = (spentByCat[linkedInv.id] || 0) + val;
          }
        }
      }
    }
  }

  const rendaPlan = mData.incomes.reduce((acc, i) => acc + (Number(i.planned) || 0), 0) + loanIncomePlan;
  const despesaPlan = mData.categories.reduce((acc, c) => acc + (Number(c.planned) || 0), 0);
  const totalOutReal = despesaReal + caixinhaOut;

  return {
    rendaPlan,
    rendaReal,
    despesaPlan,
    despesaReal: totalOutReal,
    rawDespesaReal: despesaReal,
    caixinhaNet: caixinhaOut,
    saldoPlan: rendaPlan - despesaPlan,
    saldoReal: rendaReal - totalOutReal,
    spentByCat,
    receivedByInc
  };
}

/* ---------- Renderização Principal ---------- */
function renderAll() {
  document.getElementById("current-month-label").textContent = formatMonthLabel(currentMonth);
  updatePrivacyIcon();
  checkBackupReminder();
  renderPainel();
  renderExtrato();
  renderRendasECaixinhas();
}

function updatePrivacyIcon() {
  const btn = document.getElementById("btn-privacy");
  if (!btn) return;
  btn.innerHTML = svgIcon(privacyMode ? "eye-off" : "eye", 18);
  btn.title = privacyMode ? "Mostrar valores" : "Ocultar valores";
  btn.setAttribute("aria-pressed", String(privacyMode));
}

function togglePrivacy() {
  privacyMode = !privacyMode;
  localStorage.setItem(PRIVACY_KEY, String(privacyMode));
  renderAll();
  showToast(privacyMode ? "Valores ocultados." : "Valores visíveis.");
}

function renderPainel() {
  const mData = getMonthData();
  const emptyBanner = document.getElementById("empty-month-banner");
  emptyBanner.classList.toggle("hidden", !!mData);

  const metrics = computeMonthMetrics(mData);

  document.getElementById("kpi-saldo-real").textContent = fmtMoney(metrics.saldoReal);
  document.getElementById("kpi-renda-real").textContent = fmtMoney(metrics.rendaReal);
  document.getElementById("kpi-despesa-real").textContent = fmtMoney(metrics.despesaReal);

  const realBadge = document.getElementById("kpi-real-badge");
  if (metrics.saldoReal < 0) {
    realBadge.textContent = "Negativo";
    realBadge.className = "kpi-badge kpi-badge-danger";
  } else {
    realBadge.textContent = "Sobrando";
    realBadge.className = "kpi-badge";
  }

  document.getElementById("kpi-saldo-planejado").textContent = fmtMoney(metrics.saldoPlan);
  document.getElementById("kpi-renda-plan").textContent = fmtMoney(metrics.rendaPlan);
  document.getElementById("kpi-despesa-plan").textContent = fmtMoney(metrics.despesaPlan);

  const pct = metrics.despesaPlan > 0 ? Math.round((metrics.despesaReal / metrics.despesaPlan) * 100) : 0;
  document.getElementById("summary-pct").textContent = `${pct}%`;
  const fill = document.getElementById("summary-progress-fill");
  fill.style.width = `${Math.min(100, pct)}%`;
  fill.className = `progress-fill ${pct >= 100 ? "over" : pct >= 75 ? "warn" : ""}`;
  document.getElementById("summary-spent-text").textContent = `${fmtMoney(metrics.despesaReal)} gastos/aportados`;
  const diffPlan = metrics.despesaPlan - metrics.despesaReal;
  document.getElementById("summary-left-text").textContent =
    diffPlan >= 0 ? `Restam ${fmtMoney(diffPlan)} do planejado` : `Estourou ${fmtMoney(Math.abs(diffPlan))}`;

  const cats = mData ? mData.categories : [];
  renderEnvelopes(cats.filter(c => c.kind === "envelope"), metrics.spentByCat);
  renderInvestimentos(cats.filter(c => c.kind === "investimento"), metrics.spentByCat);
  renderBills("list-fixas", cats.filter(c => c.kind === "fixa"), metrics.spentByCat, false);
  renderBills("list-parcelas", cats.filter(c => c.kind === "parcela"), metrics.spentByCat, true);
  renderAnalyticsDonut(mData, metrics.spentByCat);
}

function renderEnvelopes(envelopes, spentByCat) {
  const el = document.getElementById("list-envelopes");
  if (!envelopes.length) {
    el.innerHTML = `<div class="empty-state">Nenhum envelope neste mês. Clique em "+ Novo envelope" para criar.</div>`;
    return;
  }

  const prevData = getMonthData(shiftMonthKey(currentMonth, -1));
  const prevMetrics = prevData ? computeMonthMetrics(prevData) : null;

  el.innerHTML = envelopes.map(cat => {
    const spent = spentByCat[cat.id] || 0;
    const planned = Number(cat.planned) || 0;
    const avail = planned - spent;
    const pct = planned > 0 ? Math.round((spent / planned) * 100) : (spent > 0 ? 100 : 0);
    const stateCls = pct >= 100 || avail < 0 ? "over" : pct >= 75 ? "warn" : "";

    let compareHtml = "";
    if (prevData && prevMetrics) {
      const prevCat = prevData.categories.find(c => c.kind === "envelope" && c.name.toLowerCase() === cat.name.toLowerCase());
      const prevSpent = prevCat ? (prevMetrics.spentByCat[prevCat.id] || 0) : 0;
      if (prevSpent > 0 && spent > 0) {
        const diffPct = Math.round(((spent - prevSpent) / prevSpent) * 100);
        if (diffPct !== 0) {
          const cls = diffPct < 0 ? "better" : "worse";
          const arrow = diffPct < 0 ? "↓" : "↑";
          compareHtml = `<div class="env-compare ${cls}">${arrow} ${Math.abs(diffPct)}% vs mês anterior</div>`;
        }
      }
    }

    return `
      <article class="envelope-card">
        <div class="env-top">
          <div class="env-title-wrap">
            <div class="cat-icon-box">${svgIcon(cat.icon, 18)}</div>
            <div style="min-width:0">
              <div class="env-name">${escapeHtml(cat.name)}</div>
              <div class="env-planned tabular">Meta: ${fmtMoney(planned)}</div>
              ${compareHtml}
            </div>
          </div>
          <button class="icon-btn" onclick="openCategoryModal('envelope', '${cat.id}')" title="Editar envelope" aria-label="Editar ${escapeHtml(cat.name)}">
            ${svgIcon("edit", 16)}
          </button>
        </div>

        <div class="env-available-row">
          <span class="env-available-label">${avail >= 0 ? "Disponível" : "Estourou"}</span>
          <span class="env-available-value tabular ${stateCls}">${fmtMoney(Math.abs(avail))}</span>
        </div>

        <div class="progress-track">
          <div class="progress-fill ${stateCls}" style="width: ${Math.min(100, pct)}%"></div>
        </div>

        <div class="env-footer">
          <span class="tabular">Gasto: <strong>${fmtMoney(spent)}</strong> (${pct}%)</span>
          <div style="display:flex;gap:6px">
            <button class="btn btn-sm btn-outline" onclick="openEnvelopeHistory('${cat.id}')" title="Ver histórico de débitos">
              ${svgIcon("file-text", 14)} Extrato
            </button>
            <button class="btn btn-sm btn-primary" onclick="openLaunchModal('despesa', '${cat.id}')">
              ${svgIcon("plus", 14)} Lançar
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

/* ---------- Banner de Histórico do Envelope + Copiar WhatsApp ---------- */
function openEnvelopeHistory(catId) {
  const mData = getMonthData();
  if (!mData) return;
  const cat = mData.categories.find(c => c.id === catId);
  if (!cat) return;

  const txs = mData.transactions
    .filter(t => t.type === "despesa" && t.categoryId === catId)
    .sort((a, b) => (a.datetime || "").localeCompare(b.datetime || ""));

  const planned = Number(cat.planned) || 0;
  const spent = txs.reduce((s, t) => s + (Number(t.amount) || 0), 0);
  const avail = planned - spent;
  const monthLabel = formatMonthLabel(currentMonth);

  document.getElementById("modal-env-hist-title").textContent = `Extrato • ${cat.name}`;

  const rowsHtml = txs.length
    ? txs.map(tx => `
        <div class="env-history-row">
          <div>
            <strong>${escapeHtml(tx.desc || "Débito")}</strong>
            <small>${fmtDateBR(tx.datetime)}</small>
          </div>
          <strong class="tabular" style="color:var(--danger,#ef4444)">- ${brl.format(tx.amount)}</strong>
        </div>
      `).join("")
    : `<div class="empty-state" style="padding:16px">Nenhum débito lançado neste envelope ainda.</div>`;

  document.getElementById("env-history-content").innerHTML = `
    <div class="env-history-head">
      <div style="display:flex;align-items:center;gap:10px">
        <div class="cat-icon-box">${svgIcon(cat.icon, 18)}</div>
        <div>
          <strong>${escapeHtml(cat.name)}</strong>
          <div style="font-size:0.75rem;color:var(--text-muted,#94a3b8)">Meu Caixa • ${monthLabel}</div>
        </div>
      </div>
      <span class="parcela-tag">${txs.length} lançamento(s)</span>
    </div>
    <div class="env-history-stats">
      <div class="env-stat-box"><span>Meta</span><strong class="tabular">${brl.format(planned)}</strong></div>
      <div class="env-stat-box"><span>Gasto</span><strong class="tabular">${brl.format(spent)}</strong></div>
      <div class="env-stat-box"><span>${avail >= 0 ? "Disponível" : "Estourou"}</span><strong class="tabular">${brl.format(Math.abs(avail))}</strong></div>
    </div>
    <div class="env-history-list">${rowsHtml}</div>
  `;

  // Monta o texto pronto para WhatsApp
  const lines = [
    `📌 *Extrato — ${cat.name} (${monthLabel})*`,
    `Meta: ${brl.format(planned)} | Gasto: ${brl.format(spent)} | ${avail >= 0 ? "Disponível" : "Estourou"}: ${brl.format(Math.abs(avail))}`,
    ``
  ];
  if (txs.length) {
    txs.forEach(tx => {
      lines.push(`• ${fmtDateBR(tx.datetime)} — ${tx.desc || "Débito"}: *-${brl.format(tx.amount)}*`);
    });
  } else {
    lines.push(`Nenhum débito registrado.`);
  }
  currentEnvHistoryText = lines.join("\n");

  openModal("modal-envelope-history");
}

async function copyEnvelopeHistory() {
  if (!currentEnvHistoryText) return;
  try {
    await navigator.clipboard.writeText(currentEnvHistoryText);
    showToast("Extrato copiado! Agora é só colar no WhatsApp.");
  } catch {
    const ta = document.createElement("textarea");
    ta.value = currentEnvHistoryText;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    showToast("Extrato copiado! Agora é só colar no WhatsApp.");
  }
}

/* ---------- Exportação em PDF (Extrato do Mês sem Cofrinho / Extrato do Cofrinho) ---------- */
function exportExtratoPDF() {
  const mData = getMonthData();
  if (!mData) {
    showToast("Não há dados neste mês para exportar.");
    return;
  }

  // Exclui movimentações de cofrinho/caixinha conforme solicitado
  const txs = mData.transactions
    .filter(t => t.type !== "caixinha")
    .sort((a, b) => (a.datetime || "").localeCompare(b.datetime || ""));

  if (!txs.length) {
    showToast("Não há receitas ou despesas neste mês para exportar.");
    return;
  }

  const totalIn = txs.filter(t => t.type === "receita").reduce((s, t) => s + (Number(t.amount) || 0), 0);
  const totalOut = txs.filter(t => t.type === "despesa").reduce((s, t) => s + (Number(t.amount) || 0), 0);
  const saldo = totalIn - totalOut;
  const monthLabel = formatMonthLabel(currentMonth);

  const rows = txs.map(tx => {
    const isPos = tx.type === "receita";
    return `
      <tr>
        <td>${fmtDateBR(tx.datetime)}</td>
        <td>${isPos ? "Entrada" : "Saída"}</td>
        <td>${escapeHtml(resolveEntityName(mData, tx))}</td>
        <td>${escapeHtml(tx.desc || "-")}</td>
        <td class="num ${isPos ? "pdf-pos" : "pdf-neg"}">${isPos ? "+" : "-"} ${brl.format(tx.amount)}</td>
      </tr>
    `;
  }).join("");

  document.getElementById("print-report").innerHTML = `
    <div class="pdf-header">
      <div>
        <h1>Meu Caixa — Extrato Mensal</h1>
        <p>Referência: ${monthLabel} (Entradas e Saídas • Sem movimentações de Cofrinho)</p>
      </div>
      <p>Gerado em ${fmtDateBR(nowDatetimeLocal())}</p>
    </div>
    <div class="pdf-summary">
      <div class="pdf-summary-box"><span>Total Entradas</span><strong class="pdf-pos">${brl.format(totalIn)}</strong></div>
      <div class="pdf-summary-box"><span>Total Saídas</span><strong class="pdf-neg">${brl.format(totalOut)}</strong></div>
      <div class="pdf-summary-box"><span>Saldo do Extrato</span><strong>${brl.format(saldo)}</strong></div>
    </div>
    <table class="pdf-table">
      <thead>
        <tr>
          <th>Data/Hora</th>
          <th>Tipo</th>
          <th>Categoria</th>
          <th>Descrição</th>
          <th class="num">Valor</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;

  window.print();
}

function exportCaixinhasPDF() {
  // Reúne todas as movimentações de cofrinho de todos os meses
  const allCxTxs = [];
  for (const [mKey, mData] of Object.entries(state.months)) {
    for (const tx of (mData.transactions || [])) {
      if (tx.type === "caixinha") {
        allCxTxs.push({ ...tx, monthKey: mKey });
      }
    }
  }
  allCxTxs.sort((a, b) => (a.datetime || "").localeCompare(b.datetime || ""));

  if (!allCxTxs.length && !state.caixinhas.length) {
    showToast("Não há movimentações de cofrinho para exportar.");
    return;
  }

  const totalAportes = allCxTxs.filter(t => t.op !== "resgatar").reduce((s, t) => s + (Number(t.amount) || 0), 0);
  const totalResgates = allCxTxs.filter(t => t.op === "resgatar").reduce((s, t) => s + (Number(t.amount) || 0), 0);
  const totalAtual = state.caixinhas.reduce((s, c) => s + (Number(c.balance) || 0), 0);

  const rows = allCxTxs.length
    ? allCxTxs.map(tx => {
        const isResgate = tx.op === "resgatar";
        const cxName = state.caixinhas.find(c => c.id === tx.categoryId)?.name || "Caixinha";
        return `
          <tr>
            <td>${fmtDateBR(tx.datetime)}</td>
            <td>${isResgate ? "Retirada" : "Aporte"}</td>
            <td>${escapeHtml(cxName)}</td>
            <td>${escapeHtml(tx.desc || "-")}</td>
            <td class="num ${isResgate ? "pdf-neg" : "pdf-pos"}">${isResgate ? "-" : "+"} ${brl.format(tx.amount)}</td>
          </tr>
        `;
      }).join("")
    : `<tr><td colspan="5">Nenhuma movimentação registrada ainda.</td></tr>`;

  document.getElementById("print-report").innerHTML = `
    <div class="pdf-header">
      <div>
        <h1>Meu Caixa — Extrato do Cofrinho</h1>
        <p>Histórico completo de Aportes, Retiradas e Devoluções de Empréstimo</p>
      </div>
      <p>Gerado em ${fmtDateBR(nowDatetimeLocal())}</p>
    </div>
    <div class="pdf-summary">
      <div class="pdf-summary-box"><span>Total Aportado</span><strong class="pdf-pos">${brl.format(totalAportes)}</strong></div>
      <div class="pdf-summary-box"><span>Total Retirado</span><strong class="pdf-neg">${brl.format(totalResgates)}</strong></div>
      <div class="pdf-summary-box"><span>Saldo Atual Guardado</span><strong>${brl.format(totalAtual)}</strong></div>
    </div>
    <table class="pdf-table">
      <thead>
        <tr>
          <th>Data/Hora</th>
          <th>Operação</th>
          <th>Caixinha</th>
          <th>Descrição</th>
          <th class="num">Valor</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;

  window.print();
}

function renderInvestimentos(items, spentByCat) {
  const el = document.getElementById("list-investimentos");
  if (!items.length) {
    el.innerHTML = `<div class="empty-state" style="border:none">Nenhum aporte mensal planejado. Clique em "+ Novo aporte" para reservar um valor do salário para o cofrinho.</div>`;
    return;
  }

  el.innerHTML = items.map(cat => {
    const invested = spentByCat[cat.id] || 0;
    const planned = Number(cat.planned) || 0;
    const isDone = invested >= planned && planned > 0;
    const cx = state.caixinhas.find(c => c.id === cat.caixinhaId);
    const cxTag = cx ? `<span class="parcela-tag">→ ${escapeHtml(cx.name)}</span>` : "";

    return `
      <div class="bill-row">
        <div class="bill-left">
          <div class="cat-icon-box">${svgIcon(cat.icon || "piggy-bank", 18)}</div>
          <div class="bill-info">
            <div class="bill-name">${escapeHtml(cat.name)} ${cxTag}</div>
            <div class="bill-meta tabular">
              Meta mensal: <strong>${fmtMoney(planned)}</strong>
              ${invested > 0 ? ` • Aportado: <strong>${fmtMoney(invested)}</strong>` : ""}
            </div>
          </div>
        </div>
        <div class="bill-right">
          ${isDone
            ? `<span class="status-pill status-paid">${svgIcon("check", 13)} Aportado</span>`
            : `<button class="btn btn-sm btn-outline" onclick="partialInvest('${cat.id}')" title="Aportar valor parcial">Parcial</button>
               <button class="btn btn-sm btn-primary" onclick="quickInvest('${cat.id}')">${svgIcon("piggy-bank", 14)} Aportar</button>`
          }
          <button class="icon-btn" onclick="openCategoryModal('investimento', '${cat.id}')" title="Editar aporte">
            ${svgIcon("edit", 16)}
          </button>
        </div>
      </div>
    `;
  }).join("");
}

function getDueBadge(dueDay, isPaid) {
  if (!dueDay || isPaid) return "";
  const day = parseInt(dueDay, 10);
  if (!day || day < 1 || day > 31) return "";

  const today = new Date();
  const curKey = nowMonthKey();
  if (currentMonth === curKey) {
    const todayDay = today.getDate();
    if (day === todayDay) return `<span class="due-tag due-today">Vence hoje</span>`;
    if (day < todayDay) return `<span class="due-tag due-overdue">Atrasada (dia ${day})</span>`;
  } else if (currentMonth < curKey) {
    return `<span class="due-tag due-overdue">Atrasada (dia ${day})</span>`;
  }
  return `<span class="due-tag">Dia ${day}</span>`;
}

function renderBills(containerId, items, spentByCat, isParcela) {
  const el = document.getElementById(containerId);
  if (!items.length) {
    el.innerHTML = `<div class="empty-state" style="border:none">Nenhum item cadastrado neste mês.</div>`;
    return;
  }

  const sorted = [...items].sort((a, b) => (Number(a.dueDay) || 99) - (Number(b.dueDay) || 99));

  el.innerHTML = sorted.map(cat => {
    const spent = spentByCat[cat.id] || 0;
    const planned = Number(cat.planned) || 0;
    const isPaid = spent >= planned && planned > 0;
    const parcelaBadge = isParcela && cat.parcelaAtual && cat.parcelaTotal
      ? `<span class="parcela-tag tabular">${cat.parcelaAtual}/${cat.parcelaTotal}</span>`
      : "";
    const loanCx = cat.isLoan && cat.caixinhaId
      ? state.caixinhas.find(c => c.id === cat.caixinhaId)
      : null;
    const loanTag = loanCx ? `<span class="parcela-tag">→ ${escapeHtml(loanCx.name)}</span>` : "";
    const dueTag = getDueBadge(cat.dueDay, isPaid);

    const canSettleLoan = cat.isLoan && !isPaid && (Number(cat.parcelaAtual) || 1) < (Number(cat.parcelaTotal) || 1);

    return `
      <div class="bill-row">
        <div class="bill-left">
          <div class="cat-icon-box">${svgIcon(cat.icon, 18)}</div>
          <div class="bill-info">
            <div class="bill-name">${escapeHtml(cat.name)} ${parcelaBadge} ${loanTag} ${dueTag}</div>
            <div class="bill-meta tabular">
              Planejado: <strong>${fmtMoney(planned)}</strong>
              ${spent > 0 ? ` • Pago: <strong>${fmtMoney(spent)}</strong>` : ""}
            </div>
          </div>
        </div>
        <div class="bill-right">
          ${canSettleLoan
            ? `<button class="btn btn-sm btn-outline" onclick="settleLoanEarly('${cat.id}')" title="Quitar todas as parcelas restantes">Quitar</button>`
            : ""
          }
          ${isPaid
            ? `<span class="status-pill status-paid">${svgIcon("check", 13)} Pago</span>`
            : `${!cat.isLoan ? `<button class="btn btn-sm btn-outline" onclick="openLaunchModal('despesa', '${cat.id}')" title="Pagar valor parcial">Parcial</button>` : ""}
               <button class="btn btn-sm btn-primary" onclick="quickPayBill('${cat.id}')">${svgIcon("check", 14)} Pagar</button>`
          }
          <button class="icon-btn" onclick="openCategoryModal('${cat.kind}', '${cat.id}')" title="Editar">
            ${svgIcon("edit", 16)}
          </button>
        </div>
      </div>
    `;
  }).join("");
}

function renderAnalyticsDonut(mData, spentByCat) {
  const block = document.getElementById("analytics-block");
  const container = document.getElementById("analytics-donut");
  if (!mData) {
    block.classList.add("hidden");
    return;
  }

  const entries = mData.categories
    .map(c => ({ name: c.name, val: spentByCat[c.id] || 0 }))
    .filter(e => e.val > 0)
    .sort((a, b) => b.val - a.val);

  if (!entries.length) {
    block.classList.add("hidden");
    return;
  }

  block.classList.remove("hidden");
  const total = entries.reduce((s, e) => s + e.val, 0);

  const top = entries.slice(0, 5);
  if (entries.length > 5) {
    const othersVal = entries.slice(5).reduce((s, e) => s + e.val, 0);
    top.push({ name: "Outros", val: othersVal });
  }

  const r = 56;
  const circ = 2 * Math.PI * r;
  let offset = 0;

  const circles = top.map((item, idx) => {
    const frac = item.val / total;
    const dash = frac * circ;
    const color = DONUT_COLORS[idx % DONUT_COLORS.length];
    const seg = `<circle cx="74" cy="74" r="${r}" fill="none" stroke="${color}" stroke-width="18" stroke-dasharray="${dash} ${circ - dash}" stroke-dashoffset="${-offset}" transform="rotate(-90 74 74)"/>`;
    offset += dash;
    return seg;
  }).join("");

  const legend = top.map((item, idx) => {
    const pct = Math.round((item.val / total) * 100);
    const color = DONUT_COLORS[idx % DONUT_COLORS.length];
    return `
      <div class="donut-legend-item">
        <div class="donut-legend-left">
          <span class="donut-dot" style="background:${color}"></span>
          <span>${escapeHtml(item.name)}</span>
        </div>
        <strong class="tabular">${fmtMoney(item.val)} (${pct}%)</strong>
      </div>
    `;
  }).join("");

  container.innerHTML = `
    <svg class="donut-svg" viewBox="0 0 148 148" aria-label="Gráfico de gastos">
      <circle cx="74" cy="74" r="${r}" fill="none" stroke="rgba(148,163,184,0.15)" stroke-width="18"/>
      ${circles}
      <text x="74" y="70" text-anchor="middle" fill="currentColor" font-size="11" opacity="0.7">Total</text>
      <text x="74" y="88" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">${privacyMode ? "••••" : brl.format(total)}</text>
    </svg>
    <div class="donut-legend">${legend}</div>
  `;
}

function renderExtrato() {
  const mData = getMonthData();
  const catSelect = document.getElementById("extrato-filter-cat");
  const prevCatVal = catSelect.value;

  const allCats = [
    ...(mData ? mData.categories.filter(c => c.kind !== "investimento").map(c => ({ id: c.id, name: c.name })) : []),
    ...(mData ? mData.incomes.map(i => ({ id: i.id, name: `Renda: ${i.name}` })) : []),
    ...state.caixinhas.map(cx => ({ id: cx.id, name: `Caixinha: ${cx.name}` }))
  ];

  catSelect.innerHTML = `<option value="todas">Todas as categorias</option>` +
    allCats.map(c => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join("");
  if ([...catSelect.options].some(o => o.value === prevCatVal)) {
    catSelect.value = prevCatVal;
  }

  const timeline = document.getElementById("extrato-timeline");
  if (!mData || !mData.transactions.length) {
    timeline.innerHTML = `<div class="empty-state">Nenhum lançamento registrado neste mês ainda.</div>`;
    return;
  }

  const search = document.getElementById("extrato-search").value.trim().toLowerCase();
  const selectedCat = catSelect.value;

  const filtered = mData.transactions
    .filter(tx => extratoFilterType === "todos" || tx.type === extratoFilterType)
    .filter(tx => selectedCat === "todas" || tx.categoryId === selectedCat)
    .filter(tx => {
      if (!search) return true;
      const catName = resolveEntityName(mData, tx).toLowerCase();
      return (tx.desc || "").toLowerCase().includes(search) || catName.includes(search);
    })
    .sort((a, b) => (b.datetime || "").localeCompare(a.datetime || ""));

  if (!filtered.length) {
    timeline.innerHTML = `<div class="empty-state">Nenhum lançamento encontrado com esses filtros.</div>`;
    return;
  }

  const groups = {};
  for (const tx of filtered) {
    const dayKey = (tx.datetime || "").slice(0, 10) || "Sem data";
    if (!groups[dayKey]) groups[dayKey] = [];
    groups[dayKey].push(tx);
  }

  const todayStr = nowDatetimeLocal().slice(0, 10);
  const yestDate = new Date();
  yestDate.setDate(yestDate.getDate() - 1);
  const yestStr = `${yestDate.getFullYear()}-${String(yestDate.getMonth() + 1).padStart(2, "0")}-${String(yestDate.getDate()).padStart(2, "0")}`;

  timeline.innerHTML = Object.entries(groups).map(([day, list]) => {
    let dayLabel = day;
    if (day === todayStr) dayLabel = "Hoje";
    else if (day === yestStr) dayLabel = "Ontem";
    else if (day.includes("-")) {
      const [y, m, d] = day.split("-").map(Number);
      dayLabel = new Date(y, m - 1, d).toLocaleDateString("pt-BR", { day: "2-digit", month: "long" });
    }

    const dayExpenseTotal = list
      .filter(t => t.type === "despesa")
      .reduce((s, t) => s + (Number(t.amount) || 0), 0);

    const rows = list.map(tx => {
      const time = (tx.datetime || "").slice(11, 16) || "--:--";
      const entityName = resolveEntityName(mData, tx);
      const icon = resolveEntityIcon(mData, tx);
      const sign = tx.type === "receita" || (tx.type === "caixinha" && tx.op === "resgatar") ? "+" : "-";
      const subText = tx.desc ? `${escapeHtml(tx.desc)} • ${time}` : time;

      return `
        <div class="bill-row">
          <div class="bill-left">
            <div class="cat-icon-box">${svgIcon(icon, 18)}</div>
            <div class="bill-info">
              <div class="bill-name">${escapeHtml(entityName)}</div>
              <div class="bill-meta">${subText}</div>
            </div>
          </div>
          <div class="bill-right">
            <span class="tx-amount tabular ${tx.type}">${sign} ${fmtMoney(tx.amount)}</span>
            ${!tx.isRollover ? `
              <button class="icon-btn" onclick="openEditTransaction('${tx.id}')" title="Editar lançamento" aria-label="Editar lançamento">
                ${svgIcon("edit", 15)}
              </button>
            ` : ""}
            <button class="icon-btn" onclick="deleteTransaction('${tx.id}')" title="Excluir lançamento" aria-label="Excluir lançamento">
              ${svgIcon("trash", 15)}
            </button>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="timeline-day">
        <div class="timeline-day-head">
          <span>${dayLabel}</span>
          ${dayExpenseTotal > 0 ? `<span class="tabular">Gasto no dia: ${fmtMoney(dayExpenseTotal)}</span>` : ""}
        </div>
        <div class="bills-list">${rows}</div>
      </div>
    `;
  }).join("");
}

function renderRendasECaixinhas() {
  const mData = getMonthData();
  const metrics = computeMonthMetrics(mData);

  const rendasEl = document.getElementById("list-rendas");
  const incomes = mData ? mData.incomes : [];
  if (!incomes.length) {
    rendasEl.innerHTML = `<div class="empty-state" style="border:none">Nenhuma fonte de renda neste mês.</div>`;
  } else {
    rendasEl.innerHTML = incomes.map(inc => {
      const rec = metrics.receivedByInc[inc.id] || 0;
      const plan = Number(inc.planned) || 0;
      const done = rec >= plan && plan > 0;
      return `
        <div class="bill-row">
          <div class="bill-left">
            <div class="cat-icon-box">${svgIcon(inc.icon || "briefcase", 18)}</div>
            <div class="bill-info">
              <div class="bill-name">${escapeHtml(inc.name)}</div>
              <div class="bill-meta tabular">Previsto: <strong>${fmtMoney(plan)}</strong> • Recebido: <strong>${fmtMoney(rec)}</strong></div>
            </div>
          </div>
          <div class="bill-right">
            ${done
              ? `<span class="status-pill status-paid">${svgIcon("check", 13)} Recebido</span>`
              : `<button class="btn btn-sm btn-primary" onclick="quickReceiveIncome('${inc.id}')">${svgIcon("plus", 14)} Receber</button>`
            }
            <button class="icon-btn" onclick="openCategoryModal('renda', '${inc.id}')" title="Editar fonte">
              ${svgIcon("edit", 16)}
            </button>
          </div>
        </div>
      `;
    }).join("");
  }

  const totalCx = state.caixinhas.reduce((s, c) => s + (Number(c.balance) || 0), 0);
  document.getElementById("caixinhas-total-value").textContent = fmtMoney(totalCx);

  const cxEl = document.getElementById("list-caixinhas");
  if (!state.caixinhas.length) {
    cxEl.innerHTML = `<div class="empty-state">Crie sua primeira caixinha para separar sua reserva.</div>`;
  } else {
    cxEl.innerHTML = state.caixinhas.map(cx => {
      const bal = Number(cx.balance) || 0;
      const goal = Number(cx.goal) || 0;
      const pct = goal > 0 ? Math.min(100, Math.round((bal / goal) * 100)) : 0;

      return `
        <article class="envelope-card">
          <div class="env-top">
            <div class="env-title-wrap">
              <div class="cat-icon-box">${svgIcon("piggy-bank", 18)}</div>
              <div style="min-width:0">
                <div class="env-name">${escapeHtml(cx.name)}</div>
                <div class="env-planned tabular">${goal > 0 ? `Meta: ${fmtMoney(goal)} (${pct}%)` : "Sem meta definida"}</div>
              </div>
            </div>
            <button class="icon-btn" onclick="openCaixinhaModal('${cx.id}')" title="Editar caixinha">
              ${svgIcon("edit", 16)}
            </button>
          </div>
          <div class="env-available-row">
            <span class="env-available-label">Guardado</span>
            <span class="env-available-value tabular">${fmtMoney(bal)}</span>
          </div>
          ${goal > 0 ? `<div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>` : ""}
          <div class="env-actions">
            <button class="btn btn-sm btn-primary" style="flex:1" onclick="openLaunchModal('caixinha', '${cx.id}')">+ Movimentar</button>
            <button class="btn btn-sm btn-outline" style="flex:1" onclick="openLoanModal('${cx.id}')">Empréstimo</button>
          </div>
        </article>
      `;
    }).join("");
  }
}

function resolveEntityName(mData, tx) {
  if (tx.isRollover) return "Saldo do mês anterior";
  if (tx.type === "despesa") {
    return mData.categories.find(c => c.id === tx.categoryId)?.name || "Despesa";
  }
  if (tx.type === "receita") {
    return mData.incomes.find(i => i.id === tx.categoryId)?.name || "Receita";
  }
  const cxName = state.caixinhas.find(c => c.id === tx.categoryId)?.name || "Caixinha";
  return `${tx.op === "resgatar" ? "Resgate" : "Aporte"} • ${cxName}`;
}

function resolveEntityIcon(mData, tx) {
  if (tx.isRollover) return "repeat";
  if (tx.type === "despesa") {
    return mData.categories.find(c => c.id === tx.categoryId)?.icon || "wallet";
  }
  if (tx.type === "receita") {
    return mData.incomes.find(i => i.id === tx.categoryId)?.icon || "briefcase";
  }
  return "piggy-bank";
}

/* ---------- Ações Rápidas ---------- */
function quickPayBill(catId) {
  const mData = ensureMonthData();
  const cat = mData.categories.find(c => c.id === catId);
  if (!cat) return;
  const metrics = computeMonthMetrics(mData);
  const remaining = Math.max(0, (Number(cat.planned) || 0) - (metrics.spentByCat[catId] || 0));
  const amount = remaining > 0 ? remaining : Number(cat.planned) || 0;
  if (amount <= 0) return;

  if (cat.isLoan && cat.caixinhaId) {
    const cx = state.caixinhas.find(c => c.id === cat.caixinhaId);
    if (cx) {
      cx.balance = Math.round(((Number(cx.balance) || 0) + amount) * 100) / 100;
      mData.transactions.push({
        id: uid(),
        type: "caixinha",
        op: "guardar",
        categoryId: cx.id,
        loanCatId: cat.id,
        amount,
        desc: `Parcela ${cat.parcelaAtual}/${cat.parcelaTotal} • Empréstimo`,
        datetime: nowDatetimeLocal()
      });
      saveState();
      renderAll();
      showToast(`Parcela paga e devolvida para "${cx.name}"!`);
      return;
    }
  }

  mData.transactions.push({
    id: uid(),
    type: "despesa",
    categoryId: catId,
    amount,
    desc: cat.kind === "parcela" && cat.parcelaAtual ? `Parcela ${cat.parcelaAtual}/${cat.parcelaTotal}` : "Pago",
    datetime: nowDatetimeLocal()
  });
  saveState();
  renderAll();
  showToast(`${cat.name} marcado como pago!`);
}

function settleLoanEarly(catId) {
  const mData = ensureMonthData();
  const cat = mData.categories.find(c => c.id === catId);
  if (!cat || !cat.isLoan) return;

  const atual = Number(cat.parcelaAtual) || 1;
  const total = Number(cat.parcelaTotal) || 1;
  const remainingCount = Math.max(1, total - atual + 1);
  const metrics = computeMonthMetrics(mData);
  const alreadyPaid = metrics.spentByCat[catId] || 0;
  const totalToPay = Math.max(0, Math.round((remainingCount * (Number(cat.planned) || 0) - alreadyPaid) * 100) / 100);

  if (!confirm(`Deseja quitar as ${remainingCount} parcela(s) restante(s) agora por ${brl.format(totalToPay)}?\nO valor voltará direto para a sua caixinha.`)) {
    return;
  }

  const cx = state.caixinhas.find(c => c.id === cat.caixinhaId);
  if (cx) {
    cx.balance = Math.round(((Number(cx.balance) || 0) + totalToPay) * 100) / 100;
    mData.transactions.push({
      id: uid(),
      type: "caixinha",
      op: "guardar",
      categoryId: cx.id,
      loanCatId: cat.id,
      amount: totalToPay,
      desc: `Quitação antecipada (${remainingCount}x) • Empréstimo`,
      datetime: nowDatetimeLocal()
    });
  }

  cat.parcelaAtual = total;
  saveState();
  renderAll();
  showToast("Empréstimo quitado e devolvido para a caixinha!");
}

function quickInvest(catId, customAmount = null) {
  const mData = ensureMonthData();
  const cat = mData.categories.find(c => c.id === catId);
  if (!cat) return;

  let cx = state.caixinhas.find(c => c.id === cat.caixinhaId);
  if (!cx) {
    cx = { id: "cx_" + uid(), name: cat.name, balance: 0, goal: 0 };
    state.caixinhas.push(cx);
    cat.caixinhaId = cx.id;
  }

  const metrics = computeMonthMetrics(mData);
  const remaining = Math.max(0, (Number(cat.planned) || 0) - (metrics.spentByCat[catId] || 0));
  const amount = customAmount !== null ? customAmount : (remaining > 0 ? remaining : Number(cat.planned) || 0);
  if (amount <= 0) return;

  cx.balance = Math.round(((Number(cx.balance) || 0) + amount) * 100) / 100;

  mData.transactions.push({
    id: uid(),
    type: "caixinha",
    op: "guardar",
    categoryId: cx.id,
    investCatId: cat.id,
    amount,
    desc: `Aporte mensal (${cat.name})`,
    datetime: nowDatetimeLocal()
  });

  saveState();
  renderAll();
  showToast(`Aporte de ${fmtMoney(amount, true)} creditado em "${cx.name}"!`);
}

function partialInvest(catId) {
  const raw = prompt("Qual valor parcial deseja aportar agora? (Ex: 150.00)");
  if (!raw) return;
  const val = parseFloat(raw.replace(",", "."));
  if (!val || val <= 0) {
    showToast("Valor inválido.");
    return;
  }
  quickInvest(catId, Math.round(val * 100) / 100);
}

function quickReceiveIncome(incId) {
  const mData = ensureMonthData();
  const inc = mData.incomes.find(i => i.id === incId);
  if (!inc) return;
  const metrics = computeMonthMetrics(mData);
  const remaining = Math.max(0, (Number(inc.planned) || 0) - (metrics.receivedByInc[incId] || 0));
  if (remaining <= 0) {
    openLaunchModal("receita", incId);
    return;
  }

  mData.transactions.push({
    id: uid(),
    type: "receita",
    categoryId: incId,
    amount: remaining,
    desc: "Recebimento",
    datetime: nowDatetimeLocal()
  });
  saveState();
  renderAll();
  showToast(`Receita "${inc.name}" registrada!`);
}

function deleteTransaction(txId) {
  const mData = getMonthData();
  if (!mData) return;
  const idx = mData.transactions.findIndex(t => t.id === txId);
  if (idx === -1) return;
  const tx = mData.transactions[idx];

  if (tx.type === "caixinha") {
    const cx = state.caixinhas.find(c => c.id === tx.categoryId);
    if (cx) {
      cx.balance = Math.round((Number(cx.balance) + (tx.op === "resgatar" ? Number(tx.amount) : -Number(tx.amount))) * 100) / 100;
      if (cx.balance < 0) cx.balance = 0;
    }
  }

  mData.transactions.splice(idx, 1);
  saveState();
  renderAll();
  showToast("Lançamento removido.");
}

/* ---------- Virada de Mês Inteligente (com Rollover) ---------- */
function copyFromPreviousMonth() {
  const prevKey = shiftMonthKey(currentMonth, -1);
  let source = state.months[prevKey];
  if (!source) {
    const keys = Object.keys(state.months).sort();
    if (keys.length) source = state.months[keys[keys.length - 1]];
  }
  if (!source) {
    ensureMonthData(currentMonth);
    injectPendingLoans(currentMonth);
    saveState();
    renderAll();
    return;
  }

  const nextCategories = [];
  let finishedCount = 0;

  for (const cat of source.categories) {
    if (cat.kind === "parcela") {
      const atual = Number(cat.parcelaAtual) || 1;
      const total = Number(cat.parcelaTotal) || 1;
      if (atual >= total) {
        finishedCount++;
        continue;
      }
      nextCategories.push({ ...cat, parcelaAtual: atual + 1 });
    } else {
      nextCategories.push({ ...cat });
    }
  }

  const nextTransactions = [];
  const doRollover = document.getElementById("chk-rollover-balance")?.checked;
  if (doRollover) {
    const prevMetrics = computeMonthMetrics(source);
    const prevSaldo = Math.round(prevMetrics.saldoReal * 100) / 100;
    if (prevSaldo !== 0) {
      nextTransactions.push({
        id: uid(),
        type: prevSaldo > 0 ? "receita" : "despesa",
        isRollover: true,
        categoryId: "",
        amount: Math.abs(prevSaldo),
        desc: prevSaldo > 0 ? "Sobra do mês anterior" : "Saldo negativo do mês anterior",
        datetime: `${currentMonth}-01T00:01`
      });
    }
  }

  state.months[currentMonth] = {
    categories: nextCategories,
    incomes: source.incomes.map(i => ({ ...i })),
    transactions: nextTransactions
  };

  injectPendingLoans(currentMonth);
  saveState();
  renderAll();
  const extra = finishedCount > 0 ? ` (${finishedCount} parcela(s) quitada(s)!)` : "";
  showToast(`Mês iniciado com sucesso!${extra}`);
}

/* ---------- Modal: Autoempréstimo do Cofrinho ---------- */
function openLoanModal(cxId) {
  const cx = state.caixinhas.find(c => c.id === cxId);
  if (!cx) return;
  const bal = Number(cx.balance) || 0;
  if (bal <= 0) {
    showToast("Essa caixinha não tem saldo disponível para empréstimo.");
    return;
  }

  document.getElementById("loan-cx-id").value = cx.id;
  document.getElementById("loan-cx-info").innerHTML =
    `Origem: <strong>${escapeHtml(cx.name)}</strong> • Disponível: <strong>${fmtMoney(bal, true)}</strong>`;

  const amountInput = document.getElementById("loan-amount");
  amountInput.value = "";
  amountInput.max = bal;
  document.getElementById("loan-installments").value = 5;
  document.getElementById("loan-rate").value = "2";
  document.getElementById("loan-start").value = "next";

  updateLoanPreview();
  openModal("modal-loan");
  setTimeout(() => amountInput.focus(), 60);
}

function updateLoanPreview() {
  const preview = document.getElementById("loan-preview");
  const cxId = document.getElementById("loan-cx-id").value;
  const cx = state.caixinhas.find(c => c.id === cxId);
  const amount = parseFloat(document.getElementById("loan-amount").value) || 0;
  const installments = parseInt(document.getElementById("loan-installments").value, 10) || 1;
  const rate = parseFloat(document.getElementById("loan-rate").value) || 0;

  if (!cx || amount <= 0) {
    preview.classList.add("hidden");
    return;
  }

  const bal = Number(cx.balance) || 0;
  preview.classList.remove("hidden", "over");

  if (amount > bal) {
    preview.classList.add("over");
    preview.innerHTML = `Valor maior que o saldo da caixinha (${fmtMoney(bal, true)}).`;
    return;
  }

  const sim = calcPriceLoan(amount, rate, installments);
  preview.innerHTML =
    `<strong>${sim.n}x de ${fmtMoney(sim.pmt, true)}</strong> (Tabela Price • ${rate}% a.m.)<br>` +
    `Total que volta pro cofrinho: <strong>${fmtMoney(sim.total, true)}</strong> ` +
    `(juros pra você: <strong>+${fmtMoney(sim.interest, true)}</strong>)`;
}

document.getElementById("form-loan").addEventListener("submit", e => {
  e.preventDefault();
  const cxId = document.getElementById("loan-cx-id").value;
  const cx = state.caixinhas.find(c => c.id === cxId);
  const amount = parseFloat(document.getElementById("loan-amount").value) || 0;
  const installments = Math.max(1, parseInt(document.getElementById("loan-installments").value, 10) || 1);
  const rate = parseFloat(document.getElementById("loan-rate").value) || 0;
  const start = document.getElementById("loan-start").value;

  if (!cx || amount <= 0) return;
  if (amount > (Number(cx.balance) || 0)) {
    showToast("O valor do empréstimo não pode ultrapassar o saldo da caixinha.");
    return;
  }

  const sim = calcPriceLoan(amount, rate, installments);
  const mData = ensureMonthData(currentMonth);

  cx.balance = Math.max(0, Math.round(((Number(cx.balance) || 0) - amount) * 100) / 100);
  mData.transactions.push({
    id: uid(),
    type: "caixinha",
    op: "resgatar",
    isLoanDisbursement: true,
    categoryId: cx.id,
    amount,
    desc: `Empréstimo cofrinho (${sim.n}x • ${rate}% a.m.)`,
    datetime: nowDatetimeLocal()
  });

  const loanCat = {
    id: "cat_" + uid(),
    name: `Empréstimo • ${cx.name}`,
    kind: "parcela",
    planned: sim.pmt,
    icon: "piggy-bank",
    parcelaAtual: 1,
    parcelaTotal: sim.n,
    isLoan: true,
    caixinhaId: cx.id
  };

  if (start === "current") {
    mData.categories.push(loanCat);
  } else {
    const nextKey = shiftMonthKey(currentMonth, 1);
    if (state.months[nextKey]) {
      state.months[nextKey].categories.push(loanCat);
    } else {
      state.pendingLoans.push({ startMonth: nextKey, category: loanCat });
    }
  }

  saveState();
  closeModal("modal-loan");
  renderAll();
  showToast(`Empréstimo de ${fmtMoney(amount, true)} liberado em ${sim.n}x de ${fmtMoney(sim.pmt, true)}!`);
});

/* ---------- Modal: Lançamento Rápido & Edição ---------- */
function openLaunchModal(type = "despesa", preselectId = "") {
  ensureMonthData();
  launchType = type;
  document.getElementById("launch-edit-id").value = "";
  document.getElementById("modal-launch-title").textContent = "Novo lançamento";
  document.getElementById("btn-submit-launch").textContent = "Salvar lançamento";
  document.getElementById("launch-amount").value = "";
  document.getElementById("launch-desc").value = "";
  document.getElementById("launch-datetime").value = nowDatetimeLocal();

  updateLaunchTypeUI(preselectId);
  openModal("modal-launch");
  setTimeout(() => document.getElementById("launch-amount").focus(), 60);
}

function openEditTransaction(txId) {
  const mData = getMonthData();
  const tx = mData?.transactions.find(t => t.id === txId);
  if (!tx) return;

  launchType = tx.type;
  document.getElementById("launch-edit-id").value = tx.id;
  document.getElementById("modal-launch-title").textContent = "Editar lançamento";
  document.getElementById("btn-submit-launch").textContent = "Atualizar lançamento";
  document.getElementById("launch-amount").value = tx.amount;
  document.getElementById("launch-desc").value = tx.desc || "";
  document.getElementById("launch-datetime").value = tx.datetime || nowDatetimeLocal();

  updateLaunchTypeUI(tx.categoryId);
  if (tx.type === "caixinha") {
    document.getElementById("launch-caixinha-op").value = tx.op || "guardar";
  }

  openModal("modal-launch");
}

function updateLaunchTypeUI(preselectId = "") {
  document.querySelectorAll("#launch-type-group .seg-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.ltype === launchType);
  });

  const mData = ensureMonthData();
  const select = document.getElementById("launch-category");
  const label = document.getElementById("launch-category-label");
  const hint = document.getElementById("launch-amount-hint");
  const cxOpGroup = document.getElementById("launch-caixinha-op-group");

  if (launchType === "despesa") {
    label.textContent = "Categoria da despesa";
    hint.textContent = "Valor gasto no envelope, conta fixa ou parcela.";
    cxOpGroup.classList.add("hidden");
    const expenseCats = mData.categories.filter(c => c.kind !== "investimento");
    select.innerHTML = expenseCats.map(c =>
      `<option value="${c.id}">${escapeHtml(c.name)} (${fmtMoney(c.planned)})</option>`
    ).join("");
  } else if (launchType === "receita") {
    label.textContent = "Fonte de renda";
    hint.textContent = "Valor recebido (salário, extra, aluguel, etc.).";
    cxOpGroup.classList.add("hidden");
    select.innerHTML = mData.incomes.map(i =>
      `<option value="${i.id}">${escapeHtml(i.name)}</option>`
    ).join("");
  } else {
    label.textContent = "Caixinha";
    hint.textContent = "Valor que vai guardar ou resgatar da reserva.";
    cxOpGroup.classList.remove("hidden");
    select.innerHTML = state.caixinhas.map(c =>
      `<option value="${c.id}">${escapeHtml(c.name)} (Saldo: ${fmtMoney(c.balance)})</option>`
    ).join("");
  }

  if (preselectId && [...select.options].some(o => o.value === preselectId)) {
    select.value = preselectId;
  }
  updateLaunchPreview();
}

function updateLaunchPreview() {
  const preview = document.getElementById("launch-preview");
  if (launchType !== "despesa") {
    preview.classList.add("hidden");
    return;
  }
  const mData = getMonthData();
  const catId = document.getElementById("launch-category").value;
  const cat = mData?.categories.find(c => c.id === catId);
  if (!cat) {
    preview.classList.add("hidden");
    return;
  }
  const val = parseFloat(document.getElementById("launch-amount").value) || 0;
  const editId = document.getElementById("launch-edit-id").value;
  const metrics = computeMonthMetrics(mData);
  let currentSpent = metrics.spentByCat[catId] || 0;
  if (editId) {
    const oldTx = mData.transactions.find(t => t.id === editId);
    if (oldTx && oldTx.type === "despesa" && oldTx.categoryId === catId) {
      currentSpent -= Number(oldTx.amount) || 0;
    }
  }
  const afterAvail = (Number(cat.planned) || 0) - (currentSpent + val);

  preview.classList.remove("hidden", "over");
  if (afterAvail >= 0) {
    preview.innerHTML = `Após este lançamento, restam <strong>${fmtMoney(afterAvail)}</strong> disponíveis em <strong>${escapeHtml(cat.name)}</strong>.`;
  } else {
    preview.classList.add("over");
    preview.innerHTML = `Atenção: este lançamento ultrapassa a meta de <strong>${escapeHtml(cat.name)}</strong> em <strong>${fmtMoney(Math.abs(afterAvail))}</strong>.`;
  }
}

document.getElementById("form-launch").addEventListener("submit", e => {
  e.preventDefault();
  const editId = document.getElementById("launch-edit-id").value;
  const amount = parseFloat(document.getElementById("launch-amount").value);
  const categoryId = document.getElementById("launch-category").value;
  const desc = document.getElementById("launch-desc").value.trim();
  const datetime = document.getElementById("launch-datetime").value || nowDatetimeLocal();

  if (!amount || amount <= 0 || !categoryId) return;

  const mData = ensureMonthData();

  if (editId) {
    const oldTx = mData.transactions.find(t => t.id === editId);
    if (oldTx) {
      if (oldTx.type === "caixinha") {
        const oldCx = state.caixinhas.find(c => c.id === oldTx.categoryId);
        if (oldCx) {
          oldCx.balance = Math.max(0, Math.round((Number(oldCx.balance) + (oldTx.op === "resgatar" ? Number(oldTx.amount) : -Number(oldTx.amount))) * 100) / 100);
        }
      }
      oldTx.type = launchType;
      oldTx.categoryId = categoryId;
      oldTx.amount = amount;
      oldTx.desc = desc;
      oldTx.datetime = datetime;
      if (launchType === "caixinha") {
        const op = document.getElementById("launch-caixinha-op").value;
        oldTx.op = op;
        const cx = state.caixinhas.find(c => c.id === categoryId);
        if (cx) {
          cx.balance = Math.max(0, Math.round(((Number(cx.balance) || 0) + (op === "resgatar" ? -amount : amount)) * 100) / 100);
        }
      } else {
        delete oldTx.op;
      }
      saveState();
      closeModal("modal-launch");
      renderAll();
      showToast("Lançamento atualizado!");
      return;
    }
  }

  const tx = { id: uid(), type: launchType, categoryId, amount, desc, datetime };

  if (launchType === "caixinha") {
    const op = document.getElementById("launch-caixinha-op").value;
    tx.op = op;
    const cx = state.caixinhas.find(c => c.id === categoryId);
    if (cx) {
      cx.balance = Math.max(0, Math.round(((Number(cx.balance) || 0) + (op === "resgatar" ? -amount : amount)) * 100) / 100);
    }
  }

  mData.transactions.push(tx);
  saveState();
  closeModal("modal-launch");
  renderAll();
  showToast("Lançamento salvo em tempo real!");
});

/* ---------- Modal: Categoria / Investimento / Renda ---------- */
const CAT_FIELD_META = {
  envelope: {
    titleNew: "Novo envelope", titleEdit: "Editar envelope",
    nameLabel: "Nome do envelope", namePh: "Ex: Supermercado, Combustível, Lazer...",
    nameHint: "Para gastos variáveis que você faz várias vezes no mês.",
    planLabel: "Limite mensal (R$)", planPh: "Ex: 800,00",
    planHint: "Teto máximo que você quer gastar nesta categoria."
  },
  investimento: {
    titleNew: "Novo aporte mensal", titleEdit: "Editar aporte mensal",
    nameLabel: "Nome do aporte", namePh: "Ex: Reserva de emergência, Ações, Viagem...",
    nameHint: "Valor fixo do salário que você separa todo mês para guardar.",
    planLabel: "Meta de aporte no mês (R$)", planPh: "Ex: 500,00",
    planHint: "Desconta do orçamento e soma automaticamente na caixinha."
  },
  fixa: {
    titleNew: "Nova conta fixa", titleEdit: "Editar conta fixa",
    nameLabel: "Nome da conta", namePh: "Ex: Energia, Internet, Aluguel, Academia...",
    nameHint: "Contas recorrentes de pagamento único no mês.",
    planLabel: "Valor mensal (R$)", planPh: "Ex: 150,00",
    planHint: "Valor previsto para pagar esta conta."
  },
  parcela: {
    titleNew: "Nova parcela", titleEdit: "Editar parcela",
    nameLabel: "Descrição da compra parcelada", namePh: "Ex: Celular, Notebook, Seguro auto...",
    nameHint: "Avança automaticamente na virada do mês e some ao quitar.",
    planLabel: "Valor de cada parcela (R$)", planPh: "Ex: 220,00",
    planHint: "Informe apenas o valor mensal da parcela, não o total."
  },
  renda: {
    titleNew: "Nova fonte de renda", titleEdit: "Editar fonte de renda",
    nameLabel: "Nome da fonte de renda", namePh: "Ex: Salário, Aluguel recebido, Freela...",
    nameHint: "De onde vem o dinheiro que entra no seu mês.",
    planLabel: "Valor previsto no mês (R$)", planPh: "Ex: 3500,00",
    planHint: "Usado para calcular seu Saldo Planejado."
  }
};

function openCategoryModal(kind, editId = "") {
  const mData = ensureMonthData();
  document.getElementById("cat-id").value = editId;
  document.getElementById("cat-kind").value = kind;

  const meta = CAT_FIELD_META[kind] || CAT_FIELD_META.envelope;
  document.getElementById("modal-cat-title").textContent = editId ? meta.titleEdit : meta.titleNew;
  document.getElementById("cat-name-label").textContent = meta.nameLabel;
  document.getElementById("cat-name").placeholder = meta.namePh;
  document.getElementById("cat-name-hint").textContent = meta.nameHint;
  document.getElementById("cat-planned-label").textContent = meta.planLabel;
  document.getElementById("cat-planned").placeholder = meta.planPh;
  document.getElementById("cat-planned-hint").textContent = meta.planHint;

  document.getElementById("cat-parcela-fields").classList.toggle("hidden", kind !== "parcela");
  document.getElementById("cat-caixinha-field").classList.toggle("hidden", kind !== "investimento");
  document.getElementById("cat-due-field").classList.toggle("hidden", kind !== "fixa" && kind !== "parcela");

  let item = null;
  if (editId) {
    item = kind === "renda"
      ? mData.incomes.find(i => i.id === editId)
      : mData.categories.find(c => c.id === editId);
  }

  if (kind === "investimento") {
    const cxSelect = document.getElementById("cat-caixinha-id");
    cxSelect.innerHTML =
      `<option value="__new__">+ Criar nova caixinha com este nome</option>` +
      state.caixinhas.map(cx =>
        `<option value="${cx.id}">${escapeHtml(cx.name)} (Saldo: ${fmtMoney(cx.balance)})</option>`
      ).join("");
    if (item?.caixinhaId && state.caixinhas.some(c => c.id === item.caixinhaId)) {
      cxSelect.value = item.caixinhaId;
    } else if (!editId && state.caixinhas.length) {
      cxSelect.value = state.caixinhas[0].id;
    }
  }

  document.getElementById("cat-name").value = item ? item.name : "";
  document.getElementById("cat-planned").value = item ? item.planned : "";
  document.getElementById("cat-due-day").value = item?.dueDay || "";
  document.getElementById("cat-parcela-atual").value = item?.parcelaAtual || 1;
  document.getElementById("cat-parcela-total").value = item?.parcelaTotal || 6;

  const defaultIcon =
    kind === "renda" ? "briefcase" :
    kind === "parcela" ? "credit-card" :
    kind === "investimento" ? "piggy-bank" :
    kind === "fixa" ? "zap" :
    "shopping-cart";

  renderIconPicker(item?.icon || defaultIcon);

  document.getElementById("btn-delete-cat").classList.toggle("hidden", !editId);
  openModal("modal-category");
}

function renderIconPicker(selected) {
  const picker = document.getElementById("cat-icon-picker");
  document.getElementById("cat-icon").value = selected;
  picker.innerHTML = PICKER_ICONS.map(name => `
    <button type="button" class="icon-option ${name === selected ? "selected" : ""}" data-pick-icon="${name}" title="${name}">
      ${svgIcon(name, 18)}
    </button>
  `).join("");

  picker.querySelectorAll(".icon-option").forEach(btn => {
    btn.addEventListener("click", () => {
      picker.querySelectorAll(".icon-option").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      document.getElementById("cat-icon").value = btn.dataset.pickIcon;
    });
  });
}

document.getElementById("form-category").addEventListener("submit", e => {
  e.preventDefault();
  const id = document.getElementById("cat-id").value;
  const kind = document.getElementById("cat-kind").value;
  const name = document.getElementById("cat-name").value.trim();
  const planned = parseFloat(document.getElementById("cat-planned").value) || 0;
  const icon = document.getElementById("cat-icon").value || "wallet";

  if (!name) return;
  const mData = ensureMonthData();

  if (kind === "renda") {
    if (id) {
      const inc = mData.incomes.find(i => i.id === id);
      if (inc) Object.assign(inc, { name, planned, icon });
    } else {
      mData.incomes.push({ id: "inc_" + uid(), name, planned, icon });
    }
  } else {
    const payload = { name, kind, planned, icon };

    if (kind === "fixa" || kind === "parcela") {
      const due = parseInt(document.getElementById("cat-due-day").value, 10);
      payload.dueDay = (due >= 1 && due <= 31) ? due : null;
    }

    if (kind === "parcela") {
      payload.parcelaAtual = parseInt(document.getElementById("cat-parcela-atual").value, 10) || 1;
      payload.parcelaTotal = parseInt(document.getElementById("cat-parcela-total").value, 10) || 1;
    }

    if (kind === "investimento") {
      let cxId = document.getElementById("cat-caixinha-id").value;
      if (!cxId || cxId === "__new__") {
        const newCx = { id: "cx_" + uid(), name, balance: 0, goal: 0 };
        state.caixinhas.push(newCx);
        cxId = newCx.id;
      }
      payload.caixinhaId = cxId;
    }

    if (id) {
      const cat = mData.categories.find(c => c.id === id);
      if (cat) Object.assign(cat, payload);
    } else {
      mData.categories.push({ id: "cat_" + uid(), ...payload });
    }
  }

  saveState();
  closeModal("modal-category");
  renderAll();
  showToast("Salvo com sucesso!");
});

document.getElementById("btn-delete-cat").addEventListener("click", () => {
  const id = document.getElementById("cat-id").value;
  const kind = document.getElementById("cat-kind").value;
  const mData = getMonthData();
  if (!mData || !id) return;

  if (kind === "renda") {
    mData.incomes = mData.incomes.filter(i => i.id !== id);
  } else {
    mData.categories = mData.categories.filter(c => c.id !== id);
  }
  saveState();
  closeModal("modal-category");
  renderAll();
  showToast("Item removido.");
});

/* ---------- Modal: Caixinha ---------- */
function openCaixinhaModal(editId = "") {
  const cx = editId ? state.caixinhas.find(c => c.id === editId) : null;
  document.getElementById("cx-id").value = editId;
  document.getElementById("modal-caixinha-title").textContent = cx ? "Editar caixinha" : "Nova caixinha";
  document.getElementById("cx-name").value = cx ? cx.name : "";
  document.getElementById("cx-balance").value = cx ? cx.balance : 0;
  document.getElementById("cx-goal").value = cx && cx.goal ? cx.goal : "";
  document.getElementById("btn-delete-cx").classList.toggle("hidden", !cx);
  openModal("modal-caixinha");
}

document.getElementById("form-caixinha").addEventListener("submit", e => {
  e.preventDefault();
  const id = document.getElementById("cx-id").value;
  const name = document.getElementById("cx-name").value.trim();
  const balance = parseFloat(document.getElementById("cx-balance").value) || 0;
  const goal = parseFloat(document.getElementById("cx-goal").value) || 0;
  if (!name) return;

  if (id) {
    const cx = state.caixinhas.find(c => c.id === id);
    if (cx) Object.assign(cx, { name, balance, goal });
  } else {
    state.caixinhas.push({ id: "cx_" + uid(), name, balance, goal });
  }

  saveState();
  closeModal("modal-caixinha");
  renderAll();
  showToast("Caixinha salva!");
});

document.getElementById("btn-delete-cx").addEventListener("click", () => {
  const id = document.getElementById("cx-id").value;
  state.caixinhas = state.caixinhas.filter(c => c.id !== id);
  saveState();
  closeModal("modal-caixinha");
  renderAll();
  showToast("Caixinha removida.");
});

/* ---------- Exportar / Importar ---------- */
function exportJSON() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `meu-caixa-backup-${nowMonthKey()}.json`;
  a.click();
  URL.revokeObjectURL(url);
  localStorage.setItem(LAST_BACKUP_KEY, String(Date.now()));
  checkBackupReminder();
  showToast("Backup JSON baixado!");
}

function importJSON(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (!parsed || !parsed.months) throw new Error("Formato inválido");
      if (!Array.isArray(parsed.caixinhas)) parsed.caixinhas = [];
      if (!Array.isArray(parsed.pendingLoans)) parsed.pendingLoans = [];
      state = parsed;
      saveState();
      closeModal("modal-settings");
      renderAll();
      showToast("Backup restaurado com sucesso!");
    } catch {
      showToast("Arquivo JSON inválido.");
    }
  };
  reader.readAsText(file);
}

function exportMonthCSV() {
  const mData = getMonthData();
  if (!mData || !mData.transactions.length) {
    showToast("Não há lançamentos neste mês para exportar.");
    return;
  }
  const header = ["Data", "Hora", "Tipo", "Categoria", "Descrição", "Valor"];
  const lines = [header.join(";")];

  for (const tx of mData.transactions) {
    const [d, t] = (tx.datetime || " ").split("T");
    const catName = resolveEntityName(mData, tx).replace(/;/g, ",");
    const desc = (tx.desc || "").replace(/;/g, ",");
    const val = String(Number(tx.amount).toFixed(2)).replace(".", ",");
    lines.push([d, t || "", tx.type, catName, desc, val].join(";"));
  }

  const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `meu-caixa-${currentMonth}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("CSV exportado para Excel/Sheets!");
}

/* ---------- Temas, Modais & Navegação ---------- */
const THEMES = [
  { id: "neon", name: "Neon Retrô", desc: "Preto profundo e neon", meta: "#07070d", swatches: ["#07070d", "#38bdf8", "#facc15"] },
  { id: "mercado", name: "Mercado Esmeralda", desc: "Grade tech e ondas verdes", meta: "#07131a", swatches: ["#07131a", "#0f3d3e", "#2dd4bf"] },
  { id: "banco", name: "Banco Digital", desc: "Claro, limpo e moderno", meta: "#f4f6fa", swatches: ["#f4f6fa", "#ffffff", "#2563eb"] },
  { id: "executivo", name: "Executivo Dark", desc: "Grafite fosco e esmeralda", meta: "#111418", swatches: ["#111418", "#181c22", "#10b981"] },
  { id: "papel", name: "Minimalista Papel", desc: "Bege quente e terracota", meta: "#f6f1e9", swatches: ["#f6f1e9", "#fffdf9", "#c2410c"] }
];

function applyTheme(themeId) {
  const valid = THEMES.find(t => t.id === themeId) || THEMES[0];
  document.documentElement.setAttribute("data-theme", valid.id);
  localStorage.setItem(THEME_KEY, valid.id);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute("content", valid.meta);

  const btnTheme = document.getElementById("btn-theme");
  if (btnTheme) {
    btnTheme.innerHTML = svgIcon("palette", 18);
    btnTheme.title = `Tema: ${valid.name}`;
  }
  renderThemePicker(valid.id);
}

function renderThemePicker(activeId) {
  const grid = document.getElementById("theme-grid");
  if (!grid) return;
  grid.innerHTML = THEMES.map(t => `
    <button type="button" class="theme-option ${t.id === activeId ? "active" : ""}" data-select-theme="${t.id}">
      <div class="theme-swatches">
        ${t.swatches.map(c => `<span class="theme-swatch" style="background:${c}"></span>`).join("")}
      </div>
      <strong>${t.name}</strong>
      <span>${t.desc}</span>
    </button>
  `).join("");

  grid.querySelectorAll("[data-select-theme]").forEach(btn => {
    btn.addEventListener("click", () => {
      applyTheme(btn.dataset.selectTheme);
      closeModal("modal-themes");
      showToast(`Tema "${THEMES.find(x => x.id === btn.dataset.selectTheme)?.name}" ativado!`);
    });
  });
}

function openModal(id) {
  document.getElementById(id).classList.remove("hidden");
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

function setTab(tab) {
  currentTab = tab;
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(`view-${tab}`).classList.add("active");
  document.querySelectorAll(".nav-item[data-tab]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tab);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function initStaticIcons() {
  document.getElementById("btn-prev-month").innerHTML = svgIcon("chevron-left", 18);
  document.getElementById("btn-next-month").innerHTML = svgIcon("chevron-right", 18);
  document.getElementById("btn-settings").innerHTML = svgIcon("sliders", 18);
  const dismissBtn = document.getElementById("btn-dismiss-backup");
  if (dismissBtn) dismissBtn.innerHTML = svgIcon("x", 16);
  updatePrivacyIcon();

  document.querySelectorAll("[data-icon]").forEach(el => {
    const name = el.dataset.icon;
    const size = el.closest(".nav-fab") ? 24 : 20;
    el.innerHTML = svgIcon(name, size);
  });

  document.querySelectorAll(".modal-close").forEach(btn => {
    btn.innerHTML = svgIcon("x", 18);
  });
}

function bindEvents() {
  document.getElementById("btn-prev-month").addEventListener("click", () => {
    currentMonth = shiftMonthKey(currentMonth, -1);
    renderAll();
  });
  document.getElementById("btn-next-month").addEventListener("click", () => {
    currentMonth = shiftMonthKey(currentMonth, 1);
    renderAll();
  });

  document.getElementById("btn-quick-backup").addEventListener("click", exportJSON);
  document.getElementById("btn-dismiss-backup").addEventListener("click", () => {
    localStorage.setItem(BACKUP_DISMISS_KEY, String(Date.now()));
    checkBackupReminder();
  });

  document.getElementById("btn-copy-prev-month").addEventListener("click", copyFromPreviousMonth);
  document.getElementById("btn-start-blank-month").addEventListener("click", () => {
    ensureMonthData(currentMonth);
    injectPendingLoans(currentMonth);
    saveState();
    renderAll();
  });

  document.getElementById("btn-privacy").addEventListener("click", togglePrivacy);

  document.querySelectorAll(".nav-item[data-tab]").forEach(btn => {
    btn.addEventListener("click", () => setTab(btn.dataset.tab));
  });
  document.getElementById("btn-open-launch").addEventListener("click", () => openLaunchModal("despesa"));
  document.getElementById("btn-settings").addEventListener("click", () => openModal("modal-settings"));
  document.getElementById("btn-nav-settings").addEventListener("click", () => openModal("modal-settings"));

  document.getElementById("btn-theme").addEventListener("click", () => openModal("modal-themes"));

  document.querySelectorAll("[data-add-cat]").forEach(btn => {
    btn.addEventListener("click", () => openCategoryModal(btn.dataset.addCat));
  });
  document.getElementById("btn-add-renda").addEventListener("click", () => openCategoryModal("renda"));
  document.getElementById("btn-add-caixinha").addEventListener("click", () => openCaixinhaModal());

  // Novos botões: Copiar histórico do envelope + Exportar PDFs
  document.getElementById("btn-copy-env-history").addEventListener("click", copyEnvelopeHistory);
  document.getElementById("btn-export-pdf-extrato").addEventListener("click", exportExtratoPDF);
  document.getElementById("btn-export-pdf-caixinhas").addEventListener("click", exportCaixinhasPDF);

  document.querySelectorAll("#launch-type-group .seg-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      launchType = btn.dataset.ltype;
      updateLaunchTypeUI();
    });
  });
  document.getElementById("launch-amount").addEventListener("input", updateLaunchPreview);
  document.getElementById("launch-category").addEventListener("change", updateLaunchPreview);

  document.getElementById("loan-amount").addEventListener("input", updateLoanPreview);
  document.getElementById("loan-installments").addEventListener("input", updateLoanPreview);
  document.getElementById("loan-rate").addEventListener("change", updateLoanPreview);

  document.querySelectorAll("#extrato-type-chips .chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#extrato-type-chips .chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      extratoFilterType = chip.dataset.filterType;
      renderExtrato();
    });
  });
  document.getElementById("extrato-filter-cat").addEventListener("change", renderExtrato);
  document.getElementById("extrato-search").addEventListener("input", renderExtrato);

  document.getElementById("btn-export-json").addEventListener("click", exportJSON);
  document.getElementById("btn-export-csv").addEventListener("click", exportMonthCSV);
  document.getElementById("btn-export-csv-inline").addEventListener("click", exportMonthCSV);
  document.getElementById("input-import-json").addEventListener("change", e => {
    if (e.target.files[0]) importJSON(e.target.files[0]);
    e.target.value = "";
  });
  document.getElementById("btn-reset-demo").addEventListener("click", () => {
    if (confirm("Tem certeza que deseja apagar todos os dados salvos neste navegador?")) {
      state = createEmptyData();
      currentMonth = nowMonthKey();
      saveState();
      closeModal("modal-settings");
      renderAll();
      showToast("Todos os dados foram limpos.");
    }
  });

  document.querySelectorAll("[data-close-modal]").forEach(btn => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });
  document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
    backdrop.addEventListener("click", e => {
      if (e.target === backdrop) backdrop.classList.add("hidden");
    });
  });
}

/* ---------- Service Worker (Modo Offline) ---------- */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

/* ---------- Inicialização ---------- */
initStaticIcons();
const savedTheme = localStorage.getItem(THEME_KEY) || "neon";
applyTheme(savedTheme);
bindEvents();
renderAll();