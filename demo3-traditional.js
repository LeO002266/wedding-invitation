// Smooth scroll for in-page navigation
document.querySelectorAll('.nav-links a[href^="#"]').forEach(function (link) {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    var id = this.getAttribute("href").substring(1);
    var section = document.getElementById(id);
    if (!section) return;
    var offset = 78;
    var y = section.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: y, behavior: "smooth" });
  });
});

// Envelope opening animation
(function () {
  var overlay = document.getElementById("envelopeOverlay");
  var envelope = document.getElementById("envelope");
  if (!overlay || !envelope) return;

  function openEnvelope() {
    envelope.classList.add("opened");
    setTimeout(function () {
      overlay.classList.add("hidden");
    }, 800);
  }

  envelope.addEventListener("click", openEnvelope);
})();

// Print / Save PDF (from invite hero)
(function () {
  var btn = document.getElementById("printInvite");
  if (!btn) return;
  btn.addEventListener("click", function () {
    window.print();
  });
})();

// Shehnai audio controls
(function () {
  var audio = document.getElementById("shehnaiAudio");
  var toggle = document.getElementById("audioToggle");
  var label = document.getElementById("audioLabel");
  if (!audio || !toggle || !label) return;

  var isPlaying = false;

  toggle.addEventListener("click", function () {
    if (!isPlaying) {
      var playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(function () {
            isPlaying = true;
            label.textContent = "Pause shehnai";
          })
          .catch(function () {
            label.textContent = "Tap to enable sound";
          });
      }
    } else {
      audio.pause();
      isPlaying = false;
      label.textContent = "Play shehnai";
    }
  });
})();

// Countdown to wedding day (shown in hero card)
(function () {
  var out = document.getElementById("countdownValue");
  if (!out) return;

  // Event time: 12 Oct 2026, 8:00 PM (local time)
  var target = new Date(2026, 9, 12, 20, 0, 0, 0);

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function render() {
    var now = new Date();
    var diff = target.getTime() - now.getTime();
    if (diff <= 0) {
      out.textContent = "Today!";
      return;
    }
    var totalSeconds = Math.floor(diff / 1000);
    var days = Math.floor(totalSeconds / 86400);
    var hours = Math.floor((totalSeconds % 86400) / 3600);
    var mins = Math.floor((totalSeconds % 3600) / 60);
    out.textContent = days + " days • " + pad2(hours) + "h " + pad2(mins) + "m";
  }

  render();
  setInterval(render, 30000);
})();

// Falling flower animation
(function () {
  var maxFlowers = window.innerWidth < 600 ? 16 : 32;
  for (var i = 0; i < maxFlowers; i++) {
    createFlower(i * 900);
  }

  function createFlower(delay) {
    var fl = document.createElement("div");
    fl.className = "floating-flower";
    resetFlower(fl, true);
    fl.style.animationDuration = 16 + Math.random() * 12 + "s";
    fl.style.animationDelay = (delay / 1000).toFixed(2) + "s";
    document.body.appendChild(fl);
    fl.addEventListener("animationiteration", function () {
      resetFlower(fl, false);
    });
  }

  function resetFlower(fl, initial) {
    var startX = Math.random() * 100;
    var drift = (Math.random() - 0.5) * 40;
    fl.style.setProperty("--start-x", startX + "vw");
    fl.style.setProperty("--end-x", startX + drift + "vw");
    if (!initial) {
      fl.style.animationDuration = 16 + Math.random() * 12 + "s";
    }
  }
})();

// Floating lanterns
(function () {
  var count = window.innerWidth < 600 ? 4 : 8;
  for (var i = 0; i < count; i++) {
    var lantern = document.createElement("div");
    lantern.className = "lantern";
    var startX = Math.random() * 100;
    lantern.style.setProperty("--start-x", startX + "vw");
    lantern.style.animationDelay = (Math.random() * 10).toFixed(2) + "s";
    lantern.style.animationDuration = 16 + Math.random() * 8 + "s";
    document.body.appendChild(lantern);
  }
})();

