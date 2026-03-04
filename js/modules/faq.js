import { $ } from "../utils/helpers.js";

export function initFaqAccordion() {
  const faqList = $("#faqList");
  if (!faqList) return;

  faqList.addEventListener("click", (event) => {
    const button = event.target.closest(".faq-q");
    if (!button) return;

    const selectedItem = button.parentElement;
    faqList.querySelectorAll(".faq-item").forEach((item) => {
      if (item !== selectedItem) item.classList.remove("is-open");
    });

    selectedItem.classList.toggle("is-open");
  });
}
