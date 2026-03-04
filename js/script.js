// Hero gallery image sources.
const galleryImages = [
  "assets/images/banner.png",
  "assets/images/banner.png",
  "assets/images/banner.png",
  "assets/images/banner.png",
  "assets/images/banner.png",
  "assets/images/banner.png"
];

// Step-wise content for the manufacturing process tabs.
const processSteps = [
  {
    title: "High-Grade Raw Material Selection",
    desc: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.",
    bullets: ["PE100 grade material", "Optimal molecular weight distribution"],
    image: "assets/images/banner.png"
  },
  {
    title: "Precision Extrusion",
    desc: "Computer-controlled extruders deliver consistent melt flow and superior dimensional stability.",
    bullets: ["Tight tolerance control", "High output efficiency"],
    image: "assets/images/banner.png"
  },
  {
    title: "Controlled Cooling",
    desc: "Multi-stage cooling systems reduce residual stress and protect long-term pipe integrity.",
    bullets: ["Uniform cooling path", "Reduced deformation"],
    image: "assets/images/banner.png"
  },
  {
    title: "Accurate Sizing",
    desc: "Vacuum and calibration units maintain precise external diameter and wall profile.",
    bullets: ["Roundness retention", "Dimensional consistency"],
    image: "assets/images/banner.png"
  },
  {
    title: "Quality Control Testing",
    desc: "Each batch is tested against pressure, density, and dimensional standards before dispatch.",
    bullets: ["Hydrostatic tests", "Impact resistance checks"],
    image: "assets/images/banner.png"
  },
  {
    title: "Product Marking",
    desc: "Automated marking prints traceability data, pressure rating, and batch identifiers.",
    bullets: ["Clear identification", "Standards compliance"],
    image: "assets/images/banner.png"
  },
  {
    title: "Protective Packaging",
    desc: "Final products are coiled or stacked with protective wrapping for safe transport.",
    bullets: ["Damage-resistant packing", "Dispatch-ready handling"],
    image: "assets/images/banner.png"
  }
];

const topSticky = document.getElementById("topSticky");
const mainHeader = document.getElementById("mainHeader");
const hero = document.getElementById("hero");
const applicationsSection = document.getElementById("applications");

const galleryImage = document.getElementById("galleryImage");
const galleryThumbs = document.getElementById("galleryThumbs");
const galleryMain = document.getElementById("galleryMain");
const galleryPrev = document.getElementById("galleryPrev");
const galleryNext = document.getElementById("galleryNext");
const zoomLens = document.getElementById("zoomLens");

const processTabs = document.getElementById("processTabs");
const processTitle = document.getElementById("processTitle");
const processDesc = document.getElementById("processDesc");
const processBullets = document.getElementById("processBullets");
const processImage = document.getElementById("processImage");

const faqList = document.getElementById("faqList");
const appTrack = document.getElementById("appTrack");
const appPrev = document.getElementById("appPrev");
const appNext = document.getElementById("appNext");
const testimonialTrack = document.getElementById("testimonialTrack");
const quoteTriggers = document.querySelectorAll("[data-quote-trigger]");
const quoteModal = document.getElementById("quoteModal");
const quoteModalClose = document.getElementById("quoteModalClose");
const quoteModalForm = document.getElementById("quoteModalForm");
const quoteFullName = document.getElementById("quoteFullName");
const quoteEmail = document.getElementById("quoteEmail");
const quoteSubmit = document.getElementById("quoteSubmit");

let galleryIndex = 0;
let processIndex = 0;

// Build thumbnail buttons below the hero image.
function renderGalleryThumbs() {
  galleryThumbs.innerHTML = galleryImages
    .map(
      (src, i) => `<button data-index="${i}" aria-current="${i === 0}"><img src="${src}" alt="Thumbnail ${i + 1}" loading="lazy" /></button>`
    )
    .join("");
}

// Update the main image and active thumbnail state.
function setGallery(index) {
  const max = galleryImages.length - 1;
  galleryIndex = index < 0 ? max : index > max ? 0 : index;
  galleryImage.src = galleryImages[galleryIndex];

  galleryThumbs.querySelectorAll("button").forEach((btn, i) => {
    btn.setAttribute("aria-current", String(i === galleryIndex));
  });

  zoomLens.classList.remove("is-active");
}

// Show sticky product bar when applications section enters viewport.
function handleSticky() {
  if (!applicationsSection) return;
  const rect = applicationsSection.getBoundingClientRect();
  const visible = rect.top <= window.innerHeight * 0.45 && rect.bottom >= 120;
  topSticky.classList.toggle("is-visible", visible);
  mainHeader.classList.toggle("has-sticky", visible);
  topSticky.setAttribute("aria-hidden", String(!visible));
}

// Mouse-follow zoom lens for desktop hero image.
function handleZoomMove(event) {
  if (window.matchMedia("(max-width: 760px)").matches) return;

  const rect = galleryImage.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
    zoomLens.classList.remove("is-active");
    return;
  }

  const lensW = zoomLens.offsetWidth;
  const lensH = zoomLens.offsetHeight;
  const lx = Math.min(Math.max(x - lensW / 2, 0), rect.width - lensW);
  const ly = Math.min(Math.max(y - lensH / 2, 0), rect.height - lensH);

  zoomLens.style.left = `${lx}px`;
  zoomLens.style.top = `${ly}px`;
  zoomLens.style.backgroundImage = `url('${galleryImage.src}')`;
  zoomLens.style.backgroundPosition = `${(x / rect.width) * 100}% ${(y / rect.height) * 100}%`;
  zoomLens.classList.add("is-active");
}

