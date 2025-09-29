// Translation API service
// Default provider: LibreTranslate (can be overridden via REACT_APP_TRANSLATE_API_URL)
// You may set REACT_APP_TRANSLATE_API_URL and REACT_APP_TRANSLATE_API_KEY in your environment.

const DEFAULT_API_URL = process.env.REACT_APP_TRANSLATE_API_URL || 'https://libretranslate.com/translate';
const API_KEY = process.env.REACT_APP_TRANSLATE_API_KEY || '';

export async function translateText(text, targetLang, sourceLang = 'en') {
  try {
    if (!text || targetLang === sourceLang) return text;

    const res = await fetch(DEFAULT_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        q: text,
        source: sourceLang,
        target: targetLang,
        format: 'text',
        api_key: API_KEY || undefined
      })
    });

    if (!res.ok) {
      const msg = await res.text();
      throw new Error(`Translate API error (${res.status}): ${msg}`);
    }

    const data = await res.json();
    // LibreTranslate returns { translatedText }
    return data.translatedText || text;
  } catch (err) {
    // Fallback: return original text on failure
    console.warn('translateText failed:', err);
    return text;
  }
}

export async function translateBatch(texts, targetLang, sourceLang = 'en') {
  const results = await Promise.all(texts.map((t) => translateText(t, targetLang, sourceLang)));
  return results;
}
