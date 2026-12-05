import { financialData } from "./data/demo-data.js";
import { initializeTheme } from "./theme.js";
import { initializeNavigation } from "./navigation.js";
import { renderDashboard } from "./dashboard.js";
import { renderCashflowChart } from "./charts.js";
import { getCurrentProfile, signOutCurrentProfile } from "./auth-session.js";
import { renderUserProfile } from "./profile.js";

const signOutButton = document.getElementById("sign-out-button");

const initializeApp = () => {
  const profile = getCurrentProfile();

  if (!profile) return;

  renderUserProfile(profile);
  initializeTheme();
  initializeNavigation();
  renderDashboard(financialData);
  renderCashflowChart(financialData.cashflow);

  signOutButton.addEventListener("click", () => {
    signOutCurrentProfile();
    window.location.replace("./auth.html");
  });
};

initializeApp();
