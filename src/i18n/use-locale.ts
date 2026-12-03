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

export function setLocale(locale: Locale) {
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
