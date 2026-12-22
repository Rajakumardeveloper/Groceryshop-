/* ============================================================
   SR SONS SUPER MART — CUSTOMER APP LOGIC
============================================================ */

const DEFAULT_CONFIG = {
  name: "SR SONS SUPER MART",
  whatsapp: "919931647755",
  lat: 28.62349,
  lng: 77.29309,
  radiusKm: 2,
  minOrder: 500,
  sheetCsvUrl: ""
};

let SHOP = { ...DEFAULT_CONFIG };
try {
  const savedCfg = localStorage.getItem("sr_shop_config_v2");
  if (savedCfg) SHOP = { ...SHOP, ...JSON.parse(savedCfg) };
} catch (e) {}

const FALLBACK_PRODUCTS = [
  { id: 1, name: "Tata Sampann Unpolished Moong Dal 1kg", unit: "1 kg", price: 165, mrp: 190, stock: 25, available: true, category: "Dal & Pulses", image: "https://www.bbassets.com/media/uploads/p/l/30002287_12-tata-sampann-unpolished-moong-dal.jpg" },
  { id: 2, name: "BB Popular Urad Dal Split 1kg", unit: "1 kg", price: 145, mrp: 165, stock: 20, available: true, category: "Dal & Pulses", image: "https://www.bbassets.com/media/uploads/p/l/30010377_11-bb-popular-urad-dal-split.jpg" },
  { id: 3, name: "Tata Sampann Unpolished Masoor Dal Whole 1kg", unit: "1 kg", price: 135, mrp: 155, stock: 18, available: true, category: "Dal & Pulses", image: "https://www.bbassets.com/media/uploads/p/l/30002286_11-tata-sampann-unpolished-masoor-dal-whole.jpg" },
  { id: 4, name: "BB Royal Rajma Kashmiri 1kg", unit: "1 kg", price: 185, mrp: 210, stock: 15, available: true, category: "Dal & Pulses", image: "https://www.bbassets.com/media/uploads/p/l/70001287_9-bb-royal-rajma-kashmiri.jpg" },
  { id: 5, name: "BB Popular Chana Dal 1kg", unit: "1 kg", price: 115, mrp: 130, stock: 22, available: true, category: "Dal & Pulses", image: "https://www.bbassets.com/media/uploads/p/l/20000432_16-bb-popular-channa-dal.jpg" },
  { id: 6, name: "BB Royal Toor Dal Desi 1kg", unit: "1 kg", price: 175, mrp: 200, stock: 20, available: true, category: "Dal & Pulses", image: "https://www.bbassets.com/media/uploads/p/l/10000425_19-bb-royal-toor-dalarhar-dal-desi.jpg" },
  { id: 7, name: "BB Royal Green Moong Whole 1kg", unit: "1 kg", price: 155, mrp: 175, stock: 16, available: true, category: "Dal & Pulses", image: "https://www.bbassets.com/media/uploads/p/l/20000437_13-bb-royal-green-moong-wholesabut.jpg" },
  { id: 8, name: "BB Popular Kabuli Chana 1kg", unit: "1 kg", price: 130, mrp: 150, stock: 14, available: true, category: "Dal & Pulses", image: "https://www.bbassets.com/media/uploads/p/l/30005421_7-bb-popular-kabuli-channa.jpg" },
  { id: 9, name: "BB Royal Horse Gram 200g", unit: "200 g", price: 45, mrp: 55, stock: 30, available: true, category: "Dal & Pulses", image: "https://www.bbassets.com/media/uploads/p/l/10000562_14-bb-royal-horse-gramkulthi.jpg" },
  { id: 10, name: "BB Royal Urad Black Whole 200g", unit: "200 g", price: 55, mrp: 65, stock: 30, available: true, category: "Dal & Pulses", image: "https://www.bbassets.com/media/uploads/p/l/30000125_8-bb-royal-urad-black-wholesabut.jpg" },
  { id: 11, name: "BB Royal Moth/Matki Whole 200g", unit: "200 g", price: 45, mrp: 55, stock: 25, available: true, category: "Dal & Pulses", image: "https://www.bbassets.com/media/uploads/p/l/10000484_11-bb-royal-matkimoth-whole.jpg" },
  { id: 12, name: "BB Royal Masoor Black Whole 1kg", unit: "1 kg", price: 140, mrp: 160, stock: 15, available: true, category: "Dal & Pulses", image: "https://www.bbassets.com/media/uploads/p/l/70001285_11-bb-royal-masoor-black-wholesabut.jpg" },
  { id: 13, name: "BB Popular Raw Peanuts 1kg", unit: "1 kg", price: 150, mrp: 170, stock: 18, available: true, category: "Dal & Pulses", image: "https://www.bbassets.com/media/uploads/p/l/30010383_13-bb-popular-peanutsmungaphalishengdana-raw.jpg" },
  { id: 14, name: "Dhara Refined Sunflower Oil 1L", unit: "1 L", price: 145, mrp: 165, stock: 20, available: true, category: "Oil & Spices", image: "https://www.bbassets.com/media/uploads/p/l/276757_12-dhara-refined-sunflower-oil.jpg" },
  { id: 15, name: "BB Royal Sooji Ordinary/Bombay Rava 1kg", unit: "1 kg", price: 55, mrp: 65, stock: 24, available: true, category: "Rice, Atta & Staples", image: "https://www.bbassets.com/media/uploads/p/l/10000423_13-bb-royal-sooji-ordinarybombay-rava.jpg" },
  { id: 16, name: "BB Royal Wheat Broken/Dalia 1kg", unit: "1 kg", price: 65, mrp: 75, stock: 20, available: true, category: "Rice, Atta & Staples", image: "https://www.bbassets.com/media/uploads/p/l/40026597_6-bb-royal-wheat-brokendalia.jpg" },
  { id: 17, name: "BB Popular Sugar 5kg", unit: "5 kg", price: 245, mrp: 270, stock: 15, available: true, category: "Rice, Atta & Staples", image: "https://www.bbassets.com/media/uploads/p/l/30005417_10-bb-popular-sugar.jpg" },
  { id: 18, name: "MTR Vermicelli 850g", unit: "850 g", price: 65, mrp: 75, stock: 20, available: true, category: "Rice, Atta & Staples", image: "https://www.bbassets.com/media/uploads/p/l/265947_10-mtr-vermicelli.jpg" },
  { id: 19, name: "Aashirvaad Whole Wheat Atta 1kg", unit: "1 kg", price: 65, mrp: 75, stock: 30, available: true, category: "Rice, Atta & Staples", image: "https://www.bbassets.com/media/uploads/p/l/30006887_9-aashirvaad-atta-whole-wheat.jpg" },
  { id: 20, name: "MTR Chilli Powder Stemless 100g", unit: "100 g", price: 55, mrp: 65, stock: 25, available: true, category: "Oil & Spices", image: "https://www.bbassets.com/media/uploads/p/l/278286_8-mtr-chilli-powder-stemless.jpg" },
  { id: 21, name: "BB Royal Guntur Chilli With Stem 500g", unit: "500 g", price: 135, mrp: 155, stock: 16, available: true, category: "Oil & Spices", image: "https://www.bbassets.com/media/uploads/p/l/40018885_10-bb-royal-chilli-guntur-with-stem.jpg" },
  { id: 22, name: "BB Royal Coriander/Dhania Seeds 500g", unit: "500 g", price: 85, mrp: 100, stock: 18, available: true, category: "Oil & Spices", image: "https://www.bbassets.com/media/uploads/p/l/40018894_9-bb-royal-corianderdhania-seeds.jpg" },
  { id: 23, name: "Bru Instant Coffee 200g", unit: "200 g", price: 245, mrp: 275, stock: 12, available: true, category: "Tea & Beverages", image: "https://www.bbassets.com/media/uploads/p/l/266579_30-bru-instant-coffee.jpg" },
  { id: 24, name: "Tata Tea Agni Dust Tea 1kg", unit: "1 kg", price: 420, mrp: 480, stock: 10, available: true, category: "Tea & Beverages", image: "https://www.bbassets.com/media/uploads/p/l/30004420_15-tata-tea-agni-dust-tea.jpg" },
  { id: 25, name: "Tata Sampann Turmeric Powder 200g", unit: "200 g", price: 55, mrp: 65, stock: 24, available: true, category: "Oil & Spices", image: "https://www.bbassets.com/media/uploads/p/l/40070769_16-tata-sampann-turmeric-powder.jpg" },
  { id: 26, name: "Medimix Classic Ayurvedic Soap 125g", unit: "125 g", price: 48, mrp: 55, stock: 30, available: true, category: "Household & Personal", image: "https://www.bbassets.com/media/uploads/p/l/40035453_4-medimix-bathing-soap-classic-ayurvedic-18-herbs.jpg" },
  { id: 27, name: "Surf Excel Easy Wash 5kg", unit: "5 kg", price: 480, mrp: 540, stock: 10, available: true, category: "Household & Personal", image: "https://www.bbassets.com/media/uploads/p/l/215595_27-surf-excel-easy-wash-detergent-powder.jpg" },
  { id: 28, name: "Vim Lemon Dishwash Bar 300g", unit: "300 g", price: 35, mrp: 40, stock: 35, available: true, category: "Household & Personal", image: "https://www.bbassets.com/media/uploads/p/l/306160_25-vim-dishwash-bar-lemon.jpg" },
  { id: 29, name: "Clinic Plus Strong & Long Shampoo 650ml", unit: "650 ml", price: 285, mrp: 330, stock: 12, available: true, category: "Household & Personal", image: "https://www.bbassets.com/media/uploads/p/l/40019013_14-clinic-plus-strong-long-health-shampoo.jpg" },
  { id: 30, name: "Horlicks Classic Malt 800g", unit: "800 g", price: 420, mrp: 480, stock: 9, available: true, category: "Tea & Beverages", image: "https://www.bbassets.com/media/uploads/p/l/40359128_2-horlicks-classic-malt-nutrition-drink.jpg" },
  { id: 31, name: "BB Royal Sona Masoori Rice 10kg", unit: "10 kg", price: 620, mrp: 700, stock: 8, available: true, category: "Rice, Atta & Staples", image: "https://www.bbassets.com/media/uploads/p/l/40075897_15-bb-royal-sona-masoori-rice-raw-rice-super-premium.jpg" },
  { id: 32, name: "Vim Lemon Dishwash Gel 750ml", unit: "750 ml", price: 125, mrp: 145, stock: 16, available: true, category: "Household & Personal", image: "https://www.bbassets.com/media/uploads/p/l/307195_26-vim-dishwash-liquid-gel-lemon.jpg" },
  { id: 33, name: "Colgate Strong Teeth 500g", unit: "500 g", price: 185, mrp: 210, stock: 14, available: true, category: "Household & Personal", image: "https://www.bbassets.com/media/uploads/p/l/40186855_19-colgate-strong-teeth-anticavity-toothpaste-with-amino-shakti-formula-provides-fresher-breath.jpg" },
  { id: 34, name: "Dettol Skincare Handwash 1.5L", unit: "1.5 L", price: 285, mrp: 330, stock: 10, available: true, category: "Household & Personal", image: "https://www.bbassets.com/media/uploads/p/l/40160740_24-dettol-liquid-handwash-skincare-everyday-protection-ph-balanced-moisturising.jpg" },
  { id: 35, name: "Parachute Pure Coconut Oil 600ml", unit: "600 ml", price: 245, mrp: 280, stock: 12, available: true, category: "Household & Personal", image: "https://www.bbassets.com/media/uploads/p/l/40132873_3-parachute-pure-coconut-oil.jpg" },
  { id: 36, name: "Lizol Citrus Floor Cleaner 5L", unit: "5 L", price: 495, mrp: 560, stock: 7, available: true, category: "Household & Personal", image: "https://www.bbassets.com/media/uploads/p/l/40129070_12-lizol-disinfectant-surface-floor-cleaner-liquid-citrus-kills-999-germs.jpg" },
  { id: 37, name: "Pond's White Beauty Cream 50g", unit: "50 g", price: 245, mrp: 285, stock: 10, available: true, category: "Household & Personal", image: "https://www.bbassets.com/media/uploads/p/l/307191_14-ponds-white-beauty-anti-spot-fairness-day-cream-with-spf-15-pa-moisturises-skin.jpg" },
  { id: 38, name: "Tata Salt Iodised 1kg", unit: "1 kg", price: 28, mrp: 30, stock: 40, available: true, category: "Rice, Atta & Staples", image: "https://www.bbassets.com/media/uploads/p/l/241600_11-tata-salt-iodized.jpg" },
  { id: 39, name: "Whisper Choice Ultra XL 40 pcs", unit: "40 pcs", price: 285, mrp: 330, stock: 8, available: true, category: "Household & Personal", image: "https://www.bbassets.com/media/uploads/p/l/40252519_7-whisper-choice-ultra-sanitary-pads-for-women-x-large-napkins-100-protection-with-disposal-bags.jpg" }
];

