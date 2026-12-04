/**
 * Shared App Shell Controller
 * Handles sidebar collapse, mobile drawer, and user dropdown menu across app pages.
 */
(function (window) {
  const SIDEBAR_KEY = "ioc_sidebar_collapsed";

  function init() {
    if (window.IOCTheme) {
      window.IOCTheme.init();
    }

    // Restore desktop collapsed state
    if (localStorage.getItem(SIDEBAR_KEY) === "true") {
      document.body.classList.add("sidebar-collapsed");
    }

    const collapseBtn = document.getElementById("sidebarToggleBtn");
    if (collapseBtn) {
      collapseBtn.addEventListener("click", function () {
        const collapsed = document.body.classList.toggle("sidebar-collapsed");
        localStorage.setItem(SIDEBAR_KEY, String(collapsed));
      });
    }

    // Mobile drawer toggle
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const backdrop = document.getElementById("sidebarBackdrop");
    if (mobileMenuBtn) {
      mobileMenuBtn.addEventListener("click", function () {
        document.body.classList.toggle("sidebar-open");
      });
    }
    if (backdrop) {
      backdrop.addEventListener("click", function () {
        document.body.classList.remove("sidebar-open");
      });
    }

    // User dropdown menu
    const userMenuBtn = document.getElementById("userMenuBtn");
    const userDropdown = document.getElementById("userDropdown");
    if (userMenuBtn && userDropdown) {
      userMenuBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        const isOpen = !userDropdown.hidden;
        userDropdown.hidden = isOpen;
        userMenuBtn.setAttribute("aria-expanded", String(!isOpen));
      });

      document.addEventListener("click", function (e) {
        if (!userDropdown.hidden && !userDropdown.contains(e.target) && e.target !== userMenuBtn) {
          userDropdown.hidden = true;
          userMenuBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    // Theme toggle inside user dropdown
    const appThemeToggle = document.getElementById("appThemeToggle");
    if (appThemeToggle && window.IOCTheme) {
      const syncLabel = function () {
        const isDark = window.IOCTheme.getTheme() === "dark";
        const label = appThemeToggle.querySelector("[data-theme-label]");
        const icon = appThemeToggle.querySelector(".ioc-icon");
        if (label) {
          label.textContent = isDark ? "Giao diện Sáng" : "Giao diện Tối";
        }
        if (icon) {
          icon.className = "ioc-icon ioc-icon-md " + (isDark ? "icon-sun" : "icon-moon");
        }
      };

      syncLabel();
      appThemeToggle.addEventListener("click", function () {
        const next = window.IOCTheme.getTheme() === "dark" ? "light" : "dark";
        window.IOCTheme.applyTheme(next);
        syncLabel();
      });
    }

    // Logout action -> return to login page
    document.querySelectorAll("[data-logout], #logoutBtn").forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        sessionStorage.removeItem("ioc_logged_in");
        const target = window.location.pathname.indexOf("/pages/") !== -1
          ? "../login.html"
          : "login.html";
        window.location.href = target;
      });
    });
  }

  window.IOCLayout = { init: init };
})(window);
