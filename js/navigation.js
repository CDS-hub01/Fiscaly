export const initializeNavigation = () => {
  const sidebar = document.querySelector(".sidebar");
  const menuToggle = document.getElementById("mobile-menu-toggle");
  const navigationLinks = document.querySelectorAll(".nav-link");

  // Keep the mobile menu state in one place so every close action stays consistent.
  const closeMenu = () => {
    sidebar.classList.remove("menu-open");
    menuToggle.dataset.menuState = "closed";
    menuToggle.title = "Open navigation";
    menuToggle.querySelector(".visually-hidden").textContent = "Open navigation";
  };

  const openMenu = () => {
    sidebar.classList.add("menu-open");
    menuToggle.dataset.menuState = "open";
    menuToggle.title = "Close navigation";
    menuToggle.querySelector(".visually-hidden").textContent = "Close navigation";
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.dataset.menuState === "open";
    if (isOpen) {
      closeMenu();
      return;
    }
    openMenu();
  });

  navigationLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navigationLinks.forEach((navigationLink) => navigationLink.classList.remove("active"));
      link.classList.add("active");
      closeMenu();
    });
  });

  // Close only when the click happens outside the sidebar, without adding an overlay.
  document.addEventListener("click", (event) => {
    if (!sidebar.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.dataset.menuState === "open") {
      closeMenu();
      menuToggle.focus();
    }
  });

  // A desktop-to-mobile resize should never leave the menu stuck open.
  window.addEventListener("resize", () => {
    if (window.innerWidth > 700) {
      closeMenu();
    }
  });
};
