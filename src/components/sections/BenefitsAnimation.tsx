"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function setNavbarTheme(theme: string) {
  document.documentElement.dataset.navbarTheme = theme;
  window.dispatchEvent(new Event("fresco:navbar-theme"));
}

export default function BenefitsAnimation() {
  useLayoutEffect(() => {
    const section = document.getElementById("benefits");
    if (!section) return;

    const ctx = gsap.context(() => {
      const media = gsap.matchMedia();

<<<<<<< HEAD
      media.add("(min-width: 701px) and (prefers-reduced-motion: no-preference)", () => {
=======
      media.add("(prefers-reduced-motion: no-preference)", () => {
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
        const heading = section.querySelector(".benefits-heading");
        const intro = section.querySelector(".benefits-intro");
        const cards = section.querySelectorAll(".benefit-card");
        const footer = section.querySelector(".benefits-footer");

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=180%",
            pin: true,
            pinSpacing: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: -1,
            onEnter: () => setNavbarTheme("benefits"),
            onEnterBack: () => setNavbarTheme("benefits"),
          },
        });

        timeline
          .fromTo(
            heading,
            { y: 70, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
          )
          .fromTo(
            intro,
            { y: 35, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
            "-=0.55"
          )
          .fromTo(
            cards,
            { y: 100, opacity: 0, rotateX: 8, scale: 0.94 },
            {
              y: 0,
              opacity: 1,
              rotateX: 0,
              scale: 1,
              duration: 1.1,
              stagger: 0.3,
              ease: "power3.out",
            },
            "-=0.25"
          )
          .fromTo(
            footer,
            { y: 25, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6 },
            "-=0.2"
          );

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
        };
      });

<<<<<<< HEAD
      media.add("(max-width: 700px) and (prefers-reduced-motion: no-preference)", () => {
        const heading = section.querySelector(".benefits-heading");
        const intro = section.querySelector(".benefits-intro");
        const cards = section.querySelectorAll(".benefit-card");
        const footer = section.querySelector(".benefits-footer");

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        });

        timeline
          .fromTo(
            heading,
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" }
          )
          .fromTo(
            intro,
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" },
            "-=0.3"
          )
          .fromTo(
            cards,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.48,
              stagger: 0.1,
              ease: "power2.out",
            },
            "-=0.2"
          )
          .fromTo(
            footer,
            { opacity: 0 },
            { opacity: 1, duration: 0.35 },
            "-=0.1"
          );

        const themeTrigger = ScrollTrigger.create({
          trigger: section,
          start: "top 70%",
          end: "bottom 30%",
          onEnter: () => setNavbarTheme("benefits"),
          onEnterBack: () => setNavbarTheme("benefits"),
        });

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
          themeTrigger.kill();
        };
      });

=======
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(
          section.querySelectorAll(
            ".benefits-heading, .benefits-intro, .benefit-card, .benefits-footer"
          ),
          { clearProps: "all" }
        );

        const trigger = ScrollTrigger.create({
          trigger: section,
          start: "top 70%",
          end: "bottom 30%",
          onEnter: () => setNavbarTheme("benefits"),
          onEnterBack: () => setNavbarTheme("benefits"),
        });

        return () => trigger.kill();
      });

      return () => media.revert();
    }, section);

    return () => ctx.revert();
  }, []);

  return null;
}
