
"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function setNavbarTheme(theme: string) {
  const root = document.documentElement;

  if (root.dataset.navbarTheme === theme) return;

  root.dataset.navbarTheme = theme;

  window.dispatchEvent(
    new CustomEvent("fresco:navbar-theme", {
      detail: { theme },
    })
  );
}

export default function ProductCollectionMotion() {
  useLayoutEffect(() => {
    const section = document.getElementById("collection");

    if (!section) return;

    const ctx = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const heading = section.querySelector(".collection-heading");
        const eyebrow = section.querySelector(".collection-eyebrow");
        const cards = section.querySelectorAll(".collection-card");
        const note = section.querySelector(".collection-bottom-note");

        const introElements = [eyebrow, heading].filter(
          (element): element is Element => element !== null
        );

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 72%",
            once: true,
          },
        });

        if (introElements.length > 0) {
          timeline.fromTo(
            introElements,
            { y: 45, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.12,
              ease: "power3.out",
            }
          );
        }

        if (cards.length > 0) {
          timeline.fromTo(
            cards,
            { y: 85, opacity: 0, scale: 0.96 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.9,
              stagger: 0.17,
              ease: "power3.out",
            },
            introElements.length > 0 ? "-=0.35" : 0
          );
        }

        if (note) {
          timeline.fromTo(
            note,
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.6 },
            "-=0.25"
          );
        }

        cards.forEach((card) => {
          const image = card.querySelector(".collection-product-image");

          if (!image) return;

          gsap.fromTo(
            image,
            { y: 24, scale: 0.94 },
            {
              y: 0,
              scale: 1,
              duration: 1.1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                once: true,
              },
            }
          );
        });

        const themeTrigger = ScrollTrigger.create({
          trigger: section,
          start: "top 70%",
          end: "bottom 30%",
          onEnter: () => setNavbarTheme("collection-pomegranate"),
          onEnterBack: () => setNavbarTheme("collection-pomegranate"),
        });

        return () => themeTrigger.kill();
      });

      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(
          section.querySelectorAll(
            ".collection-eyebrow, .collection-heading, .collection-card, .collection-bottom-note"
          ),
          { clearProps: "all" }
        );

        const trigger = ScrollTrigger.create({
          trigger: section,
          start: "top 70%",
          end: "bottom 30%",
          onEnter: () => setNavbarTheme("collection-pomegranate"),
          onEnterBack: () => setNavbarTheme("collection-pomegranate"),
        });

        return () => trigger.kill();
      });

      return () => media.revert();
    }, section);

    return () => ctx.revert();
  }, []);

  return null;
}
