// Counted lock so the intro, menu and project panel can overlap safely. Restored when the count returns to 0.
let n = 0;
export function lockScroll() {
  n++;
  document.documentElement.style.overflow = "hidden";
  (window as any).__lenis?.stop();
}
export function unlockScroll() {
  n = Math.max(0, n - 1);
  if (n === 0) {
    document.documentElement.style.overflow = "";
    (window as any).__lenis?.start();
  }
}
