export function initQuoteModal() {
  const quoteModal = document.getElementById("quoteModal");
  const quoteModalClose = document.getElementById("quoteModalClose");
  const quoteModalForm = document.getElementById("quoteModalForm");
  const quoteFullName = document.getElementById("quoteFullName");
  const quoteSubmit = document.getElementById("quoteSubmit");
  const quoteTriggers = document.querySelectorAll("[data-quote-trigger]");

  if (!quoteModal || !quoteModalForm || !quoteSubmit) return;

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
