/**
 * Shared Theme Controller
 * Persists light/dark mode in localStorage and syncs html[data-theme].
 */
(function (window) {
  const STORAGE_KEY = "ioc_theme";

  function getTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "dark" ? "dark" : "light";
  }

  function updateButton(btn, theme) {
    if (!btn) return;
    const lang = document.documentElement.lang.startsWith("en") ? "en" : "vi";
    const labels = {
      vi: {
        light: "Chuyển sang giao diện Tối",
        dark: "Chuyển sang giao diện Sáng",
      },
      en: {
        light: "Switch to Dark mode",
        dark: "Switch to Light mode",
      },
    };
    const label = labels[lang][theme];
    const iconClass = theme === "dark" ? "icon-sun" : "icon-moon";
    btn.innerHTML = '<span class="ioc-icon ioc-icon-md ' + iconClass + '" aria-hidden="true"></span>';
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEY, theme);
    updateButton(document.getElementById("themeToggle"), theme);
  }

  function init() {
    const current = getTheme();
    applyTheme(current);

    const btn = document.getElementById("themeToggle");
    if (btn) {
      btn.addEventListener("click", function () {
        const next = getTheme() === "dark" ? "light" : "dark";
        applyTheme(next);
      });
    }
  }

  window.IOCTheme = {
    init: init,
    getTheme: getTheme,
    applyTheme: applyTheme,
    refreshLabel: function () {
      updateButton(document.getElementById("themeToggle"), getTheme());
    },
  };
})(window);
