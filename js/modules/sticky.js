import { $, setAriaHidden } from "../utils/helpers.js";

export function initStickyBar() {
  const topSticky = $("#topSticky");
  const mainHeader = $("#mainHeader");
  const applicationsSection = $("#applications");

  if (!topSticky || !mainHeader || !applicationsSection) return;

  const handleSticky = () => {
    const rect = applicationsSection.getBoundingClientRect();
    const visible = rect.top <= window.innerHeight * 0.45 && rect.bottom >= 120;

    topSticky.classList.toggle("is-visible", visible);
    mainHeader.classList.toggle("has-sticky", visible);
    setAriaHidden(topSticky, !visible);
  };

  window.addEventListener("scroll", handleSticky, { passive: true });
  window.addEventListener("resize", handleSticky);
  handleSticky();
}