// Render the selected process tab content.
function setProcess(index) {
  const max = processSteps.length - 1;
  processIndex = index < 0 ? max : index > max ? 0 : index;
  const step = processSteps[processIndex];

  processTitle.textContent = step.title;
  processDesc.textContent = step.desc;
  processImage.src = step.image;

  processBullets.innerHTML = step.bullets.map((b) => `<li>${b}</li>`).join("");

  processTabs.querySelectorAll("button").forEach((tab, i) => {
    tab.classList.toggle("is-active", i === processIndex);
  });
}

// FAQ accordion behavior (single item open at a time).
function initFaq() {
  faqList.addEventListener("click", (event) => {
    const button = event.target.closest(".faq-q");
    if (!button) return;

    const item = button.parentElement;
    faqList.querySelectorAll(".faq-item").forEach((faq) => {
      if (faq !== item) faq.classList.remove("is-open");
    });
    item.classList.toggle("is-open");
  });
}

// Reusable previous/next horizontal scroll controls.
function initHorizontalSlider(track, prevBtn, nextBtn, amount = 320) {
  const getStep = () => {
    if (!track) return amount;
    const card = track.querySelector(".app-card");
    if (!card) return amount;
    const gap = Number.parseFloat(getComputedStyle(track).gap || "0") || 0;
    return card.getBoundingClientRect().width + gap;
  };

  prevBtn.addEventListener("click", () => {
    track.scrollBy({ left: -getStep(), behavior: "smooth" });
  });
  nextBtn.addEventListener("click", () => {
    track.scrollBy({ left: getStep(), behavior: "smooth" });
  });
}

// Auto-scroll testimonials for continuous movement.
function initAutoScroll(track, speed = 0.45) {
  if (!track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Duplicate once for seamless marquee-like looping.
  if (!track.dataset.cloned) {
    track.insertAdjacentHTML("beforeend", track.innerHTML);
    track.dataset.cloned = "true";
  }

  let paused = false;
  let initialized = false;

  const step = () => {
    if (!paused) {
      if (!initialized) {
        initialized = true;
        track.scrollLeft = 120;
      }
      track.scrollLeft += speed;
      const loopPoint = track.scrollWidth / 2;
      if (track.scrollLeft >= loopPoint) {
        track.scrollLeft -= loopPoint;
      }
    }
    requestAnimationFrame(step);
  };

  track.addEventListener("mouseenter", () => {
    paused = true;
  });
  track.addEventListener("mouseleave", () => {
    paused = false;
  });
  track.addEventListener("touchstart", () => {
    paused = true;
  }, { passive: true });
  track.addEventListener("touchend", () => {
    paused = false;
  });

  requestAnimationFrame(step);
}

// Shared quote modal open/close/validation handlers.
function initQuoteModal() {
  if (!quoteModal || !quoteModalForm) return;

  const openModal = () => {
    quoteModal.classList.add("is-open");
    quoteModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    window.setTimeout(() => quoteFullName?.focus(), 20);
  };

  const closeModal = () => {
    quoteModal.classList.remove("is-open");
    quoteModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  };

  const updateSubmitState = () => {
    if (!quoteModalForm || !quoteSubmit) return;
    quoteSubmit.disabled = !quoteModalForm.checkValidity();
  };

  quoteTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      openModal();
    });
  });

  quoteModal.addEventListener("click", (event) => {
    if (event.target.matches("[data-close-quote-modal]")) {
      closeModal();
    }
  });

  quoteModalClose?.addEventListener("click", closeModal);

  quoteModalForm.addEventListener("input", updateSubmitState);
  quoteModalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    closeModal();
    quoteModalForm.reset();
    updateSubmitState();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && quoteModal.classList.contains("is-open")) {
      closeModal();
    }
  });

  updateSubmitState();
}

// Wire up all page interactions.
function bindEvents() {
  galleryPrev.addEventListener("click", () => setGallery(galleryIndex - 1));
  galleryNext.addEventListener("click", () => setGallery(galleryIndex + 1));
  galleryThumbs.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    setGallery(Number(button.dataset.index));
  });

  galleryMain.addEventListener("mousemove", handleZoomMove);
  galleryMain.addEventListener("mouseleave", () => zoomLens.classList.remove("is-active"));

  processTabs.addEventListener("click", (event) => {
    const tab = event.target.closest("button[data-step]");
    if (!tab) return;
    setProcess(Number(tab.dataset.step));
  });

  window.addEventListener("scroll", handleSticky, { passive: true });
  window.addEventListener("resize", handleSticky);

  initHorizontalSlider(appTrack, appPrev, appNext);
  initAutoScroll(testimonialTrack);
  initQuoteModal();

  document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") setGallery(galleryIndex - 1);
    if (event.key === "ArrowRight") setGallery(galleryIndex + 1);
  });
}

// Initial render.
renderGalleryThumbs();
setGallery(0);
setProcess(0);
initFaq();
bindEvents();
handleSticky();




