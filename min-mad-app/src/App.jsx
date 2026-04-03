import { useState } from "react";

// ─── CSS ─────────────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;1,400&family=DM+Mono:wght@400;500&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #faf8f5; }
  .rmx-root { font-family: Lora, Georgia, serif; background: #faf8f5; min-height: 100vh; }
  .rmx-header { border-bottom: 1px solid #e7e0d8; background: #faf8f5; position: sticky; top: 0; z-index: 40; }
  .rmx-header-inner { max-width: 860px; margin: 0 auto; padding: 16px 24px; display: flex; align-items: center; justify-content: space-between; }
  .rmx-logo { font-size: 22px; font-weight: 600; color: #3c2a1a; letter-spacing: -0.3px; }
  .rmx-logo em { color: #92400e; font-style: italic; }
  .rmx-logo-sub { font-size: 11px; color: #a8a29e; margin-left: 8px; font-family: DM Mono, monospace; }
  .rmx-tabs { display: flex; gap: 24px; }
  .rmx-tab { font-size: 14px; padding-bottom: 4px; border: none; background: none; cursor: pointer; border-bottom: 2px solid transparent; color: #a8a29e; transition: all .2s; }
  .rmx-tab:hover { color: #57534e; }
  .rmx-tab.active { border-bottom: 2px solid #92400e; color: #92400e; font-weight: 600; }
  .rmx-main { max-width: 860px; margin: 0 auto; padding: 40px 24px; }
  .rmx-hero h1 { font-size: 32px; font-weight: 600; color: #3c2a1a; line-height: 1.2; margin-bottom: 6px; }
  .rmx-hero h1 em { font-style: italic; color: #92400e; }
  .rmx-hero p { color: #78716c; font-size: 15px; }
  .rmx-card { background: white; border: 1px solid #e7e0d8; border-radius: 12px; padding: 24px; box-shadow: 0 2px 8px rgba(0,0,0,.04); }
  .rmx-label { font-size: 11px; letter-spacing: 1px; color: #a8a29e; font-family: DM Mono, monospace; display: block; margin-bottom: 8px; }
  .rmx-url-row { display: flex; gap: 10px; }
  .rmx-input { flex: 1; border: 1px solid #e7e0d8; border-radius: 8px; padding: 10px 14px; font-size: 14px; color: #3c2a1a; background: #faf8f5; font-family: DM Mono, monospace; outline: none; }
  .rmx-input:focus { border-color: #d97706; }
  .rmx-btn-ghost { border: 1px solid #e7e0d8; border-radius: 8px; padding: 10px 14px; font-size: 13px; color: #78716c; background: white; cursor: pointer; white-space: nowrap; transition: all .15s; }
  .rmx-btn-ghost:hover { background: #faf8f5; }
  .rmx-textarea { width: 100%; margin-top: 10px; border: 1px solid #e7e0d8; border-radius: 8px; padding: 12px 14px; font-size: 13px; color: #3c2a1a; background: #faf8f5; min-height: 160px; resize: vertical; line-height: 1.6; font-family: DM Mono, monospace; outline: none; }
  .rmx-textarea:focus { border-color: #d97706; }
  .rmx-btn-main { background: #92400e; color: white; border: none; border-radius: 8px; padding: 12px 32px; font-size: 14px; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 10px; margin-top: 20px; transition: all .2s; }
  .rmx-btn-main:hover { background: #78350f; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(146,64,14,.3); }
  .rmx-btn-main:disabled { opacity: 0.4; cursor: not-allowed; transform: none; box-shadow: none; }
  .rmx-hint { margin-top: 20px; padding: 14px 16px; border-radius: 10px; background: #fef3c7; border: 1px solid #fde68a; font-size: 13px; color: #92400e; line-height: 1.7; }
  .rmx-hint code { font-family: DM Mono, monospace; }
  .spinner { border: 2px solid #fde68a; border-top: 2px solid #92400e; border-radius: 50%; width: 16px; height: 16px; animation: spin .7s linear infinite; display: inline-block; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .rmx-notif { position: fixed; top: 16px; right: 16px; z-index: 100; padding: 10px 18px; border-radius: 8px; font-size: 13px; font-weight: 600; box-shadow: 0 4px 12px rgba(0,0,0,.15); animation: slideIn .3s ease; }
  .rmx-notif.ok { background: #065f46; color: white; }
  .rmx-notif.error { background: #991b1b; color: white; }
  @keyframes slideIn { from { transform: translateY(-10px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  .rmx-section-header { padding: 12px 20px; border-bottom: 1px solid #f0ebe4; display: flex; align-items: center; justify-content: space-between; }
  .rmx-section-header span { font-size: 11px; letter-spacing: 1px; color: #a8a29e; font-family: DM Mono, monospace; }
  .rmx-ing-row { display: flex; align-items: center; gap: 8px; padding: 8px 16px; border-bottom: 1px solid #f7f4f0; transition: background .15s; }
  .rmx-ing-row:hover { background: #fef3c7; }
  .rmx-ing-row:last-child { border-bottom: none; }
  .rmx-ing-num { width: 64px; border: 1px solid #e7e0d8; border-radius: 6px; padding: 4px 6px; font-size: 13px; text-align: right; color: #3c2a1a; font-family: DM Mono, monospace; outline: none; }
  .rmx-ing-unit { width: 52px; border: 1px solid #e7e0d8; border-radius: 6px; padding: 4px 6px; font-size: 13px; color: #78716c; font-family: DM Mono, monospace; outline: none; }
  .rmx-ing-name { flex: 1; border: 1px solid transparent; border-radius: 6px; padding: 4px 6px; font-size: 14px; color: #3c2a1a; background: transparent; font-family: Lora, serif; outline: none; }
  .rmx-ing-name:focus { border-color: #d97706; background: #fffbeb; }
  .rmx-del-btn { font-size: 12px; padding: 3px 8px; border-radius: 5px; border: 1px solid #fca5a5; color: #f87171; background: white; cursor: pointer; transition: all .15s; }
  .rmx-del-btn:hover { background: #fef2f2; }
  .rmx-add-btn { font-size: 12px; padding: 4px 10px; border-radius: 5px; border: 1px solid #e7e0d8; color: #78716c; background: white; cursor: pointer; }
  .rmx-add-btn:hover { background: #faf8f5; }
  .rmx-steps { counter-reset: step-c; list-style: none; padding: 0; }
  .rmx-step { display: flex; gap: 12px; padding: 14px 20px; border-bottom: 1px solid #f7f4f0; align-items: flex-start; }
  .rmx-step:last-child { border-bottom: none; }
  .rmx-step-num { display: inline-flex; align-items: center; justify-content: center; width: 26px; height: 26px; background: #92400e; color: white; border-radius: 50%; font-size: 12px; font-family: DM Mono, monospace; flex-shrink: 0; margin-top: 2px; }
  .rmx-step-text { flex: 1; font-size: 14px; color: #3c2a1a; line-height: 1.7; cursor: text; padding-top: 2px; }
  .rmx-step-edit { flex: 1; border: 1px solid #d97706; border-radius: 8px; padding: 8px 12px; font-size: 14px; color: #3c2a1a; background: #fffbeb; line-height: 1.6; resize: vertical; min-height: 60px; font-family: Lora, serif; outline: none; }
  .rmx-notes-area { width: 100%; border: 1px solid #fde68a; border-radius: 8px; padding: 12px 14px; font-size: 14px; color: #3c2a1a; background: transparent; min-height: 80px; resize: vertical; line-height: 1.6; font-family: Lora, serif; outline: none; margin-top: 10px; }
  .rmx-scale-panel { background: white; border: 1px solid #e7e0d8; border-radius: 12px; padding: 16px 20px; margin-bottom: 24px; display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
  .rmx-scale-toggle { font-size: 12px; padding: 6px 12px; border-radius: 6px; border: 1px solid #e7e0d8; cursor: pointer; transition: all .15s; color: #78716c; background: white; }
  .rmx-scale-toggle.active { background: #fef3c7; border-color: #fcd34d; color: #92400e; font-weight: 600; }
  .rmx-count-btn { width: 28px; height: 28px; border-radius: 6px; border: 1px solid #e7e0d8; background: white; cursor: pointer; font-size: 16px; display: inline-flex; align-items: center; justify-content: center; }
  .rmx-count-val { font-family: DM Mono, monospace; font-weight: 600; color: #3c2a1a; min-width: 28px; text-align: center; }
  .rmx-scale-apply { background: #92400e; color: white; border: none; border-radius: 6px; padding: 6px 14px; font-size: 12px; font-weight: 600; cursor: pointer; }
  .rmx-select { border: 1px solid #e7e0d8; border-radius: 6px; padding: 5px 8px; font-size: 13px; color: #3c2a1a; background: white; font-family: DM Mono, monospace; }
  .rmx-small-input { width: 72px; border: 1px solid #e7e0d8; border-radius: 6px; padding: 5px 8px; font-size: 13px; color: #3c2a1a; font-family: DM Mono, monospace; outline: none; }
  .rmx-title-input { font-size: 28px; font-weight: 600; color: #3c2a1a; border: none; background: transparent; width: 100%; font-family: Lora, serif; outline: none; }
  .rmx-btn-fork { background: #065f46; color: white; border: none; border-radius: 8px; padding: 10px 20px; font-size: 13px; font-weight: 600; cursor: pointer; white-space: nowrap; transition: all .2s; }
  .rmx-btn-fork:hover { background: #047857; }
  .rmx-source-link { font-size: 12px; color: #92400e; font-family: DM Mono, monospace; text-decoration: none; }
  .rmx-source-link:hover { text-decoration: underline; }
  .rmx-lib-card { background: white; border: 1px solid #e7e0d8; border-radius: 12px; padding: 20px; display: flex; align-items: flex-start; gap: 16px; margin-bottom: 16px; }
  .rmx-lib-title { font-size: 17px; font-weight: 600; color: #3c2a1a; margin-bottom: 4px; }
  .rmx-lib-meta { font-size: 12px; color: #a8a29e; font-family: DM Mono, monospace; margin-bottom: 8px; }
  .rmx-tag { font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 20px; background: #d1fae5; color: #065f46; margin-left: 8px; }
  .rmx-btn-open { background: #92400e; color: white; border: none; border-radius: 6px; padding: 6px 14px; font-size: 12px; font-weight: 600; cursor: pointer; margin-bottom: 6px; }
  .rmx-empty { text-align: center; padding: 80px 0; color: #a8a29e; }
  .rmx-icon { font-size: 48px; margin-bottom: 12px; }
  .rmx-mb6 { margin-bottom: 24px; }
  .rmx-mb8 { margin-bottom: 32px; }
  .rmx-flex-between { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; margin-bottom: 24px; }
  .rmx-notes-box { background: #fef9f0; border: 1px dashed #fde68a; border-radius: 12px; padding: 20px; }
`;

// ─── Parser ───────────────────────────────────────────────────────────────────

const UNIT_MAP = {
  g:"g", gram:"g", grammer:"g",
  kg:"kg", kilogram:"kg",
  dl:"dl", deciliter:"dl",
  l:"l", liter:"l",
  ml:"ml", milliliter:"ml",
  tsk:"tsk", teskefuld:"tsk", teskefulde:"tsk",
  spsk:"spsk", spiseskefuld:"spsk", spiseskefulde:"spsk",
  stk:"stk", stykker:"stk", stykke:"stk",
  fed:"fed", bundt:"bundt",
  pakke:"pakke", pakker:"pakke",
  nip:"nip", knivspids:"knivspids",
  cup:"cup", cups:"cup",
  tbsp:"spsk", tablespoon:"spsk", tablespoons:"spsk",
  tsp:"tsk", teaspoon:"tsk", teaspoons:"tsk",
  oz:"oz", ounce:"oz", ounces:"oz",
  lb:"lb", pound:"lb", pounds:"lb",
  clove:"fed", cloves:"fed",
  can:"stk", cans:"stk",
  bunch:"bundt", bunches:"bundt",
  slice:"skive", slices:"skive",
  piece:"stk", pieces:"stk",
  pinch:"nip",
};

const FRACS = {"\u00bd":0.5,"\u00bc":0.25,"\u00be":0.75,"\u2153":0.333,"\u2154":0.667,"\u215b":0.125};

function parseIngredient(raw, id) {
  let s = raw.trim();
  for (const [f, v] of Object.entries(FRACS)) s = s.replace(f, " " + v + " ");
  s = s.replace(/(\d+)\s*\/\s*(\d+)/g, (_, a, b) => String(parseFloat(a) / parseFloat(b)));
  s = s.replace(/(\d),(\d)/g, "$1.$2");
  const m = s.match(/^([\d.]+(?:\s+[\d.]+)?)\s*([a-zA-Z\u00e6\u00f8\u00e5\u00c6\u00d8\u00c5]+\.?)?\s+(.+)/);
  if (m) {
    const parts = m[1].trim().split(/\s+/);
    const amount = parts.length === 2 ? parseFloat(parts[0]) + parseFloat(parts[1]) : parseFloat(parts[0]);
    const unitRaw = (m[2] || "").replace(/\.$/, "").toLowerCase();
    const unit = UNIT_MAP[unitRaw] || unitRaw || "stk";
    return { id, amount: Math.round(amount * 100) / 100, unit, name: m[3].trim() };
  }
  return { id, amount: 1, unit: "stk", name: s };
}

function parseYield(val) {
  if (!val) return 4;
  const arr = Array.isArray(val) ? val : [val];
  for (const v of arr) {
    const m = String(v).match(/(\d+)/);
    if (m) return parseInt(m[1]);
  }
  return 4;
}

function flattenSteps(inst) {
  if (!inst) return [];
  if (typeof inst === "string") return inst.split(/\.\s+|\n+/).map(s => s.trim()).filter(s => s.length > 8);
  if (Array.isArray(inst)) {
    return inst.flatMap(item => {
      if (typeof item === "string") return [item.trim()].filter(Boolean);
      if (item["@type"] === "HowToSection" && item.itemListElement) return flattenSteps(item.itemListElement);
      return [(item.text || item.name || "").trim()].filter(Boolean);
    });
  }
  return [];
}

function extractJsonLd(html) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");
  
  // Led efter alle JSON-LD scripts
  const scripts = doc.querySelectorAll('script[type="application/ld+json"], script.yoast-schema-graph');
  
  for (const script of scripts) {
    try {
      // Fjern kommentar-tags, der nogle gange smadrer JSON-formatet
      let content = script.textContent.trim().replace(/<!\[CDATA\[|\]\]>/g, "").replace(/^\/\*.*\*\//g, "");
      let data = JSON.parse(content);
      
      // Yoast SEO (som Valdemarsro bruger) pakker tingene ind i @graph
      let nodes = [];
      if (data["@graph"]) {
        nodes = data["@graph"];
      } else if (Array.isArray(data)) {
        nodes = data;
      } else {
        nodes = [data];
      }
      
      // Led specifikt efter et "Recipe" objekt
      for (const node of nodes) {
        const t = node["@type"];
        if (t === "Recipe" || (Array.isArray(t) && t.includes("Recipe"))) {
          return node; // Vi fandt guld!
        }
      }
    } catch (e) {
      // Ignorer fejl i enkelte scripts
      console.warn("Kunne ikke parse JSON-LD script", e);
    }
  }
  return null;
}

function htmlFallback(html, url) {
  return {
    title: "Kunne ikke finde opskriftsdata",
    source: url, sourceUrl: url, servings: 4,
    ingredients: [{ id: 1, amount: 1, unit: "stk", name: "Siden blokerer automatisk import" }],
    steps: ["Brug venligst knappen 'Indsæt rå tekst ↓' og kopier opskriften manuelt."],
    notes: "",
  };
}

function parseRawText(text) {
  const lines = text.split("\n").map(l => l.trim()).filter(Boolean);
  const title = lines[0] || "Importeret opskrift";
  const ingredients = [], steps = [];
  let mode = "unknown", idC = 1;
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (/ingrediens|hvad skal/i.test(line)) { mode = "ingredients"; continue; }
    if (/fremgangsmåde|sådan gør|trin|steps|instructions/i.test(line)) { mode = "steps"; continue; }
    if (mode !== "steps" && /^[\d\u00bd\u00bc\u00be]/.test(line)) {
      mode = "ingredients";
      ingredients.push(parseIngredient(line, idC++));
    } else if (mode === "steps" || /^\d+[.)]\s/.test(line)) {
      steps.push(line.replace(/^\d+[.)]\s*/, ""));
    } else if (mode === "ingredients" && line.length < 80) {
      ingredients.push({ id: idC++, amount: 1, unit: "stk", name: line });
    }
  }
  return {
    title, source: "Indsat tekst", sourceUrl: "", servings: 4,
    ingredients: ingredients.length ? ingredients : [{ id: 1, amount: 1, unit: "stk", name: "Ukendt ingrediens" }],
    steps: steps.length ? steps : ["Ingen fremgangsmåde fundet – rediger herunder."],
    notes: "",
  };
}

// ─── Rettet Fetch & Parse logik ──────────────────────────────────────────────

async function fetchAndParse(url) {
  const proxies = [
    "https://api.allorigins.win/get?url=" + encodeURIComponent(url),
    "https://corsproxy.io/?url=" + encodeURIComponent(url),
  ];

  let html = null;
  
  for (const proxy of proxies) {
    try {
      const res = await fetch(proxy, { signal: AbortSignal.timeout(10000) });
      if (!res.ok) continue;
      
      const contentType = res.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        const json = await res.json();
        html = json.contents; 
      } else {
        html = await res.text(); 
      }
      
      if (html && html.length > 500) break;
    } catch (err) {
      console.warn(`Proxy fejlede: ${proxy}`);
    }
  }

  if (!html || html.length < 500) {
    throw new Error("Kunne ikke hente opskriften. Siden blokerer os muligvis lige nu.");
  }

  const schema = extractJsonLd(html);
  
  // Hvis vi fandt JSON-LD (hvilket vi burde nu!)
  if (schema) {
    let idC = 1;
    const rawIngs = schema.recipeIngredient || [];
    const ingredients = rawIngs.map(s => parseIngredient(String(s), idC++));
    const steps = flattenSteps(schema.recipeInstructions);
    
    let host = url;
    try { host = new URL(url).hostname.replace("www.", ""); } catch (_) {}
    
    return {
      title: schema.name || "Opskrift",
      source: host, 
      sourceUrl: url,
      servings: parseYield(schema.recipeYield),
      ingredients: ingredients.length ? ingredients : [{ id: 1, amount: 1, unit: "stk", name: "Ingen ingredienser fundet i dataen" }],
      steps: steps.length ? steps : ["Ingen trin fundet i dataen"],
      notes: "",
    };
  }
  
  // Hvis alt fejler, giv op med en pæn besked (i stedet for at vise kommentarer)
  return htmlFallback(html, url);
}

async function parseUrl(url, rawText) {
  if (rawText && rawText.trim().length > 20) return parseRawText(rawText);
  if (!url) throw new Error("Ingen URL eller tekst angivet");
  
  // VIGTIGT: Vi skal "return" resultatet fra fetchAndParse
  return await fetchAndParse(url);
}

// ─── Scale ────────────────────────────────────────────────────────────────────

function scaleByServings(recipe, n) {
  const f = n / recipe.servings;
  return { ...recipe, servings: n, ingredients: recipe.ingredients.map(i => ({ ...i, amount: Math.round(i.amount * f * 100) / 100 })) };
}

function scaleByIngredient(recipe, ingId, newAmt) {
  const base = recipe.ingredients.find(i => i.id === ingId);
  if (!base) return recipe;
  const f = newAmt / base.amount;
  return {
    ...recipe,
    servings: Math.round(recipe.servings * f * 10) / 10,
    ingredients: recipe.ingredients.map(i => ({ ...i, amount: Math.round(i.amount * f * 100) / 100 })),
  };
}

// ─── Storage ──────────────────────────────────────────────────────────────────

function loadLib() {
  try { return window.__rmxLib ? JSON.parse(window.__rmxLib) : []; } catch (_) { return []; }
}
function saveLib(lib) { window.__rmxLib = JSON.stringify(lib); }

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [url, setUrl] = useState("");
  const [rawText, setRawText] = useState("");
  const [showRaw, setShowRaw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [recipe, setRecipe] = useState(null);
  const [library, setLibrary] = useState(() => loadLib());
  const [tab, setTab] = useState("import");
  const [scaleMode, setScaleMode] = useState("servings");
  const [scaleServings, setScaleServings] = useState(4);
  const [scaleIngId, setScaleIngId] = useState(null);
  const [scaleIngAmt, setScaleIngAmt] = useState("");
  const [editingStep, setEditingStep] = useState(null);
  const [notif, setNotif] = useState(null);

  function notify(msg, type) {
    setNotif({ msg, type: type || "ok" });
    setTimeout(() => setNotif(null), 2800);
  }

  async function handleImport() {
    if (!url && !rawText) return;
    setLoading(true);
    try {
      const parsed = await parseUrl(url, rawText);
      setRecipe({ ...parsed });
      setScaleServings(parsed.servings);
      const firstIng = parsed.ingredients[0];
      setScaleIngId(firstIng ? firstIng.id : null);
      setScaleIngAmt(firstIng ? String(firstIng.amount) : "");
      setTab("canvas");
      notify("Opskrift importeret");
    } catch (e) {
      notify(e.message || "Ukendt fejl", "error");
    } finally {
      setLoading(false);
    }
  }

  function applyScale() {
    if (!recipe) return;
    if (scaleMode === "servings") {
      setRecipe(scaleByServings(recipe, scaleServings));
    } else {
      const amt = parseFloat(scaleIngAmt);
      if (!isNaN(amt) && amt > 0) setRecipe(scaleByIngredient(recipe, scaleIngId, amt));
    }
    notify("Skaleret");
  }

  function removeIngredient(id) {
    setRecipe(r => ({ ...r, ingredients: r.ingredients.filter(i => i.id !== id) }));
  }

  function updateIngredient(id, field, value) {
    setRecipe(r => ({
      ...r,
      ingredients: r.ingredients.map(i =>
        i.id === id ? { ...i, [field]: field === "amount" ? parseFloat(value) || 0 : value } : i
      ),
    }));
  }

  function addIngredient() {
    const newId = Date.now();
    setRecipe(r => ({ ...r, ingredients: [...r.ingredients, { id: newId, amount: 1, unit: "stk", name: "Ny ingrediens" }] }));
  }

  function updateStep(idx, val) {
    setRecipe(r => ({ ...r, steps: r.steps.map((s, i) => i === idx ? val : s) }));
  }

  function removeStep(idx) {
    setRecipe(r => ({ ...r, steps: r.steps.filter((_, i) => i !== idx) }));
  }

  function forkRecipe() {
    if (!recipe) return;
    const fork = {
      ...recipe,
      id: Date.now(),
      forkedAt: new Date().toLocaleDateString("da-DK"),
      title: recipe.title + " (min version)",
    };
    const newLib = [fork, ...library];
    setLibrary(newLib);
    saveLib(newLib);
    notify("Gemt i biblioteket som Fork");
  }

  function loadFromLib(item) {
    setRecipe({ ...item });
    setScaleServings(item.servings);
    setTab("canvas");
  }

  function deleteFromLib(id) {
    const newLib = library.filter(r => r.id !== id);
    setLibrary(newLib);
    saveLib(newLib);
  }

  const currentScaleIng = recipe?.ingredients?.find(i => i.id === scaleIngId) || null;

  return (
    <div className="rmx-root">
      <style>{CSS}</style>

      {notif && (
        <div className={"rmx-notif " + notif.type}>{notif.msg}</div>
      )}

      <header className="rmx-header">
        <div className="rmx-header-inner">
          <div>
            <span className="rmx-logo">Recipe<em>Remix</em></span>
            <span className="rmx-logo-sub">/ skalerbar madlavning</span>
          </div>
          <div className="rmx-tabs">
            {["import", "canvas", "library"].map(t => (
              <button
                key={t}
                className={"rmx-tab" + (tab === t ? " active" : "")}
                onClick={() => setTab(t)}
              >
                {t === "import" && "Import"}
                {t === "canvas" && ("Canvas" + (recipe ? " \u270e" : ""))}
                {t === "library" && ("Bibliotek (" + library.length + ")")}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="rmx-main">

        {tab === "import" && (
          <div>
            <div className="rmx-hero rmx-mb8">
              <h1>Hent en opskrift.<br /><em>Gør den til din.</em></h1>
              <p style={{ marginTop: 6 }}>Indsæt et link fra en opskriftside – eller kopier rå tekst direkte ind.</p>
            </div>

            <div className="rmx-card">
              <label className="rmx-label">OPSKRIFT URL</label>
              <div className="rmx-url-row">
                <input
                  className="rmx-input"
                  value={url}
                  onChange={e => setUrl(e.target.value)}
                  placeholder="https://valdemarsro.dk/opskrift/..."
                  onKeyDown={e => { if (e.key === "Enter") handleImport(); }}
                />
                <button className="rmx-btn-ghost" onClick={() => setShowRaw(v => !v)}>
                  {showRaw ? "Skjul tekst" : "Indsæt rå tekst ↓"}
                </button>
              </div>

              {showRaw && (
                <div>
                  <label className="rmx-label" style={{ marginTop: 16 }}>RÅ TEKST FRA OPSKRIFT</label>
                  <textarea
                    className="rmx-textarea"
                    value={rawText}
                    onChange={e => setRawText(e.target.value)}
                    placeholder="Indsæt rå tekst her, fx:\n\nKlassisk pasta\nIngredienser\n400 g spaghetti\n200 g bacon\n\nFremgangsmåde\nKog pastaen i saltet vand..."
                  />
                </div>
              )}

              <button
                className="rmx-btn-main"
                onClick={handleImport}
                disabled={loading || (!url && !rawText)}
              >
                {loading && <span className="spinner" />}
                {loading ? "Henter…" : "\u2726 Clean & Convert"}
              </button>
            </div>

            <div className="rmx-hint">
              <strong>Virker med:</strong> Valdemarsro · Arla · BBC Good Food · AllRecipes · Food Network · Simply Recipes – og alle sider med <code>schema.org/Recipe</code> JSON-LD (langt de fleste opskriftsider).<br />
              Hvis siden blokerer bots, brug <strong>Indsæt rå tekst</strong> og kopier direkte fra din browser.
            </div>
          </div>
        )}

        {tab === "canvas" && !recipe && (
          <div className="rmx-empty">
            <div className="rmx-icon">🍳</div>
            <p>Ingen opskrift endnu – gå til Import-fanen.</p>
          </div>
        )}

        {tab === "canvas" && recipe && (
          <div>
            <div className="rmx-flex-between">
              <div style={{ flex: 1 }}>
                <input
                  className="rmx-title-input"
                  value={recipe.title}
                  onChange={e => setRecipe(r => ({ ...r, title: e.target.value }))}
                />
                {recipe.sourceUrl
                  ? <a className="rmx-source-link" href={recipe.sourceUrl} target="_blank" rel="noreferrer">{"↗ " + (recipe.source || recipe.sourceUrl)}</a>
                  : recipe.source ? <span style={{ fontSize: 12, color: "#a8a29e", fontFamily: "DM Mono, monospace" }}>{recipe.source}</span> : null
                }
              </div>
              <button className="rmx-btn-fork" onClick={forkRecipe}>{"\u2442 Fork & Gem"}</button>
            </div>

            <div className="rmx-scale-panel">
              <span style={{ fontSize: 11, letterSpacing: 1, color: "#a8a29e", fontFamily: "DM Mono, monospace" }}>SKALER EFTER</span>
              <div style={{ display: "flex", gap: 4 }}>
                <button
                  className={"rmx-scale-toggle" + (scaleMode === "servings" ? " active" : "")}
                  onClick={() => setScaleMode("servings")}
                >Personer</button>
                <button
                  className={"rmx-scale-toggle" + (scaleMode === "ingredient" ? " active" : "")}
                  onClick={() => setScaleMode("ingredient")}
                >Ingrediens</button>
              </div>

              {scaleMode === "servings" ? (
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <button className="rmx-count-btn" onClick={() => setScaleServings(n => Math.max(1, n - 1))}>−</button>
                  <span className="rmx-count-val">{scaleServings}</span>
                  <button className="rmx-count-btn" onClick={() => setScaleServings(n => n + 1)}>+</button>
                  <span style={{ fontSize: 13, color: "#78716c" }}>pers.</span>
                </div>
              ) : (
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <select
                    className="rmx-select"
                    value={scaleIngId || ""}
                    onChange={e => {
                      const id = Number(e.target.value);
                      setScaleIngId(id);
                      const ing = recipe.ingredients.find(i => i.id === id);
                      setScaleIngAmt(ing ? String(ing.amount) : "");
                    }}
                  >
                    {recipe.ingredients.map(i => (
                      <option key={i.id} value={i.id}>{i.name}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    className="rmx-small-input"
                    value={scaleIngAmt}
                    onChange={e => setScaleIngAmt(e.target.value)}
                  />
                  {currentScaleIng && (
                    <span style={{ fontSize: 13, color: "#78716c" }}>{currentScaleIng.unit}</span>
                  )}
                </div>
              )}

              <button className="rmx-scale-apply" onClick={applyScale}>Beregn →</button>
              <span style={{ fontSize: 12, color: "#a8a29e" }}>{recipe.servings} pers.</span>
            </div>

            <div className="rmx-card rmx-mb6" style={{ padding: 0, overflow: "hidden" }}>
              <div className="rmx-section-header">
                <span>INGREDIENSER</span>
                <button className="rmx-add-btn" onClick={addIngredient}>+ Tilføj</button>
              </div>
              {(recipe.ingredients || []).map(ing => (
                <div key={ing.id} className="rmx-ing-row">
                  <input
                    type="number"
                    className="rmx-ing-num"
                    value={ing.amount}
                    onChange={e => updateIngredient(ing.id, "amount", e.target.value)}
                  />
                  <input
                    className="rmx-ing-unit"
                    value={ing.unit}
                    onChange={e => updateIngredient(ing.id, "unit", e.target.value)}
                  />
                  <input
                    className="rmx-ing-name"
                    value={ing.name}
                    onChange={e => updateIngredient(ing.id, "name", e.target.value)}
                  />
                  <button className="rmx-del-btn" onClick={() => removeIngredient(ing.id)}>×</button>
                </div>
              ))}
            </div>

            <div className="rmx-card rmx-mb6" style={{ padding: 0, overflow: "hidden" }}>
              <div className="rmx-section-header">
                <span>FREMGANGSMÅDE</span>
                <button
                  className="rmx-add-btn"
                  onClick={() => setRecipe(r => ({ ...r, steps: [...r.steps, "Nyt trin..."] }))}
                >+ Tilføj trin</button>
              </div>
              <ol className="rmx-steps">
                {(recipe.steps || []).map((step, idx) => (
                  <li key={idx} className="rmx-step">
                    <span className="rmx-step-num">{idx + 1}</span>
                    {editingStep === idx
                      ? (
                        <textarea
                          className="rmx-step-edit"
                          value={step}
                          onChange={e => updateStep(idx, e.target.value)}
                          onBlur={() => setEditingStep(null)}
                          autoFocus
                        />
                      ) : (
                        <span
                          className="rmx-step-text"
                          onClick={() => setEditingStep(idx)}
                          title="Klik for at redigere"
                        >{step}</span>
                      )
                    }
                    <button className="rmx-del-btn" onClick={() => removeStep(idx)}>×</button>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rmx-notes-box">
              <label className="rmx-label" style={{ color: "#d97706" }}>MINE NOTER</label>
              <textarea
                className="rmx-notes-area"
                value={recipe.notes}
                onChange={e => setRecipe(r => ({ ...r, notes: e.target.value }))}
                placeholder="Tilføj egne noter, tilpasninger eller tips til dig selv..."
              />
            </div>
          </div>
        )}

        {tab === "library" && (
          <div>
            <div className="rmx-mb8">
              <h2 style={{ fontSize: 24, fontWeight: 600, color: "#3c2a1a", marginBottom: 4 }}>Mit bibliotek</h2>
              <p style={{ color: "#78716c", fontSize: 14 }}>Dine forkede opskrifter – originale links bevaret som reference.</p>
            </div>

            {library.length === 0 && (
              <div className="rmx-empty">
                <div className="rmx-icon">📚</div>
                <p>Ingen gemte opskrifter endnu.<br />Fork en opskrift fra Canvas-fanen.</p>
              </div>
            )}

            {library.map(item => (
              <div key={item.id} className="rmx-lib-card">
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", marginBottom: 4 }}>
                    <span className="rmx-lib-title">{item.title}</span>
                    <span className="rmx-tag">Fork</span>
                  </div>
                  <div className="rmx-lib-meta">
                    {"Gemt " + item.forkedAt + " · " + item.servings + " pers. · " + item.ingredients.length + " ingredienser"}
                  </div>
                  {item.sourceUrl && (
                    <a className="rmx-source-link" href={item.sourceUrl} target="_blank" rel="noreferrer">
                      {"↗ Original: " + item.source}
                    </a>
                  )}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <button className="rmx-btn-open" onClick={() => loadFromLib(item)}>Åbn i Canvas</button>
                  <button className="rmx-del-btn" onClick={() => deleteFromLib(item.id)}>Slet</button>
                </div>
              </div>
            ))}
          </div>
        )}

      </main>
    </div>
  );
}
