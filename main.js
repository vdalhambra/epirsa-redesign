/* EPIRSA — rediseño conceptual · interacciones (vanilla JS, sin dependencias) */
(function () {
  "use strict";

  /* Header: sombra/borde al hacer scroll */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Menú móvil */
  var nav = document.querySelector(".nav");
  var toggle = document.querySelector(".nav-toggle");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll(".nav-links a").forEach(function (a) {
      a.addEventListener("click", function () { nav.classList.remove("open"); });
    });
  }

  /* Scroll reveal */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* Contador animado para los stats */
  var counters = document.querySelectorAll("[data-count]");
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    var prefix = el.getAttribute("data-prefix") || "";
    var dur = 1400, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = Math.round(target * eased);
      el.textContent = prefix + val.toLocaleString("es-ES") + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window && counters.length) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { animateCount(e.target); cio.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* Año dinámico en el footer */
  var yr = document.querySelectorAll("[data-year]");
  var y = new Date().getFullYear();
  yr.forEach(function (el) { el.textContent = y; });

  /* Formulario de contacto → compone email (sin backend, válido en GitHub Pages) */
  var form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var data = new FormData(form);
      var nombre = (data.get("nombre") || "").toString().trim();
      var empresa = (data.get("empresa") || "").toString().trim();
      var email = (data.get("email") || "").toString().trim();
      var asunto = (data.get("asunto") || "Consulta desde la web").toString().trim();
      var mensaje = (data.get("mensaje") || "").toString().trim();
      var body =
        "Nombre: " + nombre + "\n" +
        "Empresa: " + empresa + "\n" +
        "Email: " + email + "\n\n" +
        mensaje + "\n";
      var href = "mailto:epirsa@epirsa.com" +
        "?subject=" + encodeURIComponent(asunto) +
        "&body=" + encodeURIComponent(body);
      window.location.href = href;
      var ok = form.querySelector(".form-status");
      if (ok) { ok.hidden = false; }
    });
  }
})();
