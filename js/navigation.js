export const initializeNavigation = () => {
  const sidebar = document.querySelector(".sidebar");
  const menuToggle = document.getElementById("mobile-menu-toggle");
  const navigationLinks = document.querySelectorAll(".nav-link");

  const closeMenu = () => {
    sidebar.classList.remove("menu-open");
    menuToggle.dataset.menuState = "closed";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.title = "Open navigation";
    menuToggle.querySelector(".visually-hidden").textContent = "Open navigation";
  };

  const openMenu = () => {
    sidebar.classList.add("menu-open");
    menuToggle.dataset.menuState = "open";
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation");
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

  window.addEventListener("resize", () => {
    if (window.innerWidth > 700) {
      closeMenu();
    }
  });
};
