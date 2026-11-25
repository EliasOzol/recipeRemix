import { useEffect, useRef, useState } from "react";

// ─── CSS ─────────────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;1,400&family=DM+Mono:wght@400;500&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #faf8f5; }
  .rmx-root {
    --bg: #faf8f5; --surface: #ffffff; --ink: #3c2a1a; --ink-2: #57534e; --muted: #78716c;
    --line: #e7e0d8; --line-soft: #f0ebe4;
    --accent: #92400e; --accent-hover: #78350f; --on-accent: #ffffff; --accent-soft: #fef3c7; --accent-line: #fcd34d;
    --focus: #d97706; --heart: #be123c; --danger: #b91c1c; --danger-soft: #fef2f2; --ok: #065f46;
    --serif: Lora, Georgia, serif; --mono: "DM Mono", ui-monospace, monospace;
    color-scheme: light;
    font-family: var(--serif); background: var(--bg); color: var(--ink); min-height: 100vh; line-height: 1.5;
  }
  @media (prefers-color-scheme: dark) {
    body { background: #1a1614; }
    .rmx-root {
      --bg: #1a1614; --surface: #24201d; --ink: #f3ece3; --ink-2: #d6cdc2; --muted: #a8a097;
      --line: #3a332d; --line-soft: #2e2824;
      --accent: #e7a356; --accent-hover: #f0b673; --on-accent: #1a1614; --accent-soft: #3a2a18; --accent-line: #6b4a22;
      --focus: #f59e0b; --heart: #fb7185; --danger: #f87171; --danger-soft: #3a1d1d; --ok: #047857;
      color-scheme: dark;
    }
  }
  .rmx-root :where(button, input, textarea, select) { font: inherit; color: inherit; }
  .rmx-root :focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
  .rmx-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

  .rmx-header { position: sticky; top: 0; z-index: 40; background: var(--bg); border-bottom: 1px solid var(--line); }
  .rmx-header-inner { max-width: 800px; margin: 0 auto; padding: 16px 24px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px 24px; }
  .rmx-logo { font-size: 24px; font-weight: 600; line-height: 1.2; letter-spacing: -0.3px; }
  .rmx-logo em { color: var(--accent); }
  .rmx-tabs { display: flex; gap: 24px; }
  .rmx-tab { display: inline-flex; align-items: center; gap: 8px; padding: 8px 0; border: none; border-bottom: 2px solid transparent; background: none; font-size: 15px; color: var(--muted); cursor: pointer; transition: color .15s, border-color .15s; }
  .rmx-tab:hover:not(:disabled) { color: var(--ink); }
  .rmx-tab[aria-current="page"] { color: var(--accent); border-bottom-color: var(--accent); font-weight: 600; }
  .rmx-tab:disabled { opacity: .4; cursor: not-allowed; }
  .rmx-count { padding: 0 8px; border-radius: 12px; background: var(--accent-soft); color: var(--accent); font-family: var(--mono); font-size: 12px; line-height: 24px; }

  .rmx-main { max-width: 800px; margin: 0 auto; padding: 40px 24px 80px; }
  .rmx-h1 { font-size: 32px; font-weight: 600; line-height: 1.2; letter-spacing: -0.4px; margin-bottom: 8px; }
  .rmx-h2 { font-size: 20px; font-weight: 600; line-height: 1.3; }
  .rmx-lede { font-size: 15px; color: var(--muted); margin-bottom: 32px; }

  .rmx-btn-primary { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 40px; padding: 0 24px; border: none; border-radius: 8px; background: var(--accent); color: var(--on-accent); font-size: 14px; font-weight: 600; cursor: pointer; transition: background-color .15s, transform .1s; }
  .rmx-btn-primary:hover:not(:disabled) { background: var(--accent-hover); }
  .rmx-btn-primary:active:not(:disabled) { transform: scale(.97); }
  .rmx-btn-primary:disabled { opacity: .4; cursor: not-allowed; }

  .rmx-search { display: flex; gap: 8px; }
  .rmx-search-input { flex: 1; min-width: 0; height: 56px; padding: 0 24px; border: 1px solid var(--line); border-radius: 28px; background: var(--surface); font-size: 18px; transition: border-color .15s, box-shadow .15s; }
  .rmx-search-input::placeholder { color: var(--muted); }
  .rmx-search-input:focus { outline: none; border-color: var(--focus); box-shadow: 0 0 0 4px color-mix(in srgb, var(--focus) 20%, transparent); }
  .rmx-search .rmx-btn-primary { height: 56px; padding: 0 32px; border-radius: 28px; font-size: 16px; }
  .rmx-search-note { margin-top: 8px; padding-left: 24px; font-size: 13px; color: var(--muted); }
  .rmx-suggest { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 24px; padding-left: 24px; }
  .rmx-suggest-label { margin-right: 8px; font-size: 13px; color: var(--muted); }
  .rmx-chip { height: 32px; padding: 0 16px; border: 1px solid var(--line); border-radius: 16px; background: transparent; font-size: 14px; color: var(--ink-2); cursor: pointer; transition: background-color .15s, border-color .15s, transform .1s; }
  .rmx-chip:hover { background: var(--surface); border-color: var(--accent-line); }
  .rmx-chip:active { transform: scale(.97); }
  .rmx-status { margin: 32px 0 8px; font-family: var(--mono); font-size: 13px; color: var(--muted); }
  .rmx-error { margin-top: 24px; font-size: 14px; color: var(--danger); }

  .rmx-list { list-style: none; }
  .rmx-row { display: flex; align-items: center; gap: 8px; border-bottom: 1px solid var(--line-soft); }
  .rmx-row-main { flex: 1; min-width: 0; display: flex; align-items: center; gap: 16px; margin: 8px 0 8px -8px; padding: 8px; border: none; border-radius: 8px; background: none; text-align: left; cursor: pointer; transition: background-color .15s, transform .1s; }
  .rmx-row-main:hover:not(:disabled) { background: var(--surface); }
  .rmx-row-main:active:not(:disabled) { transform: scale(.99); }
  .rmx-row-main:disabled { opacity: .6; cursor: progress; }
  .rmx-thumb { width: 64px; height: 64px; flex-shrink: 0; border-radius: 8px; object-fit: cover; background: var(--line-soft); }
  .rmx-row-text { display: flex; flex-direction: column; min-width: 0; }
  .rmx-row-title { font-size: 17px; font-weight: 600; line-height: 1.3; }
  .rmx-row-meta { margin-top: 4px; font-family: var(--mono); font-size: 12px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

  .rmx-heart { flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-width: 40px; height: 40px; padding: 0 8px; border: none; border-radius: 20px; background: none; font-size: 14px; color: var(--muted); cursor: pointer; transition: color .15s, background-color .15s, transform .1s; }
  .rmx-heart svg { width: 20px; height: 20px; }
  .rmx-heart:hover:not(:disabled) { color: var(--heart); background: var(--surface); }
  .rmx-heart[aria-pressed="true"] { color: var(--heart); }
  .rmx-heart:active:not(:disabled) { transform: scale(.9); }
  .rmx-heart:disabled { opacity: .4; cursor: progress; }
  .rmx-heart.labelled { padding: 0 16px; border: 1px solid var(--line); white-space: nowrap; }

  .rmx-import { margin-top: 48px; padding-top: 24px; border-top: 1px solid var(--line); }
  .rmx-import summary { font-size: 15px; color: var(--ink-2); cursor: pointer; transition: color .15s; }
  .rmx-import summary:hover { color: var(--ink); }
  .rmx-import-body { display: flex; flex-direction: column; align-items: flex-start; gap: 16px; margin-top: 16px; }
  .rmx-field { width: 100%; }
  .rmx-field-label { display: block; margin-bottom: 8px; font-size: 13px; font-weight: 600; color: var(--ink-2); }
  .rmx-input { width: 100%; height: 40px; padding: 0 16px; border: 1px solid var(--line); border-radius: 8px; background: var(--surface); font-family: var(--mono); font-size: 14px; transition: border-color .15s; }
  .rmx-textarea { width: 100%; min-height: 160px; padding: 8px 16px; border: 1px solid var(--line); border-radius: 8px; background: var(--surface); font-family: var(--mono); font-size: 13px; line-height: 1.6; resize: vertical; transition: border-color .15s; }
  .rmx-input:focus, .rmx-textarea:focus { outline: none; border-color: var(--focus); }
  .rmx-hint { font-size: 13px; line-height: 1.6; color: var(--muted); }
  .spinner { display: inline-block; width: 16px; height: 16px; border: 2px solid currentColor; border-top-color: transparent; border-radius: 50%; animation: spin .7s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }

  .rmx-recipe-head { display: grid; grid-template-columns: 120px 1fr auto; align-items: center; gap: 24px; margin-bottom: 32px; }
  .rmx-recipe-head.no-img { grid-template-columns: 1fr auto; }
  .rmx-recipe-img { width: 120px; height: 120px; border-radius: 8px; object-fit: cover; }
  .rmx-title-input { width: 100%; padding: 0 0 4px; border: none; border-bottom: 1px solid transparent; background: transparent; font-family: var(--serif); font-size: 32px; font-weight: 600; line-height: 1.2; transition: border-color .15s; }
  .rmx-title-input:hover { border-bottom-color: var(--line); }
  .rmx-title-input:focus { outline: none; border-bottom-color: var(--focus); }
  .rmx-recipe-meta { display: flex; flex-wrap: wrap; gap: 4px 16px; margin-top: 8px; font-family: var(--mono); font-size: 12px; color: var(--muted); }
  .rmx-link { color: var(--accent); text-decoration: none; }
  .rmx-link:hover { text-decoration: underline; }

  .rmx-scale { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; margin-bottom: 40px; padding: 16px 24px; border: 1px solid var(--line); border-radius: 8px; background: var(--surface); }
  .rmx-scale-label { font-size: 14px; font-weight: 600; }
  .rmx-segmented { display: inline-flex; gap: 4px; padding: 4px; border-radius: 8px; background: var(--bg); }
  .rmx-seg { height: 32px; padding: 0 16px; border: none; border-radius: 4px; background: transparent; font-size: 13px; color: var(--muted); cursor: pointer; transition: background-color .15s, color .15s; }
  .rmx-seg:hover { color: var(--ink); }
  .rmx-seg[aria-pressed="true"] { background: var(--surface); color: var(--accent); font-weight: 600; box-shadow: 0 1px 2px rgba(0,0,0,.08); }
  .rmx-inline { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 8px; }
  .rmx-icon-btn { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border: 1px solid var(--line); border-radius: 8px; background: var(--surface); font-size: 16px; line-height: 1; cursor: pointer; transition: background-color .15s, transform .1s; }
  .rmx-icon-btn:hover:not(:disabled) { background: var(--accent-soft); }
  .rmx-icon-btn:active:not(:disabled) { transform: scale(.92); }
  .rmx-icon-btn:disabled { opacity: .4; cursor: not-allowed; }
  .rmx-count-val { min-width: 32px; text-align: center; font-family: var(--mono); font-weight: 500; }
  .rmx-unit { font-size: 13px; color: var(--muted); }
  .rmx-select, .rmx-small-input { height: 32px; padding: 0 8px; border: 1px solid var(--line); border-radius: 8px; background: var(--surface); font-family: var(--mono); font-size: 13px; }
  .rmx-select { max-width: 200px; }
  .rmx-small-input { width: 80px; }
  .rmx-select:focus, .rmx-small-input:focus { outline: none; border-color: var(--focus); }
  .rmx-scale .rmx-btn-primary { height: 32px; padding: 0 16px; font-size: 13px; }
  .rmx-scale-now { margin-left: auto; font-family: var(--mono); font-size: 12px; color: var(--muted); }

  .rmx-panel { margin-bottom: 40px; }
  .rmx-panel-head { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; padding-bottom: 8px; border-bottom: 1px solid var(--line); }
  .rmx-text-btn { padding: 4px 8px; border: none; border-radius: 4px; background: none; font-size: 14px; color: var(--accent); cursor: pointer; transition: background-color .15s; }
  .rmx-text-btn:hover { background: var(--accent-soft); }
  .rmx-ing-row { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line-soft); }
  .rmx-ing-num, .rmx-ing-unit { height: 32px; padding: 0 8px; border: 1px solid var(--line); border-radius: 4px; background: var(--surface); font-family: var(--mono); font-size: 13px; transition: border-color .15s; }
  .rmx-ing-num { width: 72px; text-align: right; }
  .rmx-ing-unit { width: 64px; color: var(--ink-2); }
  .rmx-ing-name { flex: 1; min-width: 0; height: 32px; padding: 0 8px; border: 1px solid transparent; border-radius: 4px; background: transparent; font-size: 15px; transition: border-color .15s, background-color .15s; }
  .rmx-ing-name:hover { border-color: var(--line); }
  .rmx-ing-num:focus, .rmx-ing-unit:focus, .rmx-ing-name:focus { outline: none; border-color: var(--focus); background: var(--surface); }
  .rmx-del { flex-shrink: 0; width: 32px; height: 32px; border: none; border-radius: 4px; background: none; font-size: 18px; color: var(--muted); cursor: pointer; transition: color .15s, background-color .15s; }
  .rmx-del:hover { color: var(--danger); background: var(--danger-soft); }
  .rmx-steps { list-style: none; }
  .rmx-step { display: flex; align-items: flex-start; gap: 16px; padding: 16px 0; border-bottom: 1px solid var(--line-soft); }
  .rmx-step-num { display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; width: 24px; height: 24px; margin-top: 4px; border-radius: 50%; background: var(--accent); color: var(--on-accent); font-family: var(--mono); font-size: 12px; }
  .rmx-step-text { flex: 1; padding: 4px 8px; border: none; border-radius: 4px; background: none; text-align: left; font-size: 15px; line-height: 1.7; cursor: text; transition: background-color .15s; }
  .rmx-step-text:hover { background: var(--surface); }
  .rmx-step-edit { flex: 1; min-height: 96px; padding: 4px 8px; border: 1px solid var(--focus); border-radius: 4px; background: var(--surface); font-size: 15px; line-height: 1.7; resize: vertical; }
  .rmx-step-edit:focus { outline: none; }
  .rmx-notes { width: 100%; min-height: 96px; margin-top: 16px; padding: 8px 16px; border: 1px solid var(--line); border-radius: 8px; background: var(--surface); font-size: 15px; line-height: 1.6; resize: vertical; transition: border-color .15s; }
  .rmx-notes:focus { outline: none; border-color: var(--focus); }

  .rmx-empty { padding: 64px 0; text-align: center; font-size: 15px; line-height: 1.6; color: var(--muted); }
  .rmx-notif { position: fixed; top: 16px; right: 16px; z-index: 100; padding: 8px 16px; border-radius: 8px; font-size: 13px; font-weight: 600; color: #fff; box-shadow: 0 4px 12px rgba(0,0,0,.15); animation: slideIn .2s ease; }
  .rmx-notif.ok { background: var(--ok); }
  .rmx-notif.error { background: #991b1b; }
  @keyframes slideIn { from { transform: translateY(-8px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

  @media (max-width: 600px) {
    .rmx-header-inner { padding: 16px; }
    .rmx-main { padding: 24px 16px 64px; }
    .rmx-h1 { font-size: 28px; }
    .rmx-search-input { height: 48px; padding: 0 16px; font-size: 16px; }
    .rmx-search .rmx-btn-primary { height: 48px; padding: 0 24px; }
    .rmx-search-note, .rmx-suggest { padding-left: 16px; }
    .rmx-recipe-head, .rmx-recipe-head.no-img { grid-template-columns: 1fr auto; gap: 16px; }
    .rmx-recipe-img { grid-column: 1 / -1; width: 100%; height: auto; aspect-ratio: 16 / 9; }
    .rmx-title-input { font-size: 24px; }
    .rmx-heart.labelled .rmx-heart-text { display: none; }
    .rmx-heart.labelled { padding: 0 8px; }
    .rmx-scale { padding: 16px; }
    .rmx-scale-now { margin-left: 0; }
    .rmx-ing-num { width: 64px; }
    .rmx-ing-unit { width: 56px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .rmx-root *, .rmx-root *::before, .rmx-root *::after { transition: none; animation: none; }
  }
`;

// ─── Parser ───────────────────────────────────────────────────────────────────

const UNIT_MAP = {
  g:"g", gr:"g", gram:"g", grammer:"g", grams:"g",
  kg:"kg", kilo:"kg", kilogram:"kg", kilograms:"kg",
  dl:"dl", deciliter:"dl",
  l:"l", liter:"l",
  ml:"ml", milliliter:"ml",
  tsk:"tsk", teskefuld:"tsk", teskefulde:"tsk",
  spsk:"spsk", spiseskefuld:"spsk", spiseskefulde:"spsk",
  stk:"stk", stykker:"stk", stykke:"stk",
  fed:"fed", bundt:"bundt",
  pakke:"pakke", pakker:"pakke",
  "dåse":"dåse", "dåser":"dåse",
  skive:"skive", skiver:"skive",
  nip:"nip", knivspids:"knivspids",
  cup:"cup", cups:"cup",
  tbsp:"spsk", tbsps:"spsk", tbs:"spsk", tblsp:"spsk", tablespoon:"spsk", tablespoons:"spsk",
  tsp:"tsk", tsps:"tsk", teaspoon:"tsk", teaspoons:"tsk",
  oz:"oz", ounce:"oz", ounces:"oz",
  lb:"lb", lbs:"lb", pound:"lb", pounds:"lb",
  clove:"fed", cloves:"fed",
  can:"dåse", cans:"dåse",
  bunch:"bundt", bunches:"bundt",
  slice:"skive", slices:"skive",
  piece:"stk", pieces:"stk",
  pinch:"nip",
};

const FRACS = {"½":0.5,"¼":0.25,"¾":0.75,"⅓":0.333,"⅔":0.667,"⅛":0.125};

const round2 = n => Math.round(n * 100) / 100;

// Returns amount: null for lines without a leading number ("salt og peber"),
// so they are left alone when scaling.
function parseIngredient(raw, id) {
  let s = raw.trim();
  for (const [f, v] of Object.entries(FRACS)) s = s.replaceAll(f, " " + v + " ");
  s = s.replace(/(\d+)\s*\/\s*(\d+)/g, (_, a, b) => String(parseFloat(a) / parseFloat(b)));
  s = s.replace(/(\d),(\d)/g, "$1.$2").replace(/\s+/g, " ").trim();
  const m = s.match(/^([\d.]+(?:\s+[\d.]+)?)\s*([a-zA-ZæøåÆØÅ]+\.?)?\s+(.+)/);
  if (m) {
    const parts = m[1].trim().split(/\s+/);
    const amount = parts.length === 2 ? parseFloat(parts[0]) + parseFloat(parts[1]) : parseFloat(parts[0]);
    const unitRaw = (m[2] || "").replace(/\.$/, "").toLowerCase();
    const unit = UNIT_MAP[unitRaw];
    // An unknown word after the number belongs to the name ("8 Chicken drumsticks").
    const name = unit || !m[2] ? m[3].trim() : m[2] + " " + m[3].trim();
    if (!isNaN(amount)) return { id, amount: round2(amount), unit: unit || "stk", name };
  }
  return { id, amount: null, unit: "", name: s };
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

function pickImage(img) {
  const first = Array.isArray(img) ? img[0] : img;
  if (typeof first === "string") return first;
  return (first && first.url) || "";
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
          return node;
        }
      }
    } catch (e) {
      // Ignorer fejl i enkelte scripts
      console.warn("Kunne ikke parse JSON-LD script", e);
    }
  }
  return null;
}

function htmlFallback(url) {
  return {
    key: "url:" + url,
    title: "Kunne ikke finde opskriftsdata",
    source: url, sourceUrl: url, image: "", tags: [], servings: 4,
    ingredients: [{ id: 1, amount: null, unit: "", name: "Siden blokerer automatisk import" }],
    steps: ["Kopier opskriften fra din browser og indsæt den som tekst under Søg."],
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
    if (mode !== "steps" && /^[\d½¼¾]/.test(line)) {
      mode = "ingredients";
      ingredients.push(parseIngredient(line, idC++));
    } else if (mode === "steps" || /^\d+[.)]\s/.test(line)) {
      steps.push(line.replace(/^\d+[.)]\s*/, ""));
    } else if (mode === "ingredients" && line.length < 80) {
      ingredients.push({ id: idC++, amount: null, unit: "", name: line });
    }
  }
  return {
    key: "text:" + Date.now(),
    title, source: "Indsat tekst", sourceUrl: "", image: "", tags: [], servings: 4,
    ingredients: ingredients.length ? ingredients : [{ id: 1, amount: null, unit: "", name: "Ukendt ingrediens" }],
    steps: steps.length ? steps : ["Ingen fremgangsmåde fundet – rediger herunder."],
    notes: "",
  };
}

// ─── Fetch & Parse (link-import) ─────────────────────────────────────────────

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
    } catch {
      console.warn(`Proxy fejlede: ${proxy}`);
    }
  }

  if (!html || html.length < 500) {
    throw new Error("Kunne ikke hente opskriften. Siden blokerer os muligvis lige nu.");
  }

  const schema = extractJsonLd(html);
  if (!schema) return htmlFallback(url);

  let idC = 1;
  const rawIngs = schema.recipeIngredient || [];
  const ingredients = rawIngs.map(s => parseIngredient(String(s), idC++));
  const steps = flattenSteps(schema.recipeInstructions);

  let host = url;
  try { host = new URL(url).hostname.replace(/^www\./, ""); } catch { /* behold rå URL */ }

  return {
    key: "url:" + url,
    title: schema.name || "Opskrift",
    source: host,
    sourceUrl: url,
    image: pickImage(schema.image),
    tags: [],
    servings: parseYield(schema.recipeYield),
    ingredients: ingredients.length ? ingredients : [{ id: 1, amount: null, unit: "", name: "Ingen ingredienser fundet i dataen" }],
    steps: steps.length ? steps : ["Ingen trin fundet i dataen"],
    notes: "",
  };
}

async function parseUrl(url, rawText) {
  if (rawText && rawText.trim().length > 20) return parseRawText(rawText);
  if (!url) throw new Error("Ingen URL eller tekst angivet");
  return await fetchAndParse(url);
}

// ─── Search (TheMealDB) ──────────────────────────────────────────────────────
// Gratis API med CORS. Opskrifterne kommer fra BBC Good Food, Simply Recipes,
// AllRecipes m.fl. (strSource). Søgning virker kun på engelsk.

const MEALDB = "https://www.themealdb.com/api/json/v1/1/";
const SUGGESTIONS = ["chicken", "pasta", "salmon", "lentils", "curry", "pancakes"];

async function mealdb(path) {
  const res = await fetch(MEALDB + path, { signal: AbortSignal.timeout(10000) });
  if (!res.ok) throw new Error("Søgningen svarede ikke (" + res.status + ")");
  const data = await res.json();
  return data.meals || [];
}

function mealToRecipe(meal) {
  const ingredients = [];
  for (let n = 1; n <= 20; n++) {
    const name = (meal["strIngredient" + n] || "").trim();
    if (!name) continue;
    const measure = (meal["strMeasure" + n] || "").trim();
    ingredients.push(parseIngredient(measure ? measure + " " + name : name, n));
  }
  const steps = (meal.strInstructions || "")
    .split(/\r?\n+/)
    .map(l => l.replace(/^(?:step\s*\d+[.):-]?|\d+[.):])\s*/i, "").trim())
    .filter(l => l.length > 2);

  let source = "TheMealDB", sourceUrl = "";
  if (meal.strSource) {
    try {
      source = new URL(meal.strSource).hostname.replace(/^www\./, "");
      sourceUrl = meal.strSource;
    } catch { /* behold TheMealDB som kilde */ }
  }

  return {
    key: "mealdb:" + meal.idMeal,
    title: meal.strMeal,
    source, sourceUrl,
    image: meal.strMealThumb || "",
    tags: [meal.strCategory, meal.strArea || meal.strCountry].filter(Boolean),
    servings: 4,
    ingredients: ingredients.length ? ingredients : [{ id: 1, amount: null, unit: "", name: "Ingen ingredienser fundet" }],
    steps: steps.length ? steps : ["Ingen fremgangsmåde fundet – tilføj dine egne trin."],
    notes: "",
  };
}

// Søger på rettens navn og på hovedingrediens, og fletter resultaterne.
async function searchRecipes(query) {
  const q = query.trim();
  const [byName, byIngredient] = await Promise.all([
    mealdb("search.php?s=" + encodeURIComponent(q)),
    mealdb("filter.php?i=" + encodeURIComponent(q.toLowerCase().replace(/\s+/g, "_"))).catch(() => []),
  ]);
  const results = byName.map(meal => {
    const recipe = mealToRecipe(meal);
    return { key: recipe.key, mealId: meal.idMeal, title: recipe.title, image: recipe.image, meta: [recipe.source, ...recipe.tags].join(" · "), recipe };
  });
  const seen = new Set(results.map(r => r.key));
  for (const meal of byIngredient) {
    const key = "mealdb:" + meal.idMeal;
    if (seen.has(key)) continue;
    seen.add(key);
    results.push({ key, mealId: meal.idMeal, title: meal.strMeal, image: meal.strMealThumb, meta: "", recipe: null });
  }
  return results.slice(0, 40);
}

async function lookupMeal(id) {
  const [meal] = await mealdb("lookup.php?i=" + encodeURIComponent(id));
  if (!meal) throw new Error("Opskriften findes ikke længere");
  return mealToRecipe(meal);
}

// ─── Scale ────────────────────────────────────────────────────────────────────

function scaleAmounts(recipe, f) {
  return recipe.ingredients.map(i => (i.amount == null ? i : { ...i, amount: round2(i.amount * f) }));
}

function scaleByServings(recipe, n) {
  return { ...recipe, servings: n, ingredients: scaleAmounts(recipe, n / recipe.servings) };
}

function scaleByIngredient(recipe, ingId, newAmt) {
  const base = recipe.ingredients.find(i => i.id === ingId);
  if (!base || !base.amount) return recipe;
  const f = newAmt / base.amount;
  return { ...recipe, servings: Math.round(recipe.servings * f * 10) / 10, ingredients: scaleAmounts(recipe, f) };
}

// ─── Storage ──────────────────────────────────────────────────────────────────

const FAV_KEY = "reciperemix:favorites";

function loadFavs() {
  try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch { return []; }
}

// ─── Small components ─────────────────────────────────────────────────────────

function HeartButton({ active, onClick, disabled, labelled }) {
  const label = active ? "Fjern fra favoritter" : "Tilføj til favoritter";
  return (
    <button
      type="button"
      className={"rmx-heart" + (labelled ? " labelled" : "")}
      aria-pressed={active}
      aria-label={labelled ? undefined : label}
      title={label}
      disabled={disabled}
      onClick={onClick}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
        <path d="M12 20.5l-1.4-1.3C5.4 14.5 2 11.4 2 7.6 2 4.5 4.4 2 7.5 2c1.7 0 3.4.8 4.5 2.1C13.1 2.8 14.8 2 16.5 2 19.6 2 22 4.5 22 7.6c0 3.8-3.4 6.9-8.6 11.6L12 20.5z" />
      </svg>
      {labelled && <span className="rmx-heart-text">{active ? "Favorit" : "Gem som favorit"}</span>}
    </button>
  );
}

function RecipeRow({ title, image, meta, fav, busy, onOpen, onFav }) {
  return (
    <li className="rmx-row">
      <button type="button" className="rmx-row-main" onClick={onOpen} disabled={busy}>
        {image ? <img className="rmx-thumb" src={image} alt="" loading="lazy" /> : <span className="rmx-thumb" />}
        <span className="rmx-row-text">
          <span className="rmx-row-title">{title}</span>
          {meta && <span className="rmx-row-meta">{meta}</span>}
        </span>
        {busy && <span className="spinner" aria-label="Henter" />}
      </button>
      <HeartButton active={fav} disabled={busy} onClick={onFav} />
    </li>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [tab, setTab] = useState("search");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const [searchedFor, setSearchedFor] = useState("");
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [busyKey, setBusyKey] = useState(null);
  const [url, setUrl] = useState("");
  const [rawText, setRawText] = useState("");
  const [importing, setImporting] = useState(false);
  const [recipe, setRecipe] = useState(null);
  const [favs, setFavs] = useState(() => loadFavs());
  const [scaleMode, setScaleMode] = useState("servings");
  const [scaleServings, setScaleServings] = useState(4);
  const [scaleIngId, setScaleIngId] = useState(null);
  const [scaleIngAmt, setScaleIngAmt] = useState("");
  const [editingStep, setEditingStep] = useState(null);
  const [notif, setNotif] = useState(null);
  const searchId = useRef(0);

  useEffect(() => {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(favs)); } catch { /* lager fuldt eller blokeret */ }
  }, [favs]);

  function notify(msg, type) {
    setNotif({ msg, type: type || "ok" });
    setTimeout(() => setNotif(null), 2800);
  }

  const findFav = key => favs.find(f => f.key === key);

  // ── Søg ──
  async function runSearch(term) {
    const q = term.trim();
    if (!q) return;
    const id = ++searchId.current;
    setSearching(true);
    setSearchError("");
    try {
      const found = await searchRecipes(q);
      if (id !== searchId.current) return;
      setResults(found);
      setSearchedFor(q);
    } catch (e) {
      if (id === searchId.current) setSearchError(e.message || "Søgningen fejlede");
    } finally {
      if (id === searchId.current) setSearching(false);
    }
  }

  function openRecipe(r) {
    setRecipe(r);
    setScaleServings(r.servings);
    const first = r.ingredients.find(i => i.amount);
    setScaleIngId(first ? first.id : null);
    setScaleIngAmt(first ? String(first.amount) : "");
    setEditingStep(null);
    setTab("remix");
    window.scrollTo(0, 0);
  }

  async function withResult(res, fn) {
    if (res.recipe) return fn(res.recipe);
    setBusyKey(res.key);
    try {
      fn(await lookupMeal(res.mealId));
    } catch (e) {
      notify(e.message || "Kunne ikke hente opskriften", "error");
    } finally {
      setBusyKey(null);
    }
  }

  function openResult(res) {
    const saved = findFav(res.key);
    if (saved) openRecipe(saved);
    else withResult(res, openRecipe);
  }

  function addFav(r) {
    setFavs(f => [{ ...r, savedAt: new Date().toISOString() }, ...f.filter(x => x.key !== r.key)]);
    notify("Gemt i favoritter");
  }

  function removeFav(key) {
    setFavs(f => f.filter(x => x.key !== key));
    notify("Fjernet fra favoritter");
  }

  function toggleFavResult(res) {
    if (findFav(res.key)) removeFav(res.key);
    else withResult(res, addFav);
  }

  // ── Link/tekst-import ──
  async function handleImport() {
    if (!url.trim() && !rawText.trim()) return;
    setImporting(true);
    try {
      openRecipe(await parseUrl(url.trim(), rawText));
      notify("Opskrift importeret");
    } catch (e) {
      notify(e.message || "Ukendt fejl", "error");
    } finally {
      setImporting(false);
    }
  }

  // ── Remix ──
  // Alle ændringer går gennem updateRecipe, så en favorit altid gemmer din seneste version.
  function updateRecipe(fn) {
    const next = fn(recipe);
    setRecipe(next);
    if (findFav(next.key)) setFavs(fs => fs.map(f => (f.key === next.key ? { ...next, savedAt: f.savedAt } : f)));
  }

  function applyScale() {
    if (!recipe) return;
    if (scaleMode === "servings") {
      updateRecipe(r => scaleByServings(r, scaleServings));
    } else {
      const amt = parseFloat(scaleIngAmt);
      if (isNaN(amt) || amt <= 0) return;
      const next = scaleByIngredient(recipe, scaleIngId, amt);
      updateRecipe(() => next);
      setScaleServings(Math.max(1, Math.round(next.servings)));
    }
    notify("Skaleret");
  }

  function updateIngredient(id, field, value) {
    updateRecipe(r => ({
      ...r,
      ingredients: r.ingredients.map(i => {
        if (i.id !== id) return i;
        if (field !== "amount") return { ...i, [field]: value };
        const n = parseFloat(value);
        return { ...i, amount: isNaN(n) ? null : n };
      }),
    }));
  }

  function toggleFavCurrent() {
    if (findFav(recipe.key)) removeFav(recipe.key);
    else addFav(recipe);
  }

  const currentScaleIng = recipe?.ingredients?.find(i => i.id === scaleIngId) || null;
  const scalable = recipe ? recipe.ingredients.filter(i => i.amount) : [];
  const recipeIsFav = recipe ? Boolean(findFav(recipe.key)) : false;

  const TABS = [["search", "Søg"], ["remix", "Remix"], ["favorites", "Favoritter"]];

  return (
    <div className="rmx-root">
      <style>{CSS}</style>

      {notif && <div className={"rmx-notif " + notif.type} role="status">{notif.msg}</div>}

      <header className="rmx-header">
        <div className="rmx-header-inner">
          <span className="rmx-logo">Recipe<em>Remix</em></span>
          <nav className="rmx-tabs">
            {TABS.map(([id, label]) => (
              <button
                key={id}
                type="button"
                className="rmx-tab"
                aria-current={tab === id ? "page" : undefined}
                disabled={id === "remix" && !recipe}
                onClick={() => setTab(id)}
              >
                {label}
                {id === "favorites" && favs.length > 0 && <span className="rmx-count">{favs.length}</span>}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="rmx-main">

        {tab === "search" && (
          <section>
            <form className="rmx-search" role="search" onSubmit={e => { e.preventDefault(); runSearch(query); }}>
              <label htmlFor="rmx-q" className="rmx-sr">Søg efter opskrifter</label>
              <input
                id="rmx-q"
                type="search"
                className="rmx-search-input"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Søg på engelsk, fx chicken curry"
                autoComplete="off"
              />
              <button type="submit" className="rmx-btn-primary" disabled={searching || !query.trim()}>
                {searching ? "Søger…" : "Søg"}
              </button>
            </form>
            <p className="rmx-search-note">Opskrifter fra BBC Good Food, Simply Recipes, AllRecipes og flere, samlet af TheMealDB.</p>

            {results === null && !searching && !searchError && (
              <div className="rmx-suggest">
                <span className="rmx-suggest-label">Prøv</span>
                {SUGGESTIONS.map(s => (
                  <button key={s} type="button" className="rmx-chip" onClick={() => { setQuery(s); runSearch(s); }}>{s}</button>
                ))}
              </div>
            )}

            {searchError && <p className="rmx-error" role="alert">{searchError}</p>}

            {results && !searchError && (
              <>
                <p className="rmx-status" aria-live="polite">
                  {results.length
                    ? results.length + " opskrifter for “" + searchedFor + "”"
                    : "Ingen opskrifter for “" + searchedFor + "”. Prøv en ingrediens på engelsk, fx salmon."}
                </p>
                <ul className="rmx-list">
                  {results.map(res => (
                    <RecipeRow
                      key={res.key}
                      title={res.title}
                      image={res.image}
                      meta={res.meta}
                      fav={Boolean(findFav(res.key))}
                      busy={busyKey === res.key}
                      onOpen={() => openResult(res)}
                      onFav={() => toggleFavResult(res)}
                    />
                  ))}
                </ul>
              </>
            )}

            <details className="rmx-import">
              <summary>Har du selv et link eller en opskriftstekst?</summary>
              <div className="rmx-import-body">
                <div className="rmx-field">
                  <label className="rmx-field-label" htmlFor="rmx-url">Link til opskrift</label>
                  <input
                    id="rmx-url"
                    className="rmx-input"
                    value={url}
                    onChange={e => setUrl(e.target.value)}
                    placeholder="https://valdemarsro.dk/..."
                    onKeyDown={e => { if (e.key === "Enter") handleImport(); }}
                  />
                </div>
                <div className="rmx-field">
                  <label className="rmx-field-label" htmlFor="rmx-raw">Eller indsæt teksten</label>
                  <textarea
                    id="rmx-raw"
                    className="rmx-textarea"
                    value={rawText}
                    onChange={e => setRawText(e.target.value)}
                    placeholder={"Klassisk pasta\nIngredienser\n400 g spaghetti\n200 g bacon\n\nFremgangsmåde\nKog pastaen i saltet vand..."}
                  />
                </div>
                <p className="rmx-hint">Links virker med sider, der har <code>schema.org/Recipe</code>-data. Blokerer siden import, så kopier teksten ind i stedet.</p>
                <button type="button" className="rmx-btn-primary" onClick={handleImport} disabled={importing || (!url.trim() && !rawText.trim())}>
                  {importing && <span className="spinner" />}
                  {importing ? "Henter…" : "Importer"}
                </button>
              </div>
            </details>
          </section>
        )}

        {tab === "remix" && recipe && (
          <article>
            <div className={"rmx-recipe-head" + (recipe.image ? "" : " no-img")}>
              {recipe.image && <img className="rmx-recipe-img" src={recipe.image} alt="" />}
              <div>
                <label htmlFor="rmx-title" className="rmx-sr">Titel</label>
                <input
                  id="rmx-title"
                  className="rmx-title-input"
                  value={recipe.title}
                  onChange={e => updateRecipe(r => ({ ...r, title: e.target.value }))}
                />
                <p className="rmx-recipe-meta">
                  {recipe.sourceUrl
                    ? <a className="rmx-link" href={recipe.sourceUrl} target="_blank" rel="noreferrer">{"Original: " + recipe.source}</a>
                    : <span>{recipe.source}</span>}
                  {recipe.tags?.length > 0 && <span>{recipe.tags.join(" · ")}</span>}
                  {recipeIsFav && <span>Ændringer gemmes i favoritter</span>}
                </p>
              </div>
              <HeartButton labelled active={recipeIsFav} onClick={toggleFavCurrent} />
            </div>

            <section className="rmx-scale" aria-label="Skalering">
              <span className="rmx-scale-label">Skaler efter</span>
              <div className="rmx-segmented">
                <button type="button" className="rmx-seg" aria-pressed={scaleMode === "servings"} onClick={() => setScaleMode("servings")}>Personer</button>
                <button type="button" className="rmx-seg" aria-pressed={scaleMode === "ingredient"} onClick={() => setScaleMode("ingredient")} disabled={!scalable.length}>Ingrediens</button>
              </div>

              {scaleMode === "servings" ? (
                <div className="rmx-inline">
                  <button type="button" className="rmx-icon-btn" aria-label="Færre personer" disabled={scaleServings <= 1} onClick={() => setScaleServings(n => Math.max(1, n - 1))}>−</button>
                  <span className="rmx-count-val" aria-live="polite">{scaleServings}</span>
                  <button type="button" className="rmx-icon-btn" aria-label="Flere personer" onClick={() => setScaleServings(n => n + 1)}>+</button>
                  <span className="rmx-unit">pers.</span>
                </div>
              ) : (
                <div className="rmx-inline">
                  <select
                    className="rmx-select"
                    aria-label="Ingrediens"
                    value={scaleIngId ?? ""}
                    onChange={e => {
                      const id = Number(e.target.value);
                      setScaleIngId(id);
                      const ing = recipe.ingredients.find(i => i.id === id);
                      setScaleIngAmt(ing ? String(ing.amount) : "");
                    }}
                  >
                    {scalable.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
                  </select>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    className="rmx-small-input"
                    aria-label="Mængde du har"
                    value={scaleIngAmt}
                    onChange={e => setScaleIngAmt(e.target.value)}
                  />
                  {currentScaleIng && <span className="rmx-unit">{currentScaleIng.unit}</span>}
                </div>
              )}

              <button type="button" className="rmx-btn-primary" onClick={applyScale}>Beregn</button>
              <span className="rmx-scale-now">Nu: {recipe.servings} pers.</span>
            </section>

            <section className="rmx-panel">
              <div className="rmx-panel-head">
                <h2 className="rmx-h2">Ingredienser</h2>
                <button
                  type="button"
                  className="rmx-text-btn"
                  onClick={() => updateRecipe(r => ({ ...r, ingredients: [...r.ingredients, { id: Date.now(), amount: null, unit: "", name: "" }] }))}
                >+ Tilføj</button>
              </div>
              {recipe.ingredients.map(ing => (
                <div key={ing.id} className="rmx-ing-row">
                  <input
                    type="number"
                    step="any"
                    className="rmx-ing-num"
                    aria-label={"Mængde " + ing.name}
                    value={ing.amount ?? ""}
                    onChange={e => updateIngredient(ing.id, "amount", e.target.value)}
                  />
                  <input
                    className="rmx-ing-unit"
                    aria-label={"Enhed " + ing.name}
                    value={ing.unit}
                    onChange={e => updateIngredient(ing.id, "unit", e.target.value)}
                  />
                  <input
                    className="rmx-ing-name"
                    aria-label="Ingrediens"
                    placeholder="Ny ingrediens"
                    value={ing.name}
                    onChange={e => updateIngredient(ing.id, "name", e.target.value)}
                  />
                  <button
                    type="button"
                    className="rmx-del"
                    aria-label={"Fjern " + ing.name}
                    onClick={() => updateRecipe(r => ({ ...r, ingredients: r.ingredients.filter(i => i.id !== ing.id) }))}
                  >×</button>
                </div>
              ))}
            </section>

            <section className="rmx-panel">
              <div className="rmx-panel-head">
                <h2 className="rmx-h2">Fremgangsmåde</h2>
                <button
                  type="button"
                  className="rmx-text-btn"
                  onClick={() => { updateRecipe(r => ({ ...r, steps: [...r.steps, ""] })); setEditingStep(recipe.steps.length); }}
                >+ Tilføj trin</button>
              </div>
              <ol className="rmx-steps">
                {recipe.steps.map((step, idx) => (
                  <li key={idx} className="rmx-step">
                    <span className="rmx-step-num">{idx + 1}</span>
                    {editingStep === idx ? (
                      <textarea
                        className="rmx-step-edit"
                        aria-label={"Trin " + (idx + 1)}
                        value={step}
                        onChange={e => updateRecipe(r => ({ ...r, steps: r.steps.map((s, i) => (i === idx ? e.target.value : s)) }))}
                        onBlur={() => setEditingStep(null)}
                        autoFocus
                      />
                    ) : (
                      <button type="button" className="rmx-step-text" title="Klik for at redigere" onClick={() => setEditingStep(idx)}>
                        {step || "Skriv trinnet…"}
                      </button>
                    )}
                    <button
                      type="button"
                      className="rmx-del"
                      aria-label={"Fjern trin " + (idx + 1)}
                      onClick={() => updateRecipe(r => ({ ...r, steps: r.steps.filter((_, i) => i !== idx) }))}
                    >×</button>
                  </li>
                ))}
              </ol>
            </section>

            <section className="rmx-panel">
              <h2 className="rmx-h2"><label htmlFor="rmx-notes">Mine noter</label></h2>
              <textarea
                id="rmx-notes"
                className="rmx-notes"
                value={recipe.notes}
                onChange={e => updateRecipe(r => ({ ...r, notes: e.target.value }))}
                placeholder="Fx: halv chili næste gang, brug kyllingelår i stedet for bryst."
              />
            </section>
          </article>
        )}

        {tab === "favorites" && (
          <section>
            <h1 className="rmx-h1">Favoritter</h1>
            <p className="rmx-lede">Dine gemte opskrifter, med de ændringer du har lavet.</p>
            {favs.length === 0 ? (
              <p className="rmx-empty">Ingen favoritter endnu.<br />Tryk på hjertet ved en opskrift for at gemme den.</p>
            ) : (
              <ul className="rmx-list">
                {favs.map(f => (
                  <RecipeRow
                    key={f.key}
                    title={f.title}
                    image={f.image}
                    meta={[f.source, f.servings + " pers.", "gemt " + new Date(f.savedAt).toLocaleDateString("da-DK")].join(" · ")}
                    fav
                    onOpen={() => openRecipe(f)}
                    onFav={() => removeFav(f.key)}
                  />
                ))}
              </ul>
            )}
          </section>
        )}

      </main>
    </div>
  );
}
