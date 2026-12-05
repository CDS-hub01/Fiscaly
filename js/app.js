import { financialData } from "./data/demo-data.js";
import { initializeTheme } from "./theme.js";
import { initializeNavigation } from "./navigation.js";
import { renderDashboard } from "./dashboard.js";
import { renderCashflowChart } from "./charts.js";
import { getCurrentProfile, signOutCurrentProfile } from "./auth-session.js";
import { renderUserProfile } from "./profile.js";

const signOutButtons = document.querySelectorAll("[data-sign-out]");

const initializeApp = () => {
  const profile = getCurrentProfile();

  if (!profile) return;

  renderUserProfile(profile);
  initializeTheme();
  initializeNavigation();
  renderDashboard(financialData);
  renderCashflowChart(financialData.cashflow);

  signOutButtons.forEach((button) => {
    button.addEventListener("click", () => {
      signOutCurrentProfile();
      window.location.replace("./auth.html");
    });
  });
};

initializeApp();
