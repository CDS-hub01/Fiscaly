const themeButtons = document.querySelectorAll("[data-theme-toggle]");
const themeStorageKey = "fiscaly-theme";

const getSavedTheme = () => {
  try {
    return localStorage.getItem(themeStorageKey);
  } catch {
    return null;
  }
};

const saveTheme = (theme) => {
  try {
    localStorage.setItem(themeStorageKey, theme);
  } catch {
    // The dashboard remains usable if browser storage is unavailable.
  }
};

const applyTheme = (theme) => {
  const selectedTheme = theme === "dark" ? "dark" : "light";
  const nextLabel = selectedTheme === "dark" ? "Light mode" : "Dark mode";
  const nextIcon = selectedTheme === "dark" ? "☀" : "☾";
  const nextTitle = selectedTheme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  document.documentElement.dataset.theme = selectedTheme;

  themeButtons.forEach((button) => {
    button.title = nextTitle;
    button.querySelector("[data-theme-icon]").textContent = nextIcon;
    button.querySelector("[data-theme-label]").textContent = nextLabel;
  });
};

export const initializeTheme = () => {
  const savedTheme = getSavedTheme();
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  const initialTheme = savedTheme === "light" || savedTheme === "dark"
    ? savedTheme
    : systemPrefersDark ? "dark" : "light";

  applyTheme(initialTheme);

  themeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const currentTheme = document.documentElement.dataset.theme;
      const nextTheme = currentTheme === "dark" ? "light" : "dark";

      applyTheme(nextTheme);
      saveTheme(nextTheme);
    });
  });
};
