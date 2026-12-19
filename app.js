/* Prikshit Chaudhary - homepage behaviour (no dependencies) */
(function () {
  "use strict";

  var root = document.documentElement;

  /* ---------------------------------------------------------------- theme */
  var toggle = document.querySelector(".theme-toggle");

  function setTheme(theme, persist) {
    root.dataset.theme = theme;
    if (toggle) {
      var dark = theme === "dark";
      toggle.setAttribute("aria-pressed", dark ? "true" : "false");
      toggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    }
    if (persist) {
      try { localStorage.setItem("theme", theme); } catch (e) { /* storage unavailable */ }
    }
  }

  if (toggle) {
    setTheme(root.dataset.theme === "light" ? "light" : "dark", false);
    toggle.addEventListener("click", function () {
      setTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
    });
  }

  /* Dark is the default; the OS colour scheme is intentionally ignored.
     Light is used only after the visitor explicitly toggles to it. */

  /* ---------------------------------------------------------------- mobile menu */
  var menuBtn = document.getElementById("menu-toggle");
  var nav = document.getElementById("site-nav");

  function isOpen() {
    return !!nav && nav.classList.contains("is-open");
  }

  function setMenu(open) {
    if (!menuBtn || !nav) return;
    nav.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      setMenu(!isOpen());
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", function (e) {
      if ((e.key === "Escape" || e.key === "Esc") && isOpen()) {
        setMenu(false);
        menuBtn.focus();
      }
    });

    /* Reset the menu when the layout returns to the inline desktop nav. */
    if (window.matchMedia) {
      var wide = window.matchMedia("(min-width: 851px)");
      var onWide = function (e) { if (e.matches) setMenu(false); };
      if (wide.addEventListener) wide.addEventListener("change", onWide);
      else if (wide.addListener) wide.addListener(onWide);
    }
  }

  /* ---------------------------------------------------------------- footer year */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
