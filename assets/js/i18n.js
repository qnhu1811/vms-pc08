/**
 * Lightweight Shared i18n Helper
 * Pages call IOCI18n.init(translations) to wire up [data-i18n] elements.
 */
(function (window) {
  const STORAGE_KEY = "ioc_lang";
  let currentDict = { vi: {}, en: {} };

  function getLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "en" ? "en" : "vi";
  }

  function t(key) {
    const lang = getLang();
    return (currentDict[lang] && currentDict[lang][key]) || key;
  }

  function applyLang(lang) {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang === "en" ? "en" : "vi-VN";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (currentDict[lang] && currentDict[lang][key] !== undefined) {
        el.textContent = currentDict[lang][key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      if (currentDict[lang] && currentDict[lang][key] !== undefined) {
        el.setAttribute("placeholder", currentDict[lang][key]);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      if (currentDict[lang] && currentDict[lang][key] !== undefined) {
        el.setAttribute("aria-label", currentDict[lang][key]);
      }
    });

    document.querySelectorAll("#langSwitch button[data-lang]").forEach(function (btn) {
      const isActive = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("on", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    if (window.IOCTheme) {
      window.IOCTheme.refreshLabel();
    }
  }

  function init(translations) {
    currentDict = translations || { vi: {}, en: {} };
    applyLang(getLang());

    document.querySelectorAll("#langSwitch button[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLang(btn.getAttribute("data-lang"));
      });
    });
  }

  window.IOCI18n = {
    init: init,
    getLang: getLang,
    applyLang: applyLang,
    t: t,
  };
})(window);
