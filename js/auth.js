import {
  createDemoProfile,
  findDemoProfileByEmail,
  getCurrentDemoProfile,
  startDemoSession
} from "./profile-store.js";

const authForm = document.getElementById("auth-form");
const fullNameField = document.getElementById("full-name-field");
const fullNameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const authSubmitButton = document.getElementById("auth-submit");
const authFeedback = document.getElementById("auth-feedback");
const authTitle = document.getElementById("auth-title");
const authKicker = document.getElementById("auth-kicker");
const authDescription = document.getElementById("auth-description");
const modeSwitchText = document.getElementById("mode-switch-text");
const modeSwitchButton = document.getElementById("mode-switch-button");

let currentMode = "signup";

const showFeedback = (message, state = "error") => {
  authFeedback.textContent = message;
  authFeedback.dataset.state = state;
};

const setMode = (mode) => {
  currentMode = mode;
  const isSignUp = mode === "signup";

  fullNameField.hidden = !isSignUp;
  fullNameInput.required = isSignUp;

  authKicker.textContent = isSignUp ? "GET STARTED" : "WELCOME BACK";
  authTitle.textContent = isSignUp ? "Create your demo profile" : "Continue with your profile";
  authDescription.textContent = isSignUp
    ? "Add your name and email to personalize this browser's dashboard."
    : "Enter the email address you used when saving your demo profile in this browser.";
  authSubmitButton.textContent = isSignUp ? "Create demo profile" : "Continue";
  modeSwitchText.textContent = isSignUp ? "Already saved a profile here?" : "New to Fiscaly on this browser?";
  modeSwitchButton.textContent = isSignUp ? "Continue with profile" : "Create demo profile";
  showFeedback("");
};

const setSubmitting = (isSubmitting) => {
  authSubmitButton.disabled = isSubmitting;
  modeSwitchButton.disabled = isSubmitting;
  authSubmitButton.textContent = isSubmitting
    ? "Please wait..."
    : currentMode === "signup" ? "Create demo profile" : "Continue";
};

const openDashboard = () => {
  window.location.replace(new URL("./index.html", window.location.href).toString());
};

const initializeAuthPage = () => {
  // Preserve the visitor's visual preference across the welcome page and dashboard.
  try {
    const savedTheme = localStorage.getItem("fiscaly-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      document.documentElement.dataset.theme = savedTheme;
    }
  } catch {
    // Theme storage is optional and does not block profile setup.
  }

  if (getCurrentDemoProfile()) {
    openDashboard();
    return;
  }

  modeSwitchButton.addEventListener("click", () => {
    setMode(currentMode === "signup" ? "signin" : "signup");
  });

  authForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!authForm.reportValidity()) return;

    setSubmitting(true);

    const result = currentMode === "signup"
      ? createDemoProfile(fullNameInput.value, emailInput.value)
      : findDemoProfileByEmail(emailInput.value);

    if (result.error) {
      showFeedback(result.error);
      setSubmitting(false);
      return;
    }

    if (!result.profile) {
      showFeedback("No saved demo profile matches that email in this browser. Create a demo profile first.");
      setSubmitting(false);
      return;
    }

    if (!startDemoSession(result.profile.id)) {
      showFeedback("We couldn't start this demo session. Check your browser storage settings.");
      setSubmitting(false);
      return;
    }

    showFeedback("Profile ready. Opening your dashboard...", "success");
    openDashboard();
  });
};

initializeAuthPage();
