import { $, $$, isSmallScreen, wrapIndex } from "../utils/helpers.js";

export function initGallery(images) {
  const galleryImage = $("#galleryImage");
  const galleryThumbs = $("#galleryThumbs");
  const galleryMain = $("#galleryMain");
  const galleryPrev = $("#galleryPrev");
  const galleryNext = $("#galleryNext");
  const zoomLens = $("#zoomLens");

  if (!galleryImage || !galleryThumbs || !galleryMain || !galleryPrev || !galleryNext || !zoomLens || !images?.length) {
    return;
  }

  let index = 0;

  const renderThumbs = () => {
    galleryThumbs.innerHTML = images
      .map((src, i) => `<button data-index="${i}" aria-current="${i === 0}"><img src="${src}" alt="Thumbnail ${i + 1}" loading="lazy" /></button>`)
      .join("");
  };

  const setGallery = (next) => {
    index = wrapIndex(next, images.length);
    galleryImage.src = images[index];

    $$("button", galleryThumbs).forEach((btn, i) => {
      btn.setAttribute("aria-current", String(i === index));
    });

    zoomLens.classList.remove("is-active");
  };

  const handleZoomMove = (event) => {
    if (isSmallScreen()) return;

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
  };

  renderThumbs();
  setGallery(0);

  galleryPrev.addEventListener("click", () => setGallery(index - 1));
  galleryNext.addEventListener("click", () => setGallery(index + 1));

  galleryThumbs.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    setGallery(Number(button.dataset.index));
  });

  galleryMain.addEventListener("mousemove", handleZoomMove);
  galleryMain.addEventListener("mouseleave", () => zoomLens.classList.remove("is-active"));

  document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") setGallery(index - 1);
    if (event.key === "ArrowRight") setGallery(index + 1);
  });
}
