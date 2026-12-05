export const LOCALES = ["es", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "es";
export const LOCALE_KEY = "liryal-locale";

/**
 * Script inline (antes del primer pintado): usa el idioma guardado o, si no hay,
 * el del navegador (inglés si empieza por "en", si no español).
 * Los rastreadores (Googlebot, Bing, buscadores de IA) ven siempre español,
 * para no mezclar idiomas en las URLs indexadas.
 */
export const localeInitScript = `try{var b=/bot|crawl|spider|slurp|google|bing|gpt|oai|perplexity|claude|facebookexternalhit|whatsapp|linkedin/i.test(navigator.userAgent||'');var l=localStorage.getItem('${LOCALE_KEY}');if(l!=='es'&&l!=='en'){l=!b&&(navigator.language||'es').toLowerCase().indexOf('en')===0?'en':'es';if(!b)document.documentElement.dataset.localeAuto='1'}document.documentElement.lang=l}catch(e){}`;
