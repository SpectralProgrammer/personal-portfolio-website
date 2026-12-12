/* =========================
   BACKGROUND DOT MATRIX
========================= */

const canvas = document.getElementById("background");
const ctx = canvas.getContext("2d");

let width;
let height;

let dots = [];

const spacing = 32;
const interactionRadius = 130;

const mouse = {
  x: -1000,
  y: -1000,
};

function resizeCanvas() {
  width = window.innerWidth;
  height = window.innerHeight;

  canvas.width = width;
  canvas.height = height;

  createDots();
}

function createDots() {
  dots = [];

  const columns = Math.ceil(width / spacing);
  const rows = Math.ceil(height / spacing);

  for (let x = 0; x <= columns; x++) {
    for (let y = 0; y <= rows; y++) {
      dots.push({
        x: x * spacing,
        y: y * spacing,
      });
    }
  }
}

function drawBackground() {
  ctx.clearRect(0, 0, width, height);

  for (const dot of dots) {
    const dx = dot.x - mouse.x;
    const dy = dot.y - mouse.y;

    const distance = Math.sqrt(dx * dx + dy * dy);

    const influence = Math.max(0, 1 - distance / interactionRadius);

    const radius = 1.1 + influence * 1.8;

    const opacity = 0.16 + influence * 0.28;

    ctx.beginPath();

    ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);

    ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;

    ctx.fill();
  }

  requestAnimationFrame(drawBackground);
}

window.addEventListener("resize", resizeCanvas);

window.addEventListener("mousemove", (event) => {
  mouse.x = event.clientX;
  mouse.y = event.clientY;
});

window.addEventListener("mouseleave", () => {
  mouse.x = -1000;
  mouse.y = -1000;
});

resizeCanvas();
drawBackground();

/* =========================
   CLICK RIPPLE
========================= */

const rippleContainer = document.getElementById("ripple-container");

document.addEventListener("click", (event) => {
  const ripple = document.createElement("div");

  ripple.className = "ripple";

  ripple.style.left = `${event.clientX}px`;

  ripple.style.top = `${event.clientY}px`;

  rippleContainer.appendChild(ripple);

  ripple.addEventListener("animationend", () => {
    ripple.remove();
  });
});

/* =========================
   GALLERY
========================= */

const galleryImages = [
  {
    src: "Assets/AboutMe_1.png",
    caption: "Capturing quiet moments and interesting perspectives.",
  },
  {
    src: "Assets/AboutMe_2.png",
    caption: "Capturing quiet moments and interesting perspectives.",
  },
  {
    src: "Assets/AboutMe_3.png",
    caption: "Capturing quiet moments and interesting perspectives.",
  },
  {
    src: "Assets/AboutMe_4.png",
    caption: "Capturing quiet moments and interesting perspectives.",
  },
  {
    src: "Assets/AboutMe_5.png",
    caption: "Capturing quiet moments and interesting perspectives.",
  },
];

let currentImage = 0;

const galleryImage = document.getElementById("gallery-image");

const galleryCount = document.getElementById("gallery-count");

const galleryCaption = document.getElementById("gallery-caption");

const previousButton = document.getElementById("gallery-prev");

const nextButton = document.getElementById("gallery-next");

function updateGallery(direction = 1) {
  galleryImage.style.opacity = "0";

  setTimeout(() => {
    const image = galleryImages[currentImage];

    galleryImage.src = image.src;

    galleryImage.alt = `Personal photo ${currentImage + 1}`;

    galleryCount.textContent = `${String(currentImage + 1).padStart(2, "0")} / ${String(galleryImages.length).padStart(2, "0")}`;

    galleryCaption.textContent = image.caption;

    galleryImage.style.opacity = "1";
  }, 180);
}

previousButton.addEventListener("click", () => {
  currentImage--;

  if (currentImage < 0) {
    currentImage = galleryImages.length - 1;
  }

  updateGallery(-1);
});

nextButton.addEventListener("click", () => {
  currentImage++;

  if (currentImage >= galleryImages.length) {
    currentImage = 0;
  }

  updateGallery(1);
});

/* =========================
   KEYBOARD GALLERY CONTROL
========================= */

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    currentImage--;

    if (currentImage < 0) {
      currentImage = galleryImages.length - 1;
    }

    updateGallery(-1);
  }

  if (event.key === "ArrowRight") {
    currentImage++;

    if (currentImage >= galleryImages.length) {
      currentImage = 0;
    }

    updateGallery(1);
  }
});

/* =========================
   NAVIGATION ACTIVE STATE
========================= */

const sections = document.querySelectorAll("section[id]");

const navLinks = document.querySelectorAll(".nav-link");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      navLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${entry.target.id}`) {
          link.classList.add("active");
        }
      });
    });
  },
  {
    threshold: 0.35,
  },
);

sections.forEach((section) => {
  observer.observe(section);
});

/* =========================
   SCROLL REVEAL
========================= */

const revealElements = document.querySelectorAll(
  ".project, .experience, .about-content, .gallery",
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.style.opacity = "1";

      entry.target.style.transform = "translateY(0)";

      revealObserver.unobserve(entry.target);
    });
  },
  {
    threshold: 0.1,
  },
);

revealElements.forEach((element) => {
  element.style.opacity = "0";

  element.style.transform = "translateY(20px)";

  element.style.transition = "opacity 0.7s ease, transform 0.7s ease";

  revealObserver.observe(element);
});

// Automatically update footer copyright year
document.getElementById("current-year").textContent =
  new Date().getFullYear();