// Typewriter effect for couple intro
(function () {
  var el = document.getElementById("typewriterText");
  if (!el) return;
  var full = el.getAttribute("data-text") || "";
  var index = 0;

  function step() {
    index += 2;
    el.innerHTML = full.slice(0, index);
    if (index < full.length) {
      setTimeout(step, 22);
    }
  }

  // start slightly after page load so envelope feels natural
  setTimeout(step, 1400);
})();

// Scroll indicator hide after scroll
(function () {
  var indicator = document.getElementById("scrollIndicator");
  if (!indicator) return;
  function hide() {
    indicator.style.opacity = "0";
    indicator.style.pointerEvents = "none";
    window.removeEventListener("scroll", onScroll);
  }
  function onScroll() {
    if (window.scrollY > 80) {
      hide();
    }
  }
  window.addEventListener("scroll", onScroll);
  // safety hide after some time
  setTimeout(hide, 12000);
})();

// Scroll-triggered fade-in & subtle slide on timeline
(function () {
  var sections = document.querySelectorAll(".fade-section");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    sections.forEach(function (s) {
      observer.observe(s);
    });
  } else {
    sections.forEach(function (s) {
      s.classList.add("in-view");
    });
  }

  var events = document.querySelectorAll(".timeline-event");
  events.forEach(function (ev, idx) {
    ev.style.transform = "translateX(" + (idx % 2 === 0 ? "0" : "6px") + ")";
    ev.addEventListener("mouseenter", function () {
      ev.style.transform = "translateX(-2px)";
      ev.style.boxShadow = "0 16px 40px rgba(0,0,0,0.85)";
      ev.style.borderColor = "rgba(242,159,59,0.7)";
    });
    ev.addEventListener("mouseleave", function () {
      ev.style.transform = "translateX(" + (idx % 2 === 0 ? "0" : "6px") + ")";
      ev.style.boxShadow = "none";
      ev.style.borderColor = "rgba(255,230,186,0.2)";
    });
  });
})();

// Parallax background movement
(function () {
  var container = document.getElementById("parallaxBg");
  if (!container) return;
  var layers = container.querySelectorAll(".parallax-layer");
  window.addEventListener("scroll", function () {
    var scrollY = window.scrollY || window.pageYOffset;
    layers.forEach(function (layer, index) {
      var factor = (index + 1) * 0.04;
      layer.style.transform = "translateY(" + scrollY * factor + "px)";
    });
  });
})();

// Gallery slider logic
(function () {
  var track = document.getElementById("sliderTrack");
  var dotsContainer = document.getElementById("sliderDots");
  var prev = document.getElementById("prevSlide");
  var next = document.getElementById("nextSlide");
  if (!track || !dotsContainer || !prev || !next) return;

  var slides = Array.prototype.slice.call(track.children);
  var currentIndex = 0;

  function goToSlide(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    currentIndex = index;
    var offset = -index * 100;
    track.style.transform = "translateX(" + offset + "%)";
    updateDots();
  }

  function updateDots() {
    dotsContainer.querySelectorAll(".slider-dot").forEach(function (dot, idx) {
      dot.classList.toggle("active", idx === currentIndex);
    });
  }

  slides.forEach(function (_, idx) {
    var dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slider-dot" + (idx === 0 ? " active" : "");
    dot.addEventListener("click", function () {
      goToSlide(idx);
    });
    dotsContainer.appendChild(dot);
  });

  prev.addEventListener("click", function () {
    goToSlide(currentIndex - 1);
  });
  next.addEventListener("click", function () {
    goToSlide(currentIndex + 1);
  });

  // Auto-advance
  setInterval(function () {
    goToSlide(currentIndex + 1);
  }, 7000);
})();

// RSVP form feedback
(function () {
  var form = document.getElementById("rsvpFormTraditional");
  var msg = document.getElementById("formMessageTraditional");
  if (!form || !msg) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    msg.style.color = "#f2d39b";

    var name = document.getElementById("nameTraditional").value.trim();
    var attendance = document.getElementById("attendanceTraditional").value;
    var guests = document.getElementById("guestsTraditional").value.trim();

    if (!name || !attendance || !guests) {
      msg.textContent = "Please fill the required details before sending your RSVP.";
      return;
    }

    msg.textContent = "Thank you, " + name + "! Your RSVP has been captured in this demo.";
    form.reset();
  });
})();

