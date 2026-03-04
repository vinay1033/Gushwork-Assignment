export const $ = (selector, parent = document) => parent.querySelector(selector);
export const $$ = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));

export const wrapIndex = (index, length) => {
  if (!length) return 0;
  if (index < 0) return length - 1;
  if (index >= length) return 0;
  return index;
};

export const isSmallScreen = () => window.matchMedia("(max-width: 760px)").matches;

export const setAriaHidden = (element, hidden) => {
  if (element) element.setAttribute("aria-hidden", String(hidden));
};
