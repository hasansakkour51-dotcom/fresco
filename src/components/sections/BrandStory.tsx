
"use client";

import { useLayoutEffect, useRef } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./BrandStory.css";

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {
    number: "01",
    eyebrow: "ROOTED IN NATURE",
    title: "IT STARTS WITH NATURE.",
    description:
      "We believe the best things are never complicated. Just real fruits, honest ingredients, and the goodness nature gives us.",
    note: "Nothing unnecessary. Just nature.",
    image: "/images/hero-pomegranate.webp",
    flavor: "POMEGRANATE",
    color: "#b91f42",
    navbarTheme: "story-pomegranate",
  },
  {
    number: "02",
    eyebrow: "MADE WITH INTENTION",
    title: "PURITY IN EVERY DROP.",
    description:
      "Every ingredient has a purpose. Carefully selected and cold-pressed to preserve the freshness, character, and natural taste of every fruit.",
    note: "Carefully crafted. Naturally fresh.",
    image: "/images/hero-citrus.webp",
    flavor: "CITRUS BLEND",
    color: "#ff8a24",
    navbarTheme: "story-citrus",
  },
  {
    number: "03",
    eyebrow: "FEEL THE DIFFERENCE",
    title: "FRESHNESS THAT MOVES YOU.",
    description:
      "A little more color. A little more energy. A fresh perspective on everyday moments, one bold and vibrant blend at a time.",
    note: "Feel good. Live fresh.",
    image: "/images/hero-green-transparent.webp",
    flavor: "GREEN BLEND",
    color: "#b6d957",
    navbarTheme: "story-green",
  },
];

