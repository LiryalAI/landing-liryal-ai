"use client";

import { useSyncExternalStore } from "react";

import { DEFAULT_LOCALE, LOCALE_KEY, type Locale } from "./config";
import { dictionaries, type Dictionary } from "./dictionaries";

/** El idioma activo vive en <html lang>; lo fija el script inicial o el selector. */
function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  return () => mo.disconnect();
}
const getSnapshot = (): Locale =>
  document.documentElement.lang === "en" ? "en" : "es";
const getServerSnapshot = (): Locale => DEFAULT_LOCALE;

export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** Idioma del dispositivo: inglés si el navegador empieza por "en"; si no, español. */
export function deviceLocale(): Locale {
  return (navigator.language || "es").toLowerCase().startsWith("en") ? "en" : "es";
}

/** ¿El visitante eligió un idioma a mano? (si no, se sigue el del dispositivo) */
export function hasManualLocale(): boolean {
  try {
    const v = localStorage.getItem(LOCALE_KEY);
    return v === "es" || v === "en";
  } catch {
    return false;
  }
}

/** Vuelve al modo automático: idioma del dispositivo. */
export function setAutoLocale() {
  try {
    localStorage.removeItem(LOCALE_KEY);
  } catch {
    /* sin almacenamiento */
  }
  document.documentElement.lang = deviceLocale();
  document.documentElement.dataset.localeAuto = "1";
}

export function setLocale(locale: Locale) {
  delete document.documentElement.dataset.localeAuto;
  document.documentElement.lang = locale;
  try {
    localStorage.setItem(LOCALE_KEY, locale);
  } catch {
    /* sin almacenamiento: el cambio dura solo esta visita */
  }
}

export function useT(): Dictionary {
  return dictionaries[useLocale()];
}
