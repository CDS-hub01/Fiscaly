const sidebarAvatar = document.getElementById("sidebar-avatar");
const sidebarUserName = document.getElementById("sidebar-user-name");
const sidebarUserEmail = document.getElementById("sidebar-user-email");
const headerAvatar = document.getElementById("header-avatar");
const headerUserName = document.getElementById("header-user-name");
const mobileMenuAvatar = document.getElementById("mobile-menu-avatar");
const mobileMenuUserName = document.getElementById("mobile-menu-user-name");
const mobileMenuUserEmail = document.getElementById("mobile-menu-user-email");
const welcomeUserName = document.getElementById("welcome-user-name");

const getInitials = (name) => {
  const nameParts = name.trim().split(/\s+/).filter(Boolean);
  return nameParts.slice(0, 2).map((part) => part.charAt(0).toUpperCase()).join("") || "U";
};

export const renderUserProfile = (profile) => {
  const displayName = profile.fullName.trim() || "Fiscaly visitor";
  const initials = getInitials(displayName);
  const firstName = displayName.split(/\s+/)[0];

  sidebarAvatar.textContent = initials;
  sidebarUserName.textContent = displayName;
  sidebarUserEmail.textContent = profile.email;

  headerAvatar.textContent = initials;
  headerUserName.textContent = displayName;

  mobileMenuAvatar.textContent = initials;
  mobileMenuUserName.textContent = displayName;
  mobileMenuUserEmail.textContent = profile.email;

  welcomeUserName.textContent = firstName;
};
