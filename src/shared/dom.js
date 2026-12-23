export const $ = selector => document.querySelector(selector);
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
