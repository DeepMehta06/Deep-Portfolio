/* Phones and low-powered machines get the same paintings, held still. */
export const isLite =
  typeof window !== "undefined" &&
  (window.matchMedia("(pointer: coarse)").matches ||
    (navigator.deviceMemory ?? 8) <= 4 ||
    (navigator.hardwareConcurrency ?? 8) <= 4);

if (isLite) document.documentElement.classList.add("is-lite");
