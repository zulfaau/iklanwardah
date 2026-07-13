// =========================
// Navbar Background on Scroll
// =========================
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (navbar) {
    if (window.scrollY > 80) {
      navbar.style.background = "rgba(255, 255, 255, 0.95)";
      navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,0.05)";
    } else {
      navbar.style.background = "rgba(255, 255, 255, 0.75)";
      navbar.style.boxShadow = "none";
    }
  }
});

// =========================
// Scroll Reveal Animation
// =========================
const hiddenElements = document.querySelectorAll(
  ".campaign, .card, .video-section, .why-card, .gallery-item, .closing",
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.15,
  },
);

hiddenElements.forEach((el) => {
  el.classList.add("hidden");
  observer.observe(el);
});

// =========================
// Hero Fade In
// =========================
window.addEventListener("load", () => {
  const heroContent = document.querySelector(".hero-content");
  if (heroContent) {
    heroContent.style.opacity = "0";
    heroContent.style.transform = "translateY(20px)";
    setTimeout(() => {
      heroContent.style.transition = "opacity 1.2s ease, transform 1.2s ease";
      heroContent.style.opacity = "1";
      heroContent.style.transform = "translateY(0)";
    }, 200);
  }
});

// =========================
// Video Auto Pause
// =========================
const video = document.querySelector("video");

if (video) {
  window.addEventListener("scroll", () => {
    const rect = video.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) {
      video.pause();
    }
  });
}

// =========================
// Footer Year
// =========================
const small = document.querySelector("footer small");
if (small) {
  const year = new Date().getFullYear();
  small.innerHTML = `&copy; ${year} Multimedia Advertising Project`;
}

// =========================
// Background Music
// =========================

window.addEventListener("load", () => {
  const bgMusic = document.getElementById("bgMusic");

  bgMusic.muted = false;
  bgMusic.play();
});
