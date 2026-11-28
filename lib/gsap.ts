import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };
export const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// One easing curve (power3.out = cubic-bezier(.215,.61,.355,1) in CSS) and one duration scale.
export const EASE = "power3.out";
export const D = { s: 0.4, m: 0.6, l: 0.8 };
