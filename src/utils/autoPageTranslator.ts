import { Language } from '../types';

const CACHE_STORAGE_KEY = 'agronex_tx_cache_v1';

// Preserve original text per DOM Text node & input placeholder so switching back to English is lossless
const originalTextMap = new WeakMap<Text, string>();
const originalPlaceholderMap = new WeakMap<HTMLInputElement | HTMLTextAreaElement, string>();

// In-memory + localStorage translation cache: cache[lang][sourceText] = translatedText
let txCache: Record<string, Record<string, string>> = {};
try {
  const saved = localStorage.getItem(CACHE_STORAGE_KEY);
  if (saved) txCache = JSON.parse(saved);
} catch {
  txCache = {};
}

function saveCache() {
  try {
    localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(txCache));
  } catch {
    // ignore storage quota errors
  }
}

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE', 'SVG', 'TEXTAREA']);

function shouldSkipElement(el: Element | null): boolean {
  let curr: Element | null = el;
  while (curr) {
    if (SKIP_TAGS.has(curr.tagName)) return true;
    if (curr.getAttribute('data-no-translate') === 'true') return true;
    curr = curr.parentElement;
  }
  return false;
}

function isTranslatableText(str: string): boolean {
  const trimmed = str.trim();
  if (!trimmed || trimmed.length < 2) return false;
  // Skip pure numbers, currency amounts, symbols, percentages, or timestamps
  if (/^[\d\s₹$%.,:/+\-–—•·|()\[\]{}]+$/.test(trimmed)) return false;
  return true;
}

async function translateBatch(texts: string[], targetLang: Language): Promise<Record<string, string>> {
  if (!txCache[targetLang]) txCache[targetLang] = {};
  const result: Record<string, string> = {};
  const missing: string[] = [];

  for (const t of texts) {
    const cached = txCache[targetLang][t];
    if (cached) {
      result[t] = cached;
    } else if (!missing.includes(t)) {
      missing.push(t);
    }
  }

  if (missing.length === 0) return result;

  // Batch up to 20 strings per request using a safe separator
  const SEP = '\n@@@\n';
  const CHUNK_SIZE = 20;

  for (let i = 0; i < missing.length; i += CHUNK_SIZE) {
    const chunk = missing.slice(i, i + CHUNK_SIZE);
    const joined = chunk.join(SEP);
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(
        targetLang
      )}&dt=t&q=${encodeURIComponent(joined)}`;
      const res = await fetch(url);
      if (!res.ok) continue;
      const data = await res.json();
      const fullTranslated: string = Array.isArray(data?.[0])
        ? data[0].map((part: [string]) => part?.[0] || '').join('')
        : '';

      const parts = fullTranslated.split(/\n?\s*@@@\s*\n?/);
      chunk.forEach((orig, idx) => {
        const translated = (parts[idx] || '').trim();
        if (translated) {
          txCache[targetLang][orig] = translated;
          result[orig] = translated;
        }
      });
    } catch {
      // Network unavailable or blocked; keep original text gracefully
    }
  }

  saveCache();
  return result;
}

export async function applyPageTranslation(targetLang: Language): Promise<void> {
  if (typeof document === 'undefined' || !document.body) return;

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
  const textNodes: Text[] = [];
  let node: Node | null;

  while ((node = walker.nextNode())) {
    const textNode = node as Text;
    if (shouldSkipElement(textNode.parentElement)) continue;
    const raw = textNode.nodeValue || '';
    if (!originalTextMap.has(textNode)) {
      if (!isTranslatableText(raw)) continue;
      originalTextMap.set(textNode, raw);
    }
    textNodes.push(textNode);
  }

  const inputs = Array.from(
    document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input[placeholder], textarea[placeholder]')
  ).filter((el) => !shouldSkipElement(el));

  for (const inp of inputs) {
    if (!originalPlaceholderMap.has(inp) && inp.placeholder) {
      originalPlaceholderMap.set(inp, inp.placeholder);
    }
  }

  // Restore exact originals when switching to English
  if (targetLang === 'en') {
    for (const tn of textNodes) {
      const orig = originalTextMap.get(tn);
      if (orig !== undefined && tn.nodeValue !== orig) {
        tn.nodeValue = orig;
      }
    }
    for (const inp of inputs) {
      const origPh = originalPlaceholderMap.get(inp);
      if (origPh !== undefined && inp.placeholder !== origPh) {
        inp.placeholder = origPh;
      }
    }
    return;
  }

  // Collect all unique original trimmed strings to translate
  const uniqueStrings = new Set<string>();
  for (const tn of textNodes) {
    const orig = originalTextMap.get(tn);
    if (orig) {
      const trimmed = orig.trim();
      if (isTranslatableText(trimmed)) uniqueStrings.add(trimmed);
    }
  }
  for (const inp of inputs) {
    const origPh = originalPlaceholderMap.get(inp);
    if (origPh && isTranslatableText(origPh.trim())) {
      uniqueStrings.add(origPh.trim());
    }
  }

  if (uniqueStrings.size === 0) return;

  const translatedMap = await translateBatch(Array.from(uniqueStrings), targetLang);

  for (const tn of textNodes) {
    const orig = originalTextMap.get(tn);
    if (!orig) continue;
    const trimmed = orig.trim();
    const translated = translatedMap[trimmed];
    if (translated) {
      const leading = orig.match(/^\s*/)?.[0] || '';
      const trailing = orig.match(/\s*$/)?.[0] || '';
      const nextVal = `${leading}${translated}${trailing}`;
      if (tn.nodeValue !== nextVal) {
        tn.nodeValue = nextVal;
      }
    }
  }

  for (const inp of inputs) {
    const origPh = originalPlaceholderMap.get(inp);
    if (!origPh) continue;
    const translatedPh = translatedMap[origPh.trim()];
    if (translatedPh && inp.placeholder !== translatedPh) {
      inp.placeholder = translatedPh;
    }
  }
}
