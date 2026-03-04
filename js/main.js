import { galleryImages, processSteps } from "./data/content.js";
import { initGallery } from "./modules/gallery.js";
import { initProcessTabs } from "./modules/process.js";
import { initFaqAccordion } from "./modules/faq.js";
import { initHorizontalSlider, initAutoScroll } from "./modules/slider.js";
import { initStickyBar } from "./modules/sticky.js";
import { initQuoteModal } from "./modules/modal.js";

// App bootstrap: initialize all interactive sections.
initGallery(galleryImages);
initProcessTabs(processSteps);
initFaqAccordion();

const appTrack = document.getElementById("appTrack");
const appPrev = document.getElementById("appPrev");
const appNext = document.getElementById("appNext");
const testimonialTrack = document.getElementById("testimonialTrack");

initHorizontalSlider(appTrack, appPrev, appNext);
initAutoScroll(testimonialTrack);
initStickyBar();
initQuoteModal();