let PRODUCTS = JSON.parse(JSON.stringify(FALLBACK_PRODUCTS));
let CATEGORIES = ["All", "Dal & Pulses", "Rice, Atta & Staples", "Oil & Spices", "Tea & Beverages", "Household & Personal"];

const PLACEHOLDER_IMG = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><rect width="240" height="240" fill="#f8fafc"/>' +
  '<text x="120" y="115" text-anchor="middle" font-family="Arial" font-size="18" font-weight="700" fill="#94a3b8">SR SONS</text>' +
  '<text x="120" y="140" text-anchor="middle" font-family="Arial" font-size="12" fill="#cbd5e1">Grocery Item</text></svg>'
);

const LOCATION_STORAGE_KEY = "sr_saved_location_v3";
const LOCATION_COOKIE_NAME = "sr_saved_location_v3";

const state = {
  category: "All",
  search: "",
  cart: {},
  verified: false,
  distance: null,
  lat: null,
  lng: null,
  lastOrder: null
};

function money(n) { return Number(n).toLocaleString("en-IN"); }

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const toRad = (v) => (v * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function toast(msg) {
  const wrap = document.getElementById("toastWrap");
  const text = document.getElementById("toastText");
  if (!wrap || !text) return;
  text.textContent = msg;
  wrap.classList.remove("hidden");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => wrap.classList.add("hidden"), 2200);
}

