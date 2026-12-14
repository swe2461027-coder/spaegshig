/* Загвар (theme): light | dark
   Хэрэглэгч өмнө нь сонголт хийгээгүй бол анх удаа системийн тохиргоогоор эхэлнэ. */

const STORAGE_KEY = "theme";
export const THEMES = ["light", "dark"];

const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

// Хадгалагдсан сонголтыг авна. Байхгүй бол системийн тохиргоогоор анхны утгыг тодорхойлно.
export function getThemePreference() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (THEMES.includes(saved)) return saved;
  } catch {
    /* localStorage байхгүй бол доорх анхны утгыг ашиглана */
  }
  return darkQuery.matches ? "dark" : "light";
}

// <html data-theme="light|dark" data-theme-pref="light|dark">
export function applyTheme() {
  const theme = getThemePreference();
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.setAttribute("data-theme-pref", theme);
}

export function setThemePreference(preference) {
  if (!THEMES.includes(preference)) return;
  try {
    localStorage.setItem(STORAGE_KEY, preference);
  } catch {
    /* хадгалах боломжгүй бол зөвхөн энэ удаагийн сонголт хүчинтэй */
  }
  const root = document.documentElement;
  root.setAttribute("data-theme", preference);
  root.setAttribute("data-theme-pref", preference);
}

// Апп эхлэхэд нэг удаа дуудна.
export function initTheme() {
  applyTheme();
}
