"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function setNavbarTheme(theme: string) {
  const root = document.documentElement;
  if (root.dataset.navbarTheme === theme) return;
  root.dataset.navbarTheme = theme;
  window.dispatchEvent(new CustomEvent("fresco:navbar-theme", { detail: { theme } }));
}

export default function FinalCTAMotion() {
  useLayoutEffect(() => {
    const section = document.getElementById("contact");
    if (!section) return;
    const ctx = gsap.context(() => {
      const themeTrigger = ScrollTrigger.create({
        trigger: section, start: "top 70%", end: "bottom 30%",
        onEnter: () => setNavbarTheme("final-cta"),
        onEnterBack: () => setNavbarTheme("final-cta"),
      });
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({ scrollTrigger: { trigger: section, start: "top 75%", once: true } });
        timeline
          .fromTo(".final-cta-eyebrow", { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, ease: "power3.out" })
          .fromTo(".final-cta-heading", { y: 65, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 1, ease: "power3.out" }, "-=0.3")
          .fromTo(".final-cta-description, .final-cta-button", { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: "power2.out" }, "-=0.45")
          .fromTo(".footer-main, .footer-bottom", { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.15, ease: "power2.out" }, "-=0.15");
        return () => { timeline.scrollTrigger?.kill(); timeline.kill(); };
      });
      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(section.querySelectorAll(".final-cta-eyebrow, .final-cta-heading, .final-cta-description, .final-cta-button, .footer-main, .footer-bottom"), { clearProps: "all" });
      });
      return () => { themeTrigger.kill(); media.revert(); };
    }, section);
    return () => ctx.revert();
  }, []);
  return null;
}