function saveVerifiedLocation(data) {
  const payload = { verified: true, lat: data.lat, lng: data.lng, distance: data.distance, areaLabel: "Mandawali, Delhi", savedAt: Date.now() };
  try { localStorage.setItem(LOCATION_STORAGE_KEY, JSON.stringify(payload)); } catch (e) {}
  try {
    const expires = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toUTCString();
    document.cookie = `${LOCATION_COOKIE_NAME}=${encodeURIComponent(JSON.stringify(payload))}; expires=${expires}; path=/; SameSite=Lax`;
  } catch (e) {}
}

function getSavedLocation() {
  try {
    const raw = localStorage.getItem(LOCATION_STORAGE_KEY);
    if (raw) {
      const d = JSON.parse(raw);
      if (d && d.verified && typeof d.distance === "number" && d.distance <= SHOP.radiusKm) return d;
    }
  } catch (e) {}
  try {
    const match = document.cookie.match(new RegExp("(?:^|;\\s*)" + LOCATION_COOKIE_NAME + "=([^;]+)"));
    if (match) {
      const d = JSON.parse(decodeURIComponent(match[1]));
      if (d && d.verified && typeof d.distance === "number" && d.distance <= SHOP.radiusKm) return d;
    }
  } catch (e) {}
  return null;
}

function clearSavedLocation() {
  try { localStorage.removeItem(LOCATION_STORAGE_KEY); } catch (e) {}
  try { document.cookie = `${LOCATION_COOKIE_NAME}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`; } catch (e) {}
}

