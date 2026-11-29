import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin);

export { gsap, ScrollTrigger, useGSAP };

/**
 * Smoothly scrolls to a section ID using GSAP ScrollToPlugin while respecting
 * prefers-reduced-motion and accounting for the sticky navbar height.
 */
export function scrollToSection(targetId: string, offsetY = 64): void {
  if (typeof window === 'undefined') return;
  const element = document.getElementById(targetId);
  if (!element) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    const top = element.getBoundingClientRect().top + window.scrollY - offsetY;
    window.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
    return;
  }

  gsap.to(window, {
    duration: 0.85,
    scrollTo: { y: element, offsetY },
    ease: 'power3.inOut',
    overwrite: 'auto',
  });
}
