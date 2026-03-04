import { $, $$, wrapIndex } from "../utils/helpers.js";

export function initProcessTabs(steps) {
  const processTabs = $("#processTabs");
  const processTitle = $("#processTitle");
  const processDesc = $("#processDesc");
  const processBullets = $("#processBullets");
  const processImage = $("#processImage");

  if (!processTabs || !processTitle || !processDesc || !processBullets || !processImage || !steps?.length) {
    return;
  }

  let index = 0;

  const renderStep = (next) => {
    index = wrapIndex(next, steps.length);
    const step = steps[index];

    processTitle.textContent = step.title;
    processDesc.textContent = step.desc;
    processImage.src = step.image;
    processBullets.innerHTML = step.bullets.map((item) => `<li>${item}</li>`).join("");

    $$("button", processTabs).forEach((tab, i) => {
      tab.classList.toggle("is-active", i === index);
    });
  };

  processTabs.addEventListener("click", (event) => {
    const tab = event.target.closest("button[data-step]");
    if (!tab) return;
    renderStep(Number(tab.dataset.step));
  });

  renderStep(0);
}