function drawAppIconCanvas(size) {
  const c = document.createElement("canvas");
  c.width = size; c.height = size;
  const ctx = c.getContext("2d");
  const r = size * 0.22;
  ctx.fillStyle = "#facc15";
  ctx.beginPath();
  ctx.moveTo(r, 0); ctx.lineTo(size - r, 0); ctx.quadraticCurveTo(size, 0, size, r);
  ctx.lineTo(size, size - r); ctx.quadraticCurveTo(size, size, size - r, size);
  ctx.lineTo(r, size); ctx.quadraticCurveTo(0, size, 0, size - r);
  ctx.lineTo(0, r); ctx.quadraticCurveTo(0, 0, r, 0); ctx.closePath(); ctx.fill();

  ctx.fillStyle = "#15803d";
  ctx.beginPath(); ctx.ellipse(size * 0.58, size * 0.18, size * 0.14, size * 0.06, -0.5, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = "#14532d";
  ctx.beginPath();
  ctx.moveTo(size * 0.30, size * 0.40); ctx.lineTo(size * 0.70, size * 0.40);
  ctx.lineTo(size * 0.76, size * 0.82); ctx.lineTo(size * 0.24, size * 0.82);
  ctx.closePath(); ctx.fill();

  ctx.strokeStyle = "#14532d"; ctx.lineWidth = size * 0.06; ctx.lineCap = "round";
  ctx.beginPath(); ctx.arc(size * 0.50, size * 0.40, size * 0.13, Math.PI, 0); ctx.stroke();

  ctx.fillStyle = "#fde047";
  ctx.font = `800 ${Math.round(size * 0.20)}px Arial, sans-serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText("SR", size * 0.50, size * 0.62);
  return c.toDataURL("image/png");
}

function setupPWAAndIcons() {
  const icon192 = drawAppIconCanvas(192);
  const icon512 = drawAppIconCanvas(512);
  document.getElementById("faviconLink").href = icon192;
  document.getElementById("appleIconLink").href = icon192;

  const manifest = {
    name: "SR SONS SUPER MART",
    short_name: "SR Mart",
    description: "Groceries in 15–20 mins within 2 KM of SR SONS SUPER MART, Mandawali Delhi.",
    start_url: location.href.split("#")[0],
    scope: "./",
    display: "standalone",
    orientation: "portrait",
    background_color: "#0c831f",
    theme_color: "#0c831f",
    icons: [
      { src: icon192, sizes: "192x192", type: "image/png", purpose: "any maskable" },
      { src: icon512, sizes: "512x512", type: "image/png", purpose: "any maskable" }
    ]
  };
  const link = document.createElement("link");
  link.rel = "manifest";
  link.href = URL.createObjectURL(new Blob([JSON.stringify(manifest)], { type: "application/json" }));
  document.head.appendChild(link);

  const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  if (isStandalone) {
    const btn = document.getElementById("btnUseAsApp");
    if (btn) btn.classList.add("hidden");
  }
}

let deferredPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredPrompt = e; });
window.addEventListener("appinstalled", () => { deferredPrompt = null; toast("App installed on your device 🎉"); });

function parseCSV(text) {
  const lines = []; let row = [], cell = "", inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (ch === '"') inQuotes = false;
      else cell += ch;
    } else {
      if (ch === '"') inQuotes = true;
      else if (ch === ",") { row.push(cell.trim()); cell = ""; }
      else if (ch === "\n") { row.push(cell.trim()); lines.push(row); row = []; cell = ""; }
      else if (ch !== "\r") cell += ch;
    }
  }
  if (cell.length || row.length) { row.push(cell.trim()); lines.push(row); }
  return lines.filter(r => r.length && r.some(x => x !== ""));
}
function normHeader(h) { return String(h || "").toLowerCase().replace(/[^a-z0-9]/g, ""); }

async function loadProductsData() {
  try {
    const savedProds = localStorage.getItem("sr_products_v2");
    if (savedProds) {
      const parsed = JSON.parse(savedProds);
      if (Array.isArray(parsed) && parsed.length) {
        PRODUCTS = parsed;
        const cats = Array.from(new Set(PRODUCTS.map(p => p.category))).filter(Boolean);
        CATEGORIES = ["All", ...cats];
      }
    }
  } catch (e) {}

  const csvUrl = (SHOP.sheetCsvUrl || "").trim();
  if (!csvUrl) return;

  try {
    const res = await fetch(csvUrl, { cache: "no-store" });
    if (!res.ok) throw new Error("Sheet fetch failed");
    const csvText = await res.text();
    const rows = parseCSV(csvText);
    if (rows.length < 2) throw new Error("Empty sheet");

    const headers = rows[0].map(normHeader);
    const idx = (names) => headers.findIndex(h => names.includes(h));
    const iId = idx(["id", "productid", "sku"]);
    const iName = idx(["name", "productname", "product"]);
    const iUnit = idx(["unit", "weight", "size"]);
    const iPrice = idx(["price", "sellingprice"]);
    const iMrp = idx(["mrp", "originalprice"]);
    const iStock = idx(["stock", "stockquantity", "qty"]);
    const iAvail = idx(["available", "availability", "instock"]);
    const iCat = idx(["category", "cat"]);
    const iImg = idx(["image", "imageurl", "img", "photourl"]);

    const parsed = [];
    for (let r = 1; r < rows.length; r++) {
      const row = rows[r];
      const name = iName >= 0 ? row[iName] : row[0];
      if (!name) continue;
      const price = Math.max(1, Number(iPrice >= 0 ? row[iPrice] : row[1]) || 10);
      const mrp = Math.max(price, Number(iMrp >= 0 ? row[iMrp] : price) || price);
      const stockVal = iStock >= 0 ? Number(row[iStock]) : 10;
      const availRaw = iAvail >= 0 ? String(row[iAvail] || "").toLowerCase() : "true";
      const available = !["false", "no", "0", "out", "outofstock"].includes(availRaw) && (isNaN(stockVal) || stockVal > 0);

      parsed.push({
        id: iId >= 0 && row[iId] ? Number(row[iId]) : r,
        name,
        unit: iUnit >= 0 && row[iUnit] ? row[iUnit] : "1 pc",
        price, mrp,
        stock: isNaN(stockVal) ? 10 : Math.max(0, stockVal),
        available,
        category: iCat >= 0 && row[iCat] ? row[iCat] : "Groceries",
        image: iImg >= 0 && row[iImg] ? row[iImg] : ""
      });
    }
    if (parsed.length) {
      PRODUCTS = parsed;
      const cats = Array.from(new Set(PRODUCTS.map(p => p.category))).filter(Boolean);
      CATEGORIES = ["All", ...cats];
    }
  } catch (e) { console.warn("Sheet fallback used:", e); }
}

function showGateStatus(type, html) {
  const el = document.getElementById("gpsStatus");
  el.className = "gps-status " + type;
  el.innerHTML = html;
  el.classList.remove("hidden");
}
function setVerifyBtn(disabled, label) {
  document.getElementById("btnVerifyGps").disabled = disabled;
  document.getElementById("btnVerifyText").textContent = label;
}

function verifyLocation() {
  setVerifyBtn(true, "Checking location...");
  showGateStatus("info", "Allow location access when prompted...");

  if (!("geolocation" in navigator)) {
    setVerifyBtn(false, "Try Again");
    showGateStatus("error", "Location not supported. Use <strong>Demo Location</strong> below.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const lat = pos.coords.latitude, lng = pos.coords.longitude;
      const dist = haversineKm(lat, lng, SHOP.lat, SHOP.lng);
      if (dist <= SHOP.radiusKm) {
        state.verified = true; state.lat = lat; state.lng = lng; state.distance = dist;
        saveVerifiedLocation({ lat, lng, distance: dist });
        showGateStatus("success", `✅ Verified (${dist.toFixed(2)} km). Saved to browser — opening store...`);
        setTimeout(openStoreApp, 650);
      } else {
        setVerifyBtn(false, "Try Again");
        showGateStatus("error", `❌ Sorry! We deliver only within <strong>${SHOP.radiusKm} KM</strong>.<br>Your distance: ${dist.toFixed(2)} km.`);
      }
    },
    (err) => {
      setVerifyBtn(false, "Try Again");
      let msg = "Could not get your location. Tap Try Again.";
      if (err.code === 1) {
        msg = window.isSecureContext ? "🚫 Location permission denied. Allow Location and retry." : "🔒 GPS needs HTTPS. Use Demo Location below.";
      } else if (err.code === 2) msg = "📡 GPS unavailable. Turn ON Location and retry.";
      else if (err.code === 3) msg = "⏱️ Timed out. Please retry.";
      showGateStatus("error", msg);
    },
    { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
  );
}

function useDemoLocation() {
  const lat = 28.6288, lng = 77.2995, dist = 0.86;
  state.verified = true; state.lat = lat; state.lng = lng; state.distance = dist;
  saveVerifiedLocation({ lat, lng, distance: dist });
  showGateStatus("success", "✅ Demo verified (0.86 km). Saved in browser cookies — opening store...");
  setTimeout(openStoreApp, 550);
}

function resetAndShowGpsGate() {
  clearSavedLocation();
  state.verified = false; state.distance = null; state.cart = {};
  document.getElementById("storeApp").classList.add("hidden");
  document.getElementById("gpsScreen").classList.remove("hidden");
  document.getElementById("gpsStatus").classList.add("hidden");
  setVerifyBtn(false, "Verify My Location");
}

function updateConfigLabels() {
  document.getElementById("gateRadiusText").textContent = SHOP.radiusKm + " KM";
  document.getElementById("trustRadiusText").textContent = SHOP.radiusKm + " KM Only";
  document.getElementById("cartRadiusText").textContent = SHOP.radiusKm;
  document.getElementById("footerRadius").textContent = SHOP.radiusKm;
  document.getElementById("footerMinOrder").textContent = SHOP.minOrder;
  document.getElementById("minOrderHintText").textContent = SHOP.minOrder;
}

async function openStoreApp() {
  if (!state.verified) return;
  try {
    const savedCfg = localStorage.getItem("sr_shop_config_v2");
    if (savedCfg) SHOP = { ...DEFAULT_CONFIG, ...JSON.parse(savedCfg) };
  } catch (e) {}

  updateConfigLabels();
  await loadProductsData();

  document.getElementById("gpsScreen").classList.add("hidden");
  document.getElementById("storeApp").classList.remove("hidden");

  const distText = (state.distance || 0.86).toFixed(2);
  document.getElementById("savedLocationText").textContent = `Delivering to Mandawali • ${distText} km`;
  document.getElementById("coSavedDistanceText").textContent = `${distText} km`;

  renderOfferBanner();
  renderCategories();
  renderProducts();
  renderCart();
  window.scrollTo(0, 0);
}

function renderOfferBanner() {
  const wrap = document.getElementById("offerBanner");
  let best = null, bestPct = 0;
  PRODUCTS.forEach(p => {
    if (!p.available || p.stock <= 0) return;
    if (p.mrp > p.price && p.price > 0) {
      const pct = Math.round(((p.mrp - p.price) / p.mrp) * 100);
      if (pct > bestPct) { bestPct = pct; best = p; }
    }
  });
  if (!best) { wrap.classList.add("hidden"); return; }
  document.getElementById("offerTitle").textContent = best.name;
  document.getElementById("offerNow").textContent = "₹" + money(best.price);
  document.getElementById("offerMrp").textContent = "₹" + money(best.mrp);
  document.getElementById("offerPct").innerHTML = `${bestPct}%<span>OFF</span>`;
  wrap.classList.remove("hidden");
}

function renderCategories() {
  const bar = document.getElementById("categoryBar");
  bar.innerHTML = CATEGORIES.map(cat => {
    const active = state.category === cat ? " active" : "";
    return `<button type="button" data-cat="${cat}" class="qc-cat-chip${active}">${cat}</button>`;
  }).join("");
  bar.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      state.category = btn.dataset.cat;
      document.getElementById("sectionHeading").textContent = state.category === "All" ? "Daily Essentials" : state.category;
      renderCategories();
      renderProducts();
    });
  });
}

function getFilteredProducts() {
  return PRODUCTS.filter(p => {
    const catOk = state.category === "All" || p.category === state.category;
    const q = state.search.toLowerCase().trim();
    const searchOk = !q || `${p.name} ${p.category} ${p.unit}`.toLowerCase().includes(q);
    return catOk && searchOk;
  });
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const list = getFilteredProducts();
  document.getElementById("productCountText").textContent = `${list.length} products`;

  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:36px;color:#94a3b8;font-size:13px">No products found.</div>`;
    return;
  }

  grid.innerHTML = list.map(p => {
    const qty = state.cart[p.id] || 0;
    const off = p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;
    const out = !p.available || p.stock <= 0;
    const isBest = p.id <= 5 || off >= 20;

    return `
      <div class="prod-card">
        <div class="prod-thumb">
          <img src="${p.image || PLACEHOLDER_IMG}" alt="${p.name}" loading="lazy" referrerpolicy="no-referrer"
               onerror="this.onerror=null;this.src='${PLACEHOLDER_IMG}'" />
          ${off > 0 && !out ? `<span class="off-badge">${off}% OFF</span>` : ""}
          ${isBest && !out ? `<span class="best-tag">Bestseller</span>` : ""}
          ${out ? `<span class="out-badge">Out of Stock</span>` : ""}
        </div>
        <div class="prod-body">
          <div class="prod-unit-row"><span class="prod-unit-badge">${p.unit}</span></div>
          <h3 class="prod-title line-2">${p.name}</h3>
          <div class="prod-price-row">
            <span class="prod-price">₹${money(p.price)}</span>
            <span class="prod-mrp">₹${money(p.mrp)}</span>
          </div>
          <div class="prod-cta">
            ${out
              ? `<button type="button" class="btn-add-blink" disabled>Unavailable</button>`
              : qty === 0
                ? `<button type="button" data-add="${p.id}" class="btn-add-blink">
                     <svg class="icon" viewBox="0 0 24 24" style="width:14px;height:14px"><path d="M12 5v14M5 12h14"/></svg> ADD
                   </button>`
                : `<div class="qty-stepper-blink">
                     <button type="button" data-dec="${p.id}"><svg class="icon" viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button>
                     <span>${qty}</span>
                     <button type="button" data-inc="${p.id}"><svg class="icon" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>
                   </div>`
            }
          </div>
        </div>
      </div>
    `;
  }).join("");

  grid.querySelectorAll("[data-add]").forEach(b => b.addEventListener("click", () => changeQty(+b.dataset.add, 1)));
  grid.querySelectorAll("[data-inc]").forEach(b => b.addEventListener("click", () => changeQty(+b.dataset.inc, 1)));
  grid.querySelectorAll("[data-dec]").forEach(b => b.addEventListener("click", () => changeQty(+b.dataset.dec, -1)));
}

