import { endDemoSession, getCurrentDemoProfile } from "./profile-store.js";

export const getCurrentProfile = () => {
  const profile = getCurrentDemoProfile();

  if (!profile) {
    window.location.replace("./auth.html");
    return null;
  }

  return profile;
};

export const signOutCurrentProfile = () => {
  endDemoSession();
};
