
"use client";

import { useLayoutEffect, useRef } from "react";
<<<<<<< HEAD
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent, PointerEvent } from "react";
=======
import type { CSSProperties } from "react";
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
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
<<<<<<< HEAD
  const swipeStartRef = useRef<{ x: number; y: number; pointerId: number } | null>(null);
  const mobileNavigateRef = useRef<((direction: -1 | 1) => void) | null>(null);
=======
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005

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

<<<<<<< HEAD
    mm.add("(min-width: 769px) and (prefers-reduced-motion: no-preference)", () => {
=======
    mm.add("(prefers-reduced-motion: no-preference)", () => {
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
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
<<<<<<< HEAD

              if (index === activeIndex) {
                progressItems[index]?.setAttribute("aria-current", "step");
              } else {
                progressItems[index]?.removeAttribute("aria-current");
              }
=======
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
            });

            updateNavbarTheme(chapters[activeIndex].navbarTheme);
          },
        },
      });

<<<<<<< HEAD
      mobileNavigateRef.current = (direction) => {
        const trigger = timeline.scrollTrigger;
        if (!trigger) return;

        const currentIndex = Math.max(0, lastActiveIndex);
        const nextIndex = Math.max(
          0,
          Math.min(chapterElements.length - 1, currentIndex + direction)
        );

        if (nextIndex === currentIndex) return;

        const progress = nextIndex / (chapterElements.length - 1);
        window.scrollTo({
          top: trigger.start + (trigger.end - trigger.start) * progress,
          behavior: "smooth",
        });
      };

=======
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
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

<<<<<<< HEAD
    mm.add("(max-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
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
      const accent = section.querySelector<HTMLElement>(".story-heading-accent");

      if (
        chapterElements.length !== chapters.length ||
        visuals.length !== chapters.length ||
        progressItems.length !== chapters.length ||
        !stage ||
        !accent
      ) {
        return;
      }

      let activeIndex = 0;

      gsap.set(chapterElements, { autoAlpha: 0, y: 20 });
      gsap.set(chapterElements[0], { autoAlpha: 1, y: 0 });
      gsap.set(visuals, { autoAlpha: 0, scale: 0.94, y: 16 });
      gsap.set(visuals[0], { autoAlpha: 1, scale: 1, y: 0 });
      gsap.set(progressItems, { scaleX: 1, transformOrigin: "left center" });

      progressItems.forEach((item, index) => {
        if (index === 0) {
          item.setAttribute("aria-current", "step");
        } else {
          item.removeAttribute("aria-current");
        }

        const fill = item.querySelector<HTMLElement>(".story-progress-track span");
        if (fill) {
          gsap.set(fill, {
            scaleX: index === 0 ? 1 : 0.18,
            transformOrigin: "left center",
          });
        }
      });

      const navigate = (direction: -1 | 1) => {
        const nextIndex = Math.max(
          0,
          Math.min(chapterElements.length - 1, activeIndex + direction)
        );

        if (nextIndex === activeIndex) return;

        const previousIndex = activeIndex;
        const previousChapter = chapterElements[previousIndex];
        const nextChapter = chapterElements[nextIndex];
        const previousVisual = visuals[previousIndex];
        const nextVisual = visuals[nextIndex];

        activeIndex = nextIndex;

        previousChapter.setAttribute("aria-hidden", "true");
        previousChapter.inert = true;
        nextChapter.setAttribute("aria-hidden", "false");
        nextChapter.inert = false;

        gsap.to(previousChapter, {
          autoAlpha: 0,
          y: -16,
          duration: 0.2,
          ease: "power2.in",
          overwrite: true,
        });
        gsap.fromTo(
          nextChapter,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.34,
            ease: "power3.out",
            overwrite: true,
          }
        );

        gsap.to(previousVisual, {
          autoAlpha: 0,
          scale: 0.94,
          y: -10,
          duration: 0.22,
          ease: "power2.in",
          overwrite: true,
        });
        gsap.fromTo(
          nextVisual,
          { autoAlpha: 0, scale: 1.035, y: 14 },
          {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            duration: 0.38,
            ease: "power3.out",
            overwrite: true,
          }
        );

        progressItems.forEach((item, index) => {
          if (index === activeIndex) {
            item.setAttribute("aria-current", "step");
          } else {
            item.removeAttribute("aria-current");
          }

          const fill = item.querySelector<HTMLElement>(".story-progress-track span");
          if (!fill) return;

          gsap.to(fill, {
            scaleX: index === activeIndex ? 1 : 0.18,
            duration: 0.28,
            ease: "power2.out",
            overwrite: true,
          });
        });

        gsap.to(stage, {
          "--story-accent": chapters[nextIndex].color,
          duration: 0.25,
          overwrite: true,
        });
        gsap.to(accent, {
          color: chapters[nextIndex].color,
          duration: 0.25,
          overwrite: true,
        });

        updateNavbarTheme(chapters[nextIndex].navbarTheme);
      };

      mobileNavigateRef.current = navigate;
      updateNavbarTheme(chapters[0].navbarTheme);

      return () => {
        mobileNavigateRef.current = null;
        gsap.killTweensOf([...chapterElements, ...visuals, stage, accent]);
      };
    });