function changeQty(id, delta) {
  const prod = PRODUCTS.find(p => p.id === id);
  if (!prod || !prod.available) return;
  const cur = state.cart[id] || 0;
  let next = cur + delta;
  if (next > prod.stock) { toast(`Only ${prod.stock} left`); next = prod.stock; }
  if (next <= 0) delete state.cart[id]; else state.cart[id] = next;
  renderProducts();
  renderCart();
}

function getTotals() {
  let count = 0, subtotal = 0;
  Object.entries(state.cart).forEach(([id, qty]) => {
    const p = PRODUCTS.find(x => x.id === +id);
    if (!p) return;
    count += qty; subtotal += p.price * qty;
  });
  return { count, subtotal };
}

function renderCart() {
  const entries = Object.entries(state.cart);
  const { count, subtotal } = getTotals();

  document.getElementById("headerCartTotal").textContent = "₹" + money(subtotal);
  const stickyBar = document.getElementById("stickyCartBar");
  if (count > 0) {
    stickyBar.classList.remove("hidden");
    document.getElementById("stickyItemCount").textContent = `${count} item${count !== 1 ? "s" : ""}`;
    document.getElementById("stickyTotal").textContent = money(subtotal);
  } else stickyBar.classList.add("hidden");

  document.getElementById("cartSubtotal").textContent = "₹" + money(subtotal);
  document.getElementById("cartTotal").textContent = "₹" + money(subtotal);

  const notice = document.getElementById("minOrderNotice");
  const checkoutBtn = document.getElementById("btnCheckout");
  const addMoreBtn = document.getElementById("btnAddMore");

  if (count === 0) {
    notice.classList.add("hidden"); checkoutBtn.disabled = true; addMoreBtn.classList.add("hidden");
  } else if (subtotal < SHOP.minOrder) {
    const diff = SHOP.minOrder - subtotal;
    notice.className = "min-order-note warn";
    notice.innerHTML = `⚠️ Minimum order is <strong>₹${SHOP.minOrder}</strong>. Add <strong>₹${diff}</strong> more.`;
    notice.classList.remove("hidden"); checkoutBtn.disabled = true; addMoreBtn.classList.remove("hidden");
  } else {
    notice.className = "min-order-note ok";
    notice.textContent = "✅ Minimum order reached. Proceed to checkout!";
    notice.classList.remove("hidden"); checkoutBtn.disabled = false; addMoreBtn.classList.add("hidden");
  }

  const list = document.getElementById("cartItemsList");
  if (!entries.length) {
    list.innerHTML = `<div class="cart-empty">
      <div class="cart-empty-icon"><svg class="icon" viewBox="0 0 24 24"><path d="M6 6h15l-1.5 8.5H8L6 3H3"/><circle cx="9.5" cy="19.5" r="1.2"/><circle cx="17.5" cy="19.5" r="1.2"/></svg></div>
      <h4>Your cart is empty</h4><p>Add daily essentials to get started</p></div>`;
    return;
  }

  list.innerHTML = entries.map(([id, qty]) => {
    const p = PRODUCTS.find(x => x.id === +id);
    if (!p) return "";
    return `<div class="cart-row-item">
      <div class="cart-row-thumb"><img src="${p.image || PLACEHOLDER_IMG}" alt="" onerror="this.onerror=null;this.src='${PLACEHOLDER_IMG}'" /></div>
      <div class="cart-row-info">
        <p class="cart-row-title line-2">${p.name}</p>
        <p class="cart-row-unit">${p.unit} • ₹${money(p.price)}</p>
        <div class="cart-row-bottom">
          <span class="cart-row-price">₹${money(p.price * qty)}</span>
          <div class="cart-mini-qty">
            <button type="button" data-cdec="${p.id}"><svg class="icon" viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button>
            <span>${qty}</span>
            <button type="button" data-cinc="${p.id}"><svg class="icon" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>
          </div>
        </div>
      </div>
    </div>`;
  }).join("");

  list.querySelectorAll("[data-cinc]").forEach(b => b.addEventListener("click", () => changeQty(+b.dataset.cinc, 1)));
  list.querySelectorAll("[data-cdec]").forEach(b => b.addEventListener("click", () => changeQty(+b.dataset.cdec, -1)));
}

