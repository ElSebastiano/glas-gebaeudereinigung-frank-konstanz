(function () {
  "use strict";

  /* Mobile nav toggle */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Scroll-linked hero background parallax */
  var heroBg = document.querySelector(".hero-bg");
  var heroGrid = document.querySelector(".hero-bg-grid");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (heroBg && !reduceMotion) {
    var ticking = false;
    var onScroll = function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          var y = window.scrollY || 0;
          heroBg.style.transform = "translateY(" + Math.min(y * 0.18, 120) + "px)";
          if (heroGrid) {
            heroGrid.style.transform = "translateY(" + Math.min(y * 0.08, 60) + "px)";
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Contact form -> mailto fallback (static site, no backend) */
  var form = document.querySelector("#angebot-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var name = data.get("name") || "";
      var email = data.get("email") || "";
      var telefon = data.get("telefon") || "";
      var objektart = data.get("objektart") || "";
      var leistung = data.get("leistung") || "";
      var ort = data.get("ort") || "";
      var nachricht = data.get("nachricht") || "";

      var subject = "Angebotsanfrage über die Website – " + objektart;
      var body =
        "Name: " + name + "\n" +
        "E-Mail: " + email + "\n" +
        "Telefon: " + telefon + "\n" +
        "Objektart: " + objektart + "\n" +
        "Gewünschte Leistung: " + leistung + "\n" +
        "Ort: " + ort + "\n\n" +
        "Nachricht:\n" + nachricht;

      var mailto =
        "mailto:info@gebaeudereinigung-frank.de?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

      window.location.href = mailto;

      var status = document.querySelector("#form-status");
      if (status) {
        status.textContent =
          "Ihr E-Mail-Programm öffnet sich mit den ausgefüllten Angaben. Bitte senden Sie die E-Mail dort final ab.";
        status.classList.add("ok");
      }
    });
  }

  /* Footer year */
  var yearEl = document.querySelector("#current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