export default function BrandStory() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const updateNavbarTheme = (theme: string) => {
      const root = document.documentElement;

      if (root.dataset.navbarTheme === theme) return;

      root.dataset.navbarTheme = theme;

      window.dispatchEvent(
        new CustomEvent("fresco:navbar-theme", {
          detail: { theme },
        })
      );
    };

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const chapterElements = gsap.utils.toArray<HTMLElement>(
        ".story-chapter",
        section
      );

      const visuals = gsap.utils.toArray<HTMLElement>(
        ".story-visual-item",
        section
      );

      const progressItems = gsap.utils.toArray<HTMLElement>(
        ".story-progress-item",
        section
      );

      const stage = section.querySelector<HTMLElement>(".story-stage");
      const accent = section.querySelector<HTMLElement>(
        ".story-heading-accent"
      );

      if (
        chapterElements.length !== 3 ||
        visuals.length !== 3 ||
        progressItems.length !== 3 ||
        !stage ||
        !accent
      ) {
        return;
      }

      gsap.set(chapterElements, {
        autoAlpha: 0,
        y: 38,
      });

      gsap.set(chapterElements[0], {
        autoAlpha: 1,
        y: 0,
      });

      gsap.set(visuals, {
        autoAlpha: 0,
        scale: 0.84,
        rotation: 7,
        y: 28,
      });

      gsap.set(visuals[0], {
        autoAlpha: 1,
        scale: 1,
        rotation: 0,
        y: 0,
      });

      gsap.set(progressItems, {
        scaleX: 0.18,
        transformOrigin: "left center",
      });

      gsap.set(progressItems[0], {
        scaleX: 1,
      });

      const transitionDuration = 1.5;
      let lastActiveIndex = -1;

      const timeline = gsap.timeline({
        defaults: {
          ease: "power2.inOut",
        },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=240%",
          pin: true,
          pinSpacing: true,
          refreshPriority: 0,
          scrub: 1.1,
          anticipatePin: 1,
          invalidateOnRefresh: true,

          onEnter: () =>
            updateNavbarTheme("story-pomegranate"),

          onEnterBack: () =>
            updateNavbarTheme("story-green"),

          onUpdate: () => {
            let activeIndex = 0;
            let highestOpacity = -1;

            chapterElements.forEach((chapter, index) => {
              const opacity = Number(
                gsap.getProperty(chapter, "opacity")
              );

              if (opacity > highestOpacity) {
                highestOpacity = opacity;
                activeIndex = index;
              }
            });

            if (activeIndex === lastActiveIndex) return;
            lastActiveIndex = activeIndex;

            chapterElements.forEach((chapter, index) => {
              const inactive = index !== activeIndex;

              chapter.setAttribute("aria-hidden", String(inactive));
              chapter.inert = inactive;
            });

            updateNavbarTheme(chapters[activeIndex].navbarTheme);
          },
        },
      });

      for (let index = 1; index < chapterElements.length; index++) {
        const previousChapter = chapterElements[index - 1];
        const currentChapter = chapterElements[index];

        const previousVisual = visuals[index - 1];
        const currentVisual = visuals[index];

        const previousProgress = progressItems[index - 1];
        const currentProgress = progressItems[index];

        const position = (index - 1) * transitionDuration;

        timeline
          .to(
            previousChapter,
            {
              autoAlpha: 0,
              y: -30,
              duration: 0.65,
            },
            position
          )
          .to(
            previousVisual,
            {
              autoAlpha: 0,
              scale: 0.9,
              rotation: -5,
              y: -20,
              duration: 0.75,
            },
            position
          )
          .to(
            currentChapter,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.75,
              ease: "power3.out",
            },
            position + 0.62
          )
          .to(
            currentVisual,
            {
              autoAlpha: 1,
              scale: 1,
              rotation: 0,
              y: 0,
              duration: 0.7,
              ease: "power2.out",
            },
            position + 0.62
          )
          .to(
            previousProgress,
            {
              scaleX: 0.18,
              duration: 0.65,
            },
            position
          )
          .to(
            currentProgress,
            {
              scaleX: 1,
              duration: 0.75,
            },
            position + 0.62
          )
          .to(
            stage,
            {
              "--story-accent": chapters[index].color,
              duration: 0.8,
            },
            position
          )
          .to(
            accent,
            {
              color: chapters[index].color,
              duration: 0.8,
            },
            position
          );
      }

      return () => {
        timeline.scrollTrigger?.kill();
        timeline.kill();
      };
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(
        section.querySelectorAll(
          ".story-chapter, .story-visual-item"
        ),
        {
          clearProps: "all",
        }
      );

      section
        .querySelectorAll<HTMLElement>(".story-chapter")
        .forEach((chapter) => {
          chapter.removeAttribute("aria-hidden");
          chapter.inert = false;
        });

      ScrollTrigger.create({
        trigger: section,
        start: "top 70%",
        end: "bottom 30%",

        onEnter: () =>
          updateNavbarTheme("story-pomegranate"),

        onEnterBack: () =>
          updateNavbarTheme("story-green"),
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      className="story-section"
      id="story"
      ref={sectionRef}
      aria-label="The FRESCO story"
    >
      <div className="story-stage">
        <div className="story-grain" aria-hidden="true" />

        <div className="story-topline">
          <span className="story-brand-label">
            FRESCO <span>®</span>
          </span>

          <span className="story-topline-center">
            THE GOODNESS BEHIND EVERY BOTTLE
          </span>

          <span className="story-estimate">EST. 2026</span>
        </div>

        <div className="story-layout">
          <div className="story-content">
            <div className="story-heading">
              <span className="story-kicker">
                <span className="story-kicker-line" />
                OUR STORY
              </span>

              <h2>
                GOODNESS
                <br />
                STARTS
                <br />
                WITH
                <br />
                <span className="story-heading-accent">
                  NATURE.
                </span>
              </h2>
            </div>

            <div className="story-chapters">
              {chapters.map((chapter, index) => (
                <article
                  className="story-chapter"
                  key={chapter.number}
                  aria-label={`Chapter ${chapter.number}: ${chapter.eyebrow}`}
                  aria-hidden={index !== 0}
                  inert={index !== 0}
                >
                  <span className="story-chapter-number">
                    {chapter.number} / 03
                  </span>

                  <div className="story-chapter-copy">
                    <span className="story-chapter-eyebrow">
                      {chapter.eyebrow}
                    </span>

                    <h3>{chapter.title}</h3>

                    <p>{chapter.description}</p>

                    <span className="story-chapter-note">
                      {chapter.note}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            <Link href="#benefits" className="story-discover">
              <span className="story-discover-icon">
                <ArrowUpRight size={19} />
              </span>

              <span>DISCOVER THE GOODNESS</span>

              <span className="story-discover-line" />
            </Link>
          </div>

          <div className="story-artwork" aria-hidden="true">
            <div className="story-orbit story-orbit-outer" />
            <div className="story-orbit story-orbit-middle" />
            <div className="story-orbit story-orbit-inner" />

            <div className="story-orbit-dot story-orbit-dot-one" />
            <div className="story-orbit-dot story-orbit-dot-two" />
            <div className="story-orbit-dot story-orbit-dot-three" />

            <div className="story-visuals">
              {chapters.map((chapter) => (
                <div
                  className="story-visual-item"
                  key={chapter.number}
                  style={
                    {
                      "--visual-color": chapter.color,
                    } as CSSProperties
                  }
                >
                  <div className="story-visual-glow" />

                  <Image
                    src={chapter.image}
                    alt={`${chapter.flavor} FRESCO juice bottle`}
                    width={720}
                    height={900}
                    className="story-product-image"
                    sizes="(max-width: 768px) 85vw, 42vw"
                  />

                  <span className="story-visual-caption">
                    {chapter.flavor}
                  </span>
                </div>
              ))}
            </div>

            <div className="story-artwork-label story-artwork-label-top">
              100% NATURAL INSPIRATION
            </div>

            <div className="story-artwork-label story-artwork-label-bottom">
              PURE BY NATURE.
              <br />
              BOLD BY FLAVOR.
            </div>
          </div>
        </div>

        <div className="story-bottom">
          <div className="story-progress">
            {chapters.map((chapter) => (
              <div
                className="story-progress-item"
                key={chapter.number}
              >
                <span className="story-progress-number">
                  {chapter.number}
                </span>

                <span className="story-progress-track">
                  <span />
                </span>

                <span className="story-progress-name">
                  {chapter.eyebrow}
                </span>
              </div>
            ))}
          </div>

          <div className="story-scroll-hint">
            <ArrowDown size={15} strokeWidth={1.5} />
            <span>SCROLL TO EXPLORE</span>
          </div>

          <span className="story-bottom-signature">
            FRESHNESS, REIMAGINED.
          </span>
        </div>
      </div>
    </section>
  );
}
