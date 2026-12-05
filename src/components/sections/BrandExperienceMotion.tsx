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

export default function BrandExperienceMotion() {
  useLayoutEffect(() => {
    const section = document.getElementById("experience");
    if (!section) return;
    const ctx = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section, start: "top 70%", end: "bottom 35%", scrub: 0.8,
            onEnter: () => setNavbarTheme("experience"),
            onEnterBack: () => setNavbarTheme("experience"),
          },
        });
        timeline
          .fromTo(".brand-experience-eyebrow, .experience-heading, .experience-copy", { y: 45, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.14, duration: 1, ease: "power3.out" })
          .fromTo(".experience-visual-main", { y: 90, scale: 0.92, rotate: 3 }, { y: -20, scale: 1, rotate: 0, duration: 1.5, ease: "none" }, 0)
          .fromTo(".experience-visual-secondary", { y: 110, opacity: 0, rotate: -8 }, { y: -35, opacity: 1, rotate: -3, duration: 1.5, ease: "none" }, 0.15)
          .fromTo(".experience-ritual", { y: 35, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.16, duration: 0.8, ease: "power2.out" }, 0.25);
        return () => { timeline.scrollTrigger?.kill(); timeline.kill(); };
      });
      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(section.querySelectorAll(".brand-experience-eyebrow, .experience-heading, .experience-copy, .experience-visual-main, .experience-visual-secondary, .experience-ritual"), { clearProps: "all" });
        const trigger = ScrollTrigger.create({
          trigger: section, start: "top 70%", end: "bottom 35%",
          onEnter: () => setNavbarTheme("experience"), onEnterBack: () => setNavbarTheme("experience"),
        });
        return () => trigger.kill();
      });
      return () => media.revert();
    }, section);
    return () => ctx.revert();
  }, []);
  return null;
}