function openCart() {
  document.getElementById("cartOverlay").classList.remove("hidden");
  document.getElementById("cartDrawer").classList.add("open");
  document.body.style.overflow = "hidden";
  renderCart();
}
function closeCart() {
  document.getElementById("cartOverlay").classList.add("hidden");
  document.getElementById("cartDrawer").classList.remove("open");
  document.body.style.overflow = "";
}

function openCheckout() {
  const { count, subtotal } = getTotals();
  if (count === 0) return toast("Add items first");
  if (subtotal < SHOP.minOrder) return toast(`Minimum order is ₹${SHOP.minOrder}`);

  closeCart();
  document.getElementById("coItemCount").textContent = count;
  document.getElementById("coItemsText").textContent = `${count} item${count !== 1 ? "s" : ""}`;
  document.getElementById("coGrandTotal").textContent = money(subtotal);
  document.getElementById("coError").classList.add("hidden");
  document.getElementById("checkoutModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}
function closeCheckout() {
  document.getElementById("checkoutModal").classList.add("hidden");
  document.body.style.overflow = "";
}
function showCOError(msg) {
  const el = document.getElementById("coError");
  el.textContent = "⚠️ " + msg;
  el.classList.remove("hidden");
}

/* ============================================================
   CLEAN DIRECT WHATSAPP ORDER + SUCCESS SCREEN
============================================================ */
function sendOrderToWhatsApp() {
  document.getElementById("coError").classList.add("hidden");
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const address = document.getElementById("custAddress").value.trim();
  const landmark = document.getElementById("custLandmark").value.trim();
  const instructions = document.getElementById("custInstructions").value.trim();
  const payment = document.getElementById("custPayment").value;

  if (!name) return showCOError("Please enter your name.");
  if (!/^[6-9][0-9]{9}$/.test(phone)) return showCOError("Enter a valid 10-digit mobile number.");
  if (!address) return showCOError("Please enter full delivery address.");

  const { count, subtotal } = getTotals();
  if (count === 0) return showCOError("Your cart is empty.");
  if (subtotal < SHOP.minOrder) return showCOError(`Minimum order value is ₹${SHOP.minOrder}.`);

  const orderId = "ORD" + (1000 + Math.floor(Math.random() * 9000));
  const itemLines = []; let itemLinesHtml = "";

  Object.entries(state.cart).forEach(([id, qty], i) => {
    const p = PRODUCTS.find(x => x.id === +id);
    if (!p) return;
    const line = `${i + 1}. ${p.name} (${p.unit}) × ${qty} = ₹${money(p.price * qty)}`;
    itemLines.push(line); itemLinesHtml += `<div>${line}</div>`;
  });

  const lines = [
    "*NEW GROCERY ORDER — SR SONS SUPER MART*",
    `Order ID: ${orderId}`,
    `Customer: ${name}`,
    `Mobile: ${phone}`,
    `Address: ${address}${landmark ? ", " + landmark : ""}`,
    instructions ? `Instructions: ${instructions}` : null,
    `Location Verified: YES (${(state.distance || 0.86).toFixed(2)} km)`,
    "ITEMS:",
    ...itemLines,
    `Subtotal: ₹${money(subtotal)}`,
    "Delivery: FREE",
    `Total: ₹${money(subtotal)}`,
    `Payment: ${payment.toUpperCase()}`,
    "",
    "Please confirm this order."
  ].filter(Boolean);

  const message = lines.join("\n");
  state.lastOrder = { orderId, name, phone, address, landmark, instructions, payment, subtotal, count, message, itemLinesHtml };

  // Save order for Admin Orders tab
  try {
    const prevOrders = JSON.parse(localStorage.getItem("sr_orders_v2") || "[]");
    prevOrders.unshift({
      orderId, name, phone, address, landmark, instructions, payment,
      subtotal, count, itemsText: itemLines.join("\n"),
      time: new Date().toLocaleString("en-IN"), status: "New"
    });
    localStorage.setItem("sr_orders_v2", JSON.stringify(prevOrders.slice(0, 100)));
  } catch (e) {}

  // Open WhatsApp directly
  const encoded = encodeURIComponent(message);
  const number = SHOP.whatsapp;
  const waUrl = `https://wa.me/${number}?text=${encoded}`;
  const appUrl = `whatsapp://send?phone=${number}&text=${encoded}`;

  try {
    // Mobile browsers open WhatsApp app directly via wa.me / intent
    const a = document.createElement("a");
    a.href = waUrl;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } catch (e) {
    try { window.location.href = appUrl; } catch (err) {}
  }

  // Immediately show clean success screen
  showOrderSuccess();
}

function showOrderSuccess() {
  if (!state.lastOrder) return;
  closeCheckout();
  const o = state.lastOrder;
  document.getElementById("successReceipt").innerHTML = `
    <div><strong>Order ID:</strong> ${o.orderId}</div>
    <div><strong>Customer:</strong> ${o.name} (${o.phone})</div>
    <div><strong>Address:</strong> ${o.address}${o.landmark ? ", " + o.landmark : ""}</div>
    <div style="margin-top:6px;padding-top:6px;border-top:1px dashed #cbd5e1">${o.itemLinesHtml}</div>
    <div style="margin-top:6px;padding-top:6px;border-top:1px dashed #cbd5e1">
      <strong>Total: ₹${money(o.subtotal)}</strong> • Delivery: FREE<br>Payment: ${o.payment}
    </div>`;

  state.cart = {};
  renderProducts();
  renderCart();

  document.getElementById("successModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

document.addEventListener("DOMContentLoaded", async () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  setupPWAAndIcons();
  updateConfigLabels();

  document.getElementById("btnVerifyGps").addEventListener("click", verifyLocation);
  document.getElementById("btnDemoGps").addEventListener("click", useDemoLocation);
  document.getElementById("btnHeaderCart").addEventListener("click", openCart);
  document.getElementById("stickyCartBar").addEventListener("click", openCart);
  document.getElementById("btnCloseCart").addEventListener("click", closeCart);
  document.getElementById("cartOverlay").addEventListener("click", closeCart);
  document.getElementById("btnCheckout").addEventListener("click", openCheckout);
  document.getElementById("btnAddMore").addEventListener("click", closeCart);
  document.getElementById("btnChangeLocation").addEventListener("click", resetAndShowGpsGate);

  document.getElementById("searchInput").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderProducts();
  });

  document.getElementById("btnCloseCheckout").addEventListener("click", closeCheckout);
  document.getElementById("btnSendWhatsApp").addEventListener("click", sendOrderToWhatsApp);

  document.getElementById("btnContinueShopping").addEventListener("click", () => {
    document.getElementById("successModal").classList.add("hidden");
    document.body.style.overflow = "";
  });

  const openPwa = () => {
    document.getElementById("pwaModal").classList.remove("hidden");
    document.body.style.overflow = "hidden";
  };
  document.getElementById("btnUseAsApp").addEventListener("click", openPwa);
  document.getElementById("btnClosePwa").addEventListener("click", () => {
    document.getElementById("pwaModal").classList.add("hidden");
    document.body.style.overflow = "";
  });
  document.getElementById("btnNativeInstall").addEventListener("click", async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      document.getElementById("pwaModal").classList.add("hidden");
      document.body.style.overflow = "";
    } else {
      toast("Use browser menu (⋮ / Share) → Add to Home Screen");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCart(); closeCheckout();
      document.getElementById("pwaModal").classList.add("hidden");
      document.getElementById("successModal").classList.add("hidden");
      document.body.style.overflow = "";
    }
  });

  const savedLoc = getSavedLocation();
  if (savedLoc) {
    state.verified = true; state.lat = savedLoc.lat; state.lng = savedLoc.lng; state.distance = savedLoc.distance;
    await openStoreApp();
    toast("Welcome back! Delivering to your saved location");
  } else {
    document.getElementById("gpsScreen").classList.remove("hidden");
    document.getElementById("storeApp").classList.add("hidden");
  }
});