// src/lib/ingredientParser.ts

// Units we strip when they appear after a leading quantity
const UNITS = [
  "cup","cups","tbsp","tablespoon","tablespoons","tsp","teaspoon","teaspoons",
  "oz","ounce","ounces","lb","pound","pounds","g","gram","grams","kg","ml","l","liter","liters",
  "clove","cloves","can","cans","package","packages","slice","slices","bag","bags",
  "bunch","bunches","head","heads","pinch"
];

// Words we ignore for search
const DESCRIPTORS = [
  "fresh","dry","dried","extra","virgin","large","small","medium","minced","chopped","finely",
  "roughly","sliced","grated","shredded","peeled","seeded","to","taste","room","temperature",
  "whole","lean","boneless","skinless","optional"
];

const FRACTIONS: Record<string, string> = {
  "½":"1/2","¼":"1/4","¾":"3/4","⅓":"1/3","⅔":"2/3","⅛":"1/8"
};
const normFrac = (s: string) => s.replace(/[½¼¾⅓⅔⅛]/g, m => FRACTIONS[m] ?? m);

// Remove accents: jalapeño -> jalapeno
function stripDiacritics(s: string) {
  try {
    // modern JS engines
    return s.normalize("NFD").replace(/\p{Diacritic}/gu, "");
  } catch {
    // fallback: common replacements
    return s.replace(/ñ/g, "n")
            .replace(/[áàâä]/g,"a").replace(/[éèêë]/g,"e")
            .replace(/[íìîï]/g,"i").replace(/[óòôö]/g,"o")
            .replace(/[úùûü]/g,"u").replace(/ç/g,"c");
  }
}

function fractionToNumber(txt: string): number | null {
  const parts = txt.trim().split(/\s+/);
  let total = 0;
  for (const p of parts) {
    if (/^\d+$/.test(p)) { total += parseInt(p,10); continue; }
    const m = p.match(/^(\d+)[-/](\d+)$/);
    if (m) { const n = +m[1], d = +m[2]; if (d) total += n/d; }
  }
  return total || null;
}

export type ParsedIngredient = {
  display: string;
  search: string;
  qty: number | null;
  unit: string | null;
  notes?: string | null;
};

export function parseIngredient(raw: string): ParsedIngredient {
  // normalize quotes, fractions, accents
  let display = normFrac(raw.replace(/[\u2018\u2019]/g,"'").replace(/[\u201C\u201D]/g,'"').trim());
  display = stripDiacritics(display);

  // drop parentheses into notes
  let notes: string | null = null;
  const paren = display.match(/\(([^)]+)\)/);
  if (paren) { notes = paren[1]; display = display.replace(/\([^)]*\)/g," ").trim(); }

  let lower = display.toLowerCase();

  // remove leading qty (supports "1 1/2", "1/2", "2-1/2", ranges)
  const qtyMatch = lower.match(/^(\d+(?:\s+\d+\/\d+)?|\d+\/\d+|[¼½¾⅓⅔⅛])/);
  const qty = qtyMatch ? fractionToNumber(normFrac(qtyMatch[0])) : null;

  lower = lower.replace(
    /^(\d+(?:\s+\d+\/\d+)?|\d+\/\d+|[¼½¾⅓⅔⅛])\s*(?:to|-|–|—)?\s*(\d+(?:\s+\d+\/\d+)?)?/,
    ""
  ).trim();

  // strip a unit if it immediately follows
  let unit: string | null = null;
  const unitMatch = lower.match(new RegExp(`^(${UNITS.join("|")})\\b`));
  if (unitMatch) {
    unit = unitMatch[1];
    lower = lower.replace(new RegExp(`^${unit}\\b`), "").trim();
  }

  // remove leading "of"
  lower = lower.replace(/^of\s+/, "");

  // keep text before first comma (drop notes)
  lower = lower.split(",")[0].trim();

  // remove descriptors/stopwords and non word chars
  const words = lower
    .replace(/[^a-z0-9\s-]/g," ")
    .split(/\s+/)
    .filter(Boolean)
    .filter(w => !DESCRIPTORS.includes(w));

  // very light singularization with common grocery cases
  let normalized = words.map(w => {
    if (w.endsWith("ies")) return w.slice(0,-3) + "y";      // berries -> berry
    if (/(tomatoes|potatoes|mangoes|heroes|torpedoes)$/.test(w)) {
      return w.replace(/oes$/, "o");                        // tomatoes -> tomato
    }
    if (w.endsWith("s") && !w.endsWith("ss")) return w.slice(0,-1); // buns -> bun
    return w;
  });

  // join + special multiword mappings
  let search = normalized.join(" ").trim();
  search = search
    .replace(/\bextra virgin olive oil\b/,"olive oil")
    .replace(/\bjalapeno pepper\b/,"jalapeno");

  // final guard
  if (!search) search = lower || display.toLowerCase();

  return { display: raw.trim(), search, qty, unit, notes };
}