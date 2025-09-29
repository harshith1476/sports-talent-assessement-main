import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { translateText } from '../../services/translationApi';

// Simple cache in-memory + localStorage to avoid repeated API calls
const memoryCache = new Map();
const STORAGE_KEY = 'translation_cache_v1';

function loadCache() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const obj = JSON.parse(raw);
      Object.entries(obj).forEach(([k, v]) => memoryCache.set(k, v));
    }
  } catch {}
}

function saveCache() {
  const obj = Object.fromEntries(memoryCache.entries());
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(obj)); } catch {}
}

loadCache();

function makeKey(text, lang) {
  // Keep key small and deterministic
  const hash = btoa(unescape(encodeURIComponent(text))).slice(0, 80);
  return `${lang}::${hash}`;
}

export default function Translate({ text, children, inline = false }) {
  const content = text ?? children ?? '';
  const { currentLanguage } = useLanguage();
  const [translated, setTranslated] = useState(content);

  useEffect(() => {
    let cancelled = false;
    async function run() {
      if (!content) { setTranslated(''); return; }
      if (currentLanguage === 'en') { setTranslated(content); return; }
      const key = makeKey(String(content), currentLanguage);
      if (memoryCache.has(key)) {
        setTranslated(memoryCache.get(key));
        return;
      }
      const out = await translateText(String(content), currentLanguage, 'en');
      if (!cancelled) {
        memoryCache.set(key, out);
        saveCache();
        setTranslated(out);
      }
    }
    run();
    return () => { cancelled = true; };
  }, [content, currentLanguage]);

  if (inline) return <>{translated}</>;
  return <span>{translated}</span>;
}
