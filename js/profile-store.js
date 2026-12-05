const profilesStorageKey = "fiscaly-demo-profiles";
const activeProfileStorageKey = "fiscaly-demo-active-profile";

const readProfiles = () => {
  try {
    const savedProfiles = localStorage.getItem(profilesStorageKey);
    const parsedProfiles = savedProfiles ? JSON.parse(savedProfiles) : [];

    if (!Array.isArray(parsedProfiles)) return [];

    return parsedProfiles.filter((profile) =>
      profile &&
      typeof profile.id === "string" &&
      typeof profile.fullName === "string" &&
      typeof profile.email === "string"
    );
  } catch {
    return null;
  }
};

const writeProfiles = (profiles) => {
  try {
    localStorage.setItem(profilesStorageKey, JSON.stringify(profiles));
    return true;
  } catch {
    return false;
  }
};

export const createDemoProfile = (fullName, email) => {
  const profiles = readProfiles();

  if (!profiles) {
    return { profile: null, error: "Browser storage is unavailable. Enable site storage and try again." };
  }

  const normalizedName = fullName.trim().replace(/\s+/g, " ");
  const normalizedEmail = email.trim().toLowerCase();

  if (normalizedName.length < 2) {
    return { profile: null, error: "Enter a name with at least two characters." };
  }

  const existingProfile = profiles.find((profile) => profile.email === normalizedEmail);

  if (existingProfile) {
    return { profile: null, error: "A demo profile with this email is already saved in this browser. Continue with that profile instead." };
  }

  const profile = {
    id: globalThis.crypto?.randomUUID?.() || `profile-${Date.now()}`,
    fullName: normalizedName,
    email: normalizedEmail
  };

  if (!writeProfiles([...profiles, profile])) {
    return { profile: null, error: "We couldn't save this demo profile. Check your browser storage settings." };
  }

  return { profile, error: null };
};

export const findDemoProfileByEmail = (email) => {
  const profiles = readProfiles();

  if (!profiles) {
    return { profile: null, error: "Browser storage is unavailable. Enable site storage and try again." };
  }

  const normalizedEmail = email.trim().toLowerCase();
  const profile = profiles.find((savedProfile) => savedProfile.email === normalizedEmail) || null;

  return { profile, error: null };
};

export const startDemoSession = (profileId) => {
  try {
    sessionStorage.setItem(activeProfileStorageKey, profileId);
    return true;
  } catch {
    return false;
  }
};

export const getCurrentDemoProfile = () => {
  try {
    const activeProfileId = sessionStorage.getItem(activeProfileStorageKey);
    if (!activeProfileId) return null;

    const profiles = readProfiles();
    if (!profiles) return null;

    return profiles.find((profile) => profile.id === activeProfileId) || null;
  } catch {
    return null;
  }
};

export const endDemoSession = () => {
  try {
    sessionStorage.removeItem(activeProfileStorageKey);
  } catch {
    // The dashboard can still return to the welcome page if browser storage is restricted.
  }
};
