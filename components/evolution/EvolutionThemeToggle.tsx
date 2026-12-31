"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export const EVO_THEME_STORAGE_KEY = "rankftv-evo-theme";
export const EVO_THEME_EVENT = "evo-theme-change";

export type EvolutionTheme = "light" | "dark";

export function readStoredEvolutionTheme(): EvolutionTheme {
  try {
    return window.localStorage.getItem(EVO_THEME_STORAGE_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

export function writeEvolutionTheme(theme: EvolutionTheme) {
  try {
    window.localStorage.setItem(EVO_THEME_STORAGE_KEY, theme);
  } catch {
    // Ignora bloqueio de localStorage em modo privado.
  }
  window.dispatchEvent(new CustomEvent<EvolutionTheme>(EVO_THEME_EVENT, { detail: theme }));
}

export function EvolutionThemeToggle() {
  const [theme, setTheme] = useState<EvolutionTheme>("dark");

  useEffect(() => {
    const sync = () => setTheme(readStoredEvolutionTheme());
    const frame = window.requestAnimationFrame(sync);
    const onThemeChange = (event: Event) => {
      const next = (event as CustomEvent<EvolutionTheme>).detail;
      if (next === "dark" || next === "light") setTheme(next);
    };
    window.addEventListener(EVO_THEME_EVENT, onThemeChange);
    window.addEventListener("storage", sync);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener(EVO_THEME_EVENT, onThemeChange);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const isDark = theme === "dark";
  const toggle = () => {
    const next: EvolutionTheme = isDark ? "light" : "dark";
    setTheme(next);
    writeEvolutionTheme(next);
  };

  return (
    <button
      type="button"
      className={`evo-theme-toggle${isDark ? " is-dark" : ""}`}
      onClick={toggle}
      aria-pressed={isDark}
      title={isDark ? "Mudar para modo claro" : "Ativar modo noturno Carbon"}
    >
      <span>{isDark ? <Sun size={15} /> : <Moon size={15} />}</span>
      <strong>{isDark ? "Modo claro" : "Carbon Dark"}</strong>
    </button>
  );
}
