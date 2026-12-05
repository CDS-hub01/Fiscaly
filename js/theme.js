const themeButton = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeLabel = document.getElementById("theme-label");
const themeStorageKey = "fiscaly-theme";

const getSavedTheme = () => {
  try { return localStorage.getItem(themeStorageKey); }
  catch { return null; }
};

const saveTheme = (theme) => {
  try { localStorage.setItem(themeStorageKey, theme); }
  catch { /* The dashboard remains usable if storage is unavailable. */ }
};

const applyTheme = (theme) => {
  const selectedTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = selectedTheme;
  themeIcon.textContent = selectedTheme === "dark" ? "☀" : "☾";
  themeLabel.textContent = selectedTheme === "dark" ? "Light mode" : "Dark mode";
  themeButton.title = selectedTheme === "dark" ? "Switch to light mode" : "Switch to dark mode";
};

export const initializeTheme = () => {
  const savedTheme = getSavedTheme();
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme === "light" || savedTheme === "dark"
    ? savedTheme
    : systemPrefersDark ? "dark" : "light";

  applyTheme(initialTheme);

  themeButton.addEventListener("click", () => {
    const currentTheme = document.documentElement.dataset.theme;
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    saveTheme(nextTheme);
  });
};
