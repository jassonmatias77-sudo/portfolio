/* Portfólio J.M. Pedrosa — script mínimo, sem dependências.
   Apenas progressivo: o site funciona 100% sem JavaScript. */
(function () {
  "use strict";

  // Ano do rodapé
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Menu mobile
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Reveal on scroll (respeita prefers-reduced-motion via CSS)
  var reveals = document.querySelectorAll(".card, .hero-stats div, .prose, .method");
  reveals.forEach(function (el) { el.classList.add("reveal"); });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("visible"); });
  }

  // Link ativo na nav conforme a seção visível
  var sections = document.querySelectorAll("section[id]");
  var navAs = document.querySelectorAll(".nav-links a");
  if ("IntersectionObserver" in window && sections.length) {
    var io2 = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navAs.forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
          });
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach(function (s) { io2.observe(s); });
  }
})();