=======
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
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
<<<<<<< HEAD
      mobileNavigateRef.current = null;
      swipeStartRef.current = null;
=======
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
      mm.revert();
    };
  }, []);

<<<<<<< HEAD
  const handleSwipePointerDown = (event: PointerEvent<HTMLElement>) => {
    if (
      event.pointerType === "mouse" ||
      !event.isPrimary ||
      !window.matchMedia("(max-width: 768px)").matches
    ) {
      return;
    }

    const target = event.target as HTMLElement;
    if (target.closest("a, button, input, select, textarea")) return;

    swipeStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      pointerId: event.pointerId,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleSwipePointerUp = (event: PointerEvent<HTMLElement>) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;

    if (!start || start.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;

    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY) * 1.2) {
      return;
    }

    mobileNavigateRef.current?.(deltaX < 0 ? 1 : -1);
  };

  const handleSwipeKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget) {
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      mobileNavigateRef.current?.(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      mobileNavigateRef.current?.(-1);
    }
  };

=======
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
  return (
    <section
      className="story-section"
      id="story"
      ref={sectionRef}
<<<<<<< HEAD
      role="region"
      aria-roledescription="carousel"
      aria-label="FRESCO brand story chapters. Use the left and right arrow keys to change chapters."
      tabIndex={0}
      onPointerDown={handleSwipePointerDown}
      onPointerUp={handleSwipePointerUp}
      onPointerCancel={() => { swipeStartRef.current = null; }}
      onKeyDown={handleSwipeKeyDown}
=======
      aria-label="The FRESCO story"
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
    >
      <div className="story-stage">
        <div className="story-grain" aria-hidden="true" />

        <div className="story-topline">
          <span className="story-brand-label">
            FRESCO <span>®</span>
          </span>

<<<<<<< HEAD
         

        
=======
          <span className="story-topline-center">
            THE GOODNESS BEHIND EVERY BOTTLE
          </span>

          <span className="story-estimate">EST. 2026</span>
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
        </div>

        <div className="story-layout">
          <div className="story-content">
            <div className="story-heading">
              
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
<<<<<<< HEAD
               
=======
                    <span className="story-chapter-eyebrow">
                      {chapter.eyebrow}
                    </span>

>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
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
                    height={1080}
                    quality={70}
                    className="story-product-image"
                    sizes="(max-width: 768px) 72vw, 34vw"
                  />

<<<<<<< HEAD
                
=======
                  <span className="story-visual-caption">
                    {chapter.flavor}
                  </span>
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
                </div>
              ))}
            </div>

<<<<<<< HEAD
          

           
=======
            <div className="story-artwork-label story-artwork-label-top">
              100% NATURAL INSPIRATION
            </div>

            <div className="story-artwork-label story-artwork-label-bottom">
              ROOTED IN REAL INGREDIENTS.
              <br />
              MADE FOR THE MOMENT.
            </div>
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
          </div>
        </div>

        <div className="story-bottom">
          <div className="story-progress">
            {chapters.map((chapter) => (
              <div
                className="story-progress-item"
                key={chapter.number}
<<<<<<< HEAD
                aria-current={chapter.number === "01" ? "step" : undefined}
=======
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
              >
                <span className="story-progress-number">
                  {chapter.number}
                </span>

                <span className="story-progress-track">
                  <span />
                </span>

<<<<<<< HEAD
=======
                <span className="story-progress-name">
                  {chapter.eyebrow}
                </span>
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
              </div>
            ))}
          </div>

<<<<<<< HEAD
          <div className="story-scroll-hint" aria-hidden="true">
            <ArrowDown className="story-scroll-icon-desktop" size={15} strokeWidth={1.5} />
            <span className="story-scroll-text-desktop">SCROLL TO EXPLORE</span>
            <span className="story-scroll-text-mobile">SWIPE TO EXPLORE</span>
          </div>

          
=======
          <div className="story-scroll-hint">
            <ArrowDown size={15} strokeWidth={1.5} />
            <span>SCROLL TO EXPLORE</span>
          </div>

          <span className="story-bottom-signature">
            FRESHNESS, REIMAGINED.
          </span>
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
        </div>
      </div>
    </section>
  );
}
