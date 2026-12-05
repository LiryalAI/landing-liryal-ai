export const LOCALES = ["es", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "es";
export const LOCALE_KEY = "liryal-locale";

/**
 * Script inline (antes del primer pintado): usa el idioma guardado o, si no hay,
 * el del navegador (inglés si empieza por "en", si no español).
 */
export const localeInitScript = `try{var l=localStorage.getItem('${LOCALE_KEY}');if(l!=='es'&&l!=='en'){l=(navigator.language||'es').toLowerCase().indexOf('en')===0?'en':'es';document.documentElement.dataset.localeAuto='1'}document.documentElement.lang=l}catch(e){}`;
