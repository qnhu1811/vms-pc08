/**
 * Dashboard Page Script
 * Live clock, refresh feedback, and interactive health donut hover states.
 */
(function () {
  const DAYS_VI = [
    "Chủ Nhật",
    "Thứ Hai",
    "Thứ Ba",
    "Thứ Tư",
    "Thứ Năm",
    "Thứ Sáu",
    "Thứ Bảy",
  ];

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function updateClock() {
    const timeEl = document.getElementById("dashClockTime");
    const dateEl = document.getElementById("dashClockDate");
    if (!timeEl || !dateEl) return;

    const now = new Date();
    timeEl.textContent =
      pad2(now.getHours()) + ":" + pad2(now.getMinutes()) + ":" + pad2(now.getSeconds());
    dateEl.textContent =
      DAYS_VI[now.getDay()] +
      ", " +
      pad2(now.getDate()) +
      " tháng " +
      pad2(now.getMonth() + 1) +
      ", " +
      now.getFullYear();
  }

  function initHealthDonut() {
    const donut = document.getElementById("healthDonut");
    const pctEl = document.getElementById("donutPct");
    const labelEl = document.getElementById("donutLabel");
    if (!donut || !pctEl || !labelEl) return;

    const arcs = donut.querySelectorAll(".donut-arc");
    const hitArcs = donut.querySelectorAll(".donut-hit");
    const legends = document.querySelectorAll(".health-legend-item[data-legend]");

    const resetDefault = function () {
      donut.classList.remove("is-hovering");
      arcs.forEach(function (arc) {
        arc.classList.remove("is-active");
      });
      legends.forEach(function (item) {
        item.classList.remove("is-active");
      });
      pctEl.textContent = "82%";
      labelEl.textContent = "NGOẠI TUYẾN";
      labelEl.classList.remove("is-online");
      labelEl.classList.add("is-offline");
    };

    const activateSegment = function (segment) {
      const targetArc = donut.querySelector('.donut-arc[data-segment="' + segment + '"]');
      if (!targetArc) return;

      donut.classList.add("is-hovering");
      arcs.forEach(function (arc) {
        arc.classList.toggle("is-active", arc === targetArc);
      });
      legends.forEach(function (item) {
        item.classList.toggle("is-active", item.getAttribute("data-legend") === segment);
      });

      pctEl.textContent = targetArc.getAttribute("data-pct") || "82%";
      labelEl.textContent = targetArc.getAttribute("data-label") || "NGOẠI TUYẾN";
      labelEl.classList.toggle("is-online", segment === "online");
      labelEl.classList.toggle("is-offline", segment !== "online");
    };

    hitArcs.forEach(function (hit) {
      const segment = hit.getAttribute("data-segment");
      hit.addEventListener("mouseenter", function () {
        activateSegment(segment);
      });
      hit.addEventListener("mouseleave", resetDefault);
    });

    legends.forEach(function (item) {
      const segment = item.getAttribute("data-legend");
      item.addEventListener("mouseenter", function () {
        activateSegment(segment);
      });
      item.addEventListener("mouseleave", resetDefault);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    window.IOCLayout.init();
    updateClock();
    setInterval(updateClock, 1000);
    initHealthDonut();

    const refreshBtn = document.getElementById("dashRefreshBtn");
    if (refreshBtn) {
      refreshBtn.addEventListener("click", function () {
        const icon = refreshBtn.querySelector(".ioc-icon");
        if (icon) {
          icon.classList.add("ioc-icon-spin");
          setTimeout(function () {
            icon.classList.remove("ioc-icon-spin");
            updateClock();
          }, 600);
        }
      });
    }
  });
})();
