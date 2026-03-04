export function initHorizontalSlider(track, prevBtn, nextBtn, fallbackStep = 320) {
  if (!track || !prevBtn || !nextBtn) return;

  const getStep = () => {
    const card = track.querySelector(".app-card");
    if (!card) return fallbackStep;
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

export function initAutoScroll(track, speed = 0.45) {
  if (!track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  if (!track.dataset.cloned) {
    track.insertAdjacentHTML("beforeend", track.innerHTML);
    track.dataset.cloned = "true";
  }

  let paused = false;
  let initialized = false;

  const animate = () => {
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

    requestAnimationFrame(animate);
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

  requestAnimationFrame(animate);
}
