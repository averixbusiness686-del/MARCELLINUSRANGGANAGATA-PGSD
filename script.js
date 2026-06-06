(function () {
  "use strict";

  // Mobile menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      navLinks.classList.toggle("open");
    });

    document.querySelectorAll(".nav-links a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
      });
    });
  }

  // Active nav link highlight
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(function (a) {
    const href = a.getAttribute("href");
    if (href === currentPath) {
      a.classList.add("active");
    }
  });

  // Fade-up on scroll
  var fadeEls = document.querySelectorAll(".fade-up");
  function handleFade() {
    var trigger = window.innerHeight * 0.88;
    fadeEls.forEach(function (el) {
      if (!el.classList.contains("visible")) {
        var rect = el.getBoundingClientRect();
        if (rect.top < trigger) {
          el.classList.add("visible");
        }
      }
    });

    var timelineItems = document.querySelectorAll(".timeline-item");
    var triggerTL = window.innerHeight * 0.92;
    timelineItems.forEach(function (item) {
      if (!item.classList.contains("visible")) {
        var rect = item.getBoundingClientRect();
        if (rect.top < triggerTL) {
          item.classList.add("visible");
          item.classList.add("active");
        }
      }
    });
  }

  window.addEventListener("scroll", handleFade, { passive: true });
  window.addEventListener("load", handleFade);
  handleFade();

  // Animated counter for evaluasi
  window.animateScore = function (el, target, duration) {
    var start = 0;
    var startTime = null;
    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      el.textContent = Math.floor(progress * target) + "%";
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target + "%";
      }
    }
    requestAnimationFrame(step);
  };
})();
