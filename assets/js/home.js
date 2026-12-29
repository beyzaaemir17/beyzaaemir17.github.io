
/* ==========================================================
   MOBİL MENÜ + PROJE GALERİSİ
   + SAYFA GEÇİŞLERİ + SCROLL ANİMASYONLARI
   ========================================================== */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ---------------- SAYFA AÇILIŞ ANİMASYONU ---------------- */

  function pageEnter() {
    document.body.classList.remove("is-page-leaving");
    document.body.classList.add("is-page-entering");
  }

  pageEnter();

  // Geri/ileri gezinmelerinde sayfayı görünür tut.
  window.addEventListener("pageshow", function () {
    document.body.classList.remove("is-page-leaving");
    document.body.classList.add("is-page-entering");
  });

  /* ---------------- SAYFA GEÇİŞ ANİMASYONU ---------------- */

  if (!reduceMotion) {
    document.addEventListener("click", function (event) {
      var link = event.target.closest("a");

      if (!link) return;

      // Yeni sekme, indirme ve özel bağlantıları atla.
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0 ||
        link.target === "_blank" ||
        link.hasAttribute("download") ||
        link.getAttribute("href") === null
      ) {
        return;
      }

      var url;

      try {
        url = new URL(link.href, window.location.href);
      } catch (error) {
        return;
      }

      // Yalnızca aynı site içindeki farklı sayfalarda çalışır.
      if (url.origin !== window.location.origin) return;

      // Aynı sayfadaki bölüm bağlantılarına müdahale etme.
      if (
        url.pathname === window.location.pathname &&
        url.search === window.location.search
      ) {
        return;
      }

      if (
        url.protocol !== "http:" &&
        url.protocol !== "https:"
      ) {
        return;
      }

      event.preventDefault();

      document.body.classList.add("is-page-leaving");

      window.setTimeout(function () {
        window.location.href = url.href;
      }, 220);
    });
  }

  /* ---------------- SCROLL İLE GÖRÜNME ---------------- */

  function initScrollReveal() {
    var revealElements = document.querySelectorAll(
      [
        "[data-reveal]",
        ".project-panel",
        ".project-hero-grid",
        ".project-github-panel",
        ".project-gallery",
        ".glass-card",
        ".skill-category",
        ".project-card"
      ].join(",")
    );

    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealElements.forEach(function (element) {
        element.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, currentObserver) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach(function (element, index) {
      element.setAttribute("data-reveal", "");

      // Kartların sırayla görünmesini sağlar.
      var delay = (index % 5) * 80;
      element.style.transitionDelay = delay + "ms";

      observer.observe(element);
    });
  }

  initScrollReveal();

  /* ---------------- MOBİL HAMBURGER MENÜ ---------------- */

  var toggle = document.getElementById("menuToggle");
  var menu = document.getElementById("menu");

  if (toggle && menu) {
    function setMenuOpen(open) {
      toggle.setAttribute(
        "aria-expanded",
        open ? "true" : "false"
      );

      menu.classList.toggle("is-open", open);
    }

    toggle.addEventListener("click", function () {
      setMenuOpen(
        toggle.getAttribute("aria-expanded") !== "true"
      );
    });

    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest("#navbar")) {
        setMenuOpen(false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) {
        setMenuOpen(false);
      }
    });
  }

  /* ---------------- PROJE GÖRSEL GALERİSİ ---------------- */

  var galleryTrack = document.querySelector(".gallery-track");
  var previousButton = document.getElementById("galleryPrev");
  var nextButton = document.getElementById("galleryNext");
  var counter = document.getElementById("galleryCounter");

  if (
    galleryTrack &&
    previousButton &&
    nextButton &&
    counter
  ) {
    var slides = Array.prototype.slice.call(
      galleryTrack.querySelectorAll(".gallery-slide")
    );

    var currentSlide = 0;

    function updateGallery() {
      if (!slides.length) return;

      galleryTrack.style.transform =
        "translateX(-" + currentSlide * 100 + "%)";

      counter.textContent =
        (currentSlide + 1) + " / " + slides.length;
    }

    slides.forEach(function (slide) {
      var image = slide.querySelector("img");

      if (image) {
        image.addEventListener("error", function () {
          console.error(
            "Görsel yüklenemedi: " +
            image.getAttribute("src")
          );
        });
      }
    });

    nextButton.addEventListener("click", function () {
      currentSlide = (currentSlide + 1) % slides.length;
      updateGallery();
    });

    previousButton.addEventListener("click", function () {
      currentSlide =
        (currentSlide - 1 + slides.length) % slides.length;

      updateGallery();
    });

    document.addEventListener("keydown", function (event) {
      var tagName = event.target && event.target.tagName;

      if (
        tagName === "INPUT" ||
        tagName === "TEXTAREA" ||
        event.target.isContentEditable
      ) {
        return;
      }

      if (event.key === "ArrowRight") {
        currentSlide = (currentSlide + 1) % slides.length;
        updateGallery();
      }

      if (event.key === "ArrowLeft") {
        currentSlide =
          (currentSlide - 1 + slides.length) % slides.length;

        updateGallery();
      }
    });

    updateGallery();
  }

})();
