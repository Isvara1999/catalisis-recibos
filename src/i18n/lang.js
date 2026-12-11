import { createContext, useContext } from "react";
import { T } from "./translations";

export const LANGS = ["es", "en"];

export const LangContext = createContext({ lang: "es", t: T.es });

/** Devuelve { lang, t } del idioma activo. */
export function useLang() {
  return useContext(LangContext);
}

/** Idioma inicial según el navegador: español si es "es-*", inglés en cualquier otro caso. */
export function detectLang() {
  const nav = typeof navigator !== "undefined" ? navigator.language : "";
  return (nav || "").toLowerCase().startsWith("es") ? "es" : "en";
}

/**
 * Resuelve un texto que puede ser un string simple o un objeto { es, en }.
 * Los textos que el usuario edita se guardan como string y ya no cambian con el idioma.
 */
export function tx(value, lang) {
  if (value && typeof value === "object") return value[lang] ?? value.es;
  return value;
}
