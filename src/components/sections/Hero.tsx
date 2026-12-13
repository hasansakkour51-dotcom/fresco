
"use client";

import Image from "next/image";
<<<<<<< HEAD
import { ArrowDown, ArrowLeftRight, ArrowUpRight } from "lucide-react";
=======
import { ArrowDown, ArrowUpRight } from "lucide-react";
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
import {
  useEffect,
  useRef,
  type PointerEvent,
<<<<<<< HEAD
  type KeyboardEvent as ReactKeyboardEvent,
=======
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
  type CSSProperties,
} from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./Hero.css";
import { useCommerceActions } from "@/features/commerce/CommerceProvider";

gsap.registerPlugin(ScrollTrigger);

const flavors = [
  {
    id: "pomegranate",
    number: "01",
    name: "Pomegranate",
    subtitle: "BOLD & RICH",
    title: ["PURE BY", "NATURE.", "BOLD BY", "FLAVOR"],
    description:
      "Deep, vibrant and naturally bold. Experience the rich taste of freshly pressed pomegranate.",
    image: "/images/hero-pomegranate.webp",
    color: "#b91f42",
    background: "#180d19",
    accent: "#ff8a24",
    note: "THE ORIGINAL",
  },
  {
    id: "citrus",
    number: "02",
    name: "Citrus",
    subtitle: "ZESTY & FRESH",
    title: ["A BURST", "OF SUN.", "A FRESH", "START"],
    description:
      "Bright citrus notes. A refreshing blend made to bring a little sunshine to every moment.",
    image: "/images/hero-citrus.webp",
    color: "#ff8a24",
    background: "#28170e",
    accent: "#ffd18b",
    note: "THE SUNSHINE",
  },
  {
    id: "green",
    number: "03",
    name: "Green Blend",
    subtitle: "PURE & FRESH",
    title: ["FRESH", "ENERGY.", "FEEL THE", "GREEN"],
    description:
      "Crisp cucumber, refreshing lime and fresh mint. A clean, vibrant taste inspired by nature.",
    image: "/images/hero-green-transparent.webp",
    color: "#b6d957",
    background: "#142018",
    accent: "#d9ee9a",
    note: "THE REFRESHER",
  },
];

export default function Hero() {
  const { openQuickView } = useCommerceActions();
  const sectionRef = useRef<HTMLElement>(null);
  const pointerFrameRef = useRef<number | null>(null);

  const pointerEventRef = useRef<{
    x: number;
    y: number;
    target: HTMLElement;
  } | null>(null);
<<<<<<< HEAD
  const swipeStartRef = useRef<{ x: number; y: number; pointerId: number } | null>(null);
  const mobileNavigateRef = useRef<((direction: -1 | 1) => void) | null>(null);
=======
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const updateNavbarTheme = (flavorId: string) => {
      const root = document.documentElement;

      if (root.dataset.navbarTheme === flavorId) return;

      root.dataset.navbarTheme = flavorId;

      window.dispatchEvent(
        new CustomEvent("fresco:navbar-theme", {
          detail: { theme: flavorId },
        })
      );
    };

    const panels = gsap.utils.toArray<HTMLElement>(
      ".flavor-panel",
      section
    );

    const firstPanel = panels[0];

    if (!firstPanel || panels.length !== flavors.length) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
<<<<<<< HEAD
    const isMobile = window.matchMedia("(max-width: 700px)").matches;
=======
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005

    let activeMotionTweens: gsap.core.Tween[] = [];

    const ctx = gsap.context(() => {
      gsap.set(panels, {
        autoAlpha: 0,
        scale: 1.025,
      });

      gsap.set(firstPanel, {
        autoAlpha: 1,
        scale: 1,
      });

      if (reducedMotion) {
        gsap.set(panels, { clearProps: "all" });

        panels.forEach((panel) => {
          panel.removeAttribute("aria-hidden");
          panel.inert = false;

<<<<<<< HEAD
          const action = panel.querySelector<HTMLButtonElement>(
=======
          const action = panel.querySelector<HTMLAnchorElement>(
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
            ".experience-action"
          );

          if (action) action.tabIndex = 0;
        });

        ScrollTrigger.create({
          trigger: section,
          start: "top 70%",
          end: "bottom 30%",
          onEnter: () => updateNavbarTheme("pomegranate"),
          onEnterBack: () => updateNavbarTheme("pomegranate"),
        });

        return;
      }

<<<<<<< HEAD
           // First flavor intro
           const intro = gsap.timeline({
            defaults: {
              ease: "power3.out",
            },
          });
    
          intro.from(
            firstPanel.querySelectorAll(".experience-title-line"),
            {
              yPercent: 110,
              opacity: 0,
              duration: 1,
              stagger: 0.12,
            }
          );
    
          // Filter missing elements before passing targets to GSAP.
          const introTargets = [
            firstPanel.querySelector(".flavor-subtitle"),
            firstPanel.querySelector(".flavor-description"),
            firstPanel.querySelector(".experience-action"),
          ].filter(
            (target): target is HTMLElement =>
              target instanceof HTMLElement
          );
    
          if (introTargets.length > 0) {
            intro.from(
              introTargets,
              {
                y: 25,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
              },
              "-=0.5"
            );
          }
=======
      // First flavor intro
      const intro = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      intro
        .from(
          firstPanel.querySelectorAll(".experience-title-line"),
          {
            yPercent: 110,
            opacity: 0,
            duration: 1,
            stagger: 0.12,
          }
        )
        .from(
          [
            firstPanel.querySelector(".flavor-subtitle"),
            firstPanel.querySelector(".flavor-description"),
            firstPanel.querySelector(".experience-action"),
          ],
          {
            y: 25,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
          },
          "-=0.5"
        );

>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
      // Keep continuous motion running only for the visible flavor.
      // Hidden panels no longer spend time animating off-screen.
      const activatePanelMotion = (panel: HTMLElement) => {
        activeMotionTweens.forEach((tween) => tween.kill());
        activeMotionTweens = [];

        const orbitOne = panel.querySelector(".flavor-orbit--one");
        const orbitTwo = panel.querySelector(".flavor-orbit--two");
        const productImage = panel.querySelector(".flavor-product__image");

        if (orbitOne) {
          gsap.set(orbitOne, { rotation: 0 });

          activeMotionTweens.push(
            gsap.to(orbitOne, {
              rotation: 360,
              duration: 35,
              repeat: -1,
              ease: "none",
            })
          );
        }

        if (orbitTwo) {
          gsap.set(orbitTwo, {
            rotationX: 65,
            rotationZ: -20,
            transformPerspective: 900,
          });

          activeMotionTweens.push(
            gsap.to(orbitTwo, {
              rotationZ: 340,
              duration: 27,
              repeat: -1,
              ease: "none",
            })
          );
        }

        if (productImage) {
          gsap.set(productImage, { y: 0 });

          activeMotionTweens.push(
            gsap.to(productImage, {
              y: -13,
              duration: 3,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            })
          );
        }
      };

<<<<<<< HEAD
      if (isMobile) {
        let activeIndex = 0;
        const progressFill = section.querySelector<HTMLElement>(
          ".flavor-progress__fill"
        );
        const progressSteps = Array.from(
          section.querySelectorAll<HTMLElement>("[data-flavor-step]")
        );

        if (progressFill) {
          gsap.set(progressFill, { scaleX: 1, transformOrigin: "left center" });
        }
        activatePanelMotion(firstPanel);

        const navigate = (direction: -1 | 1) => {
          const nextIndex = Math.max(
            0,
            Math.min(panels.length - 1, activeIndex + direction)
          );

          if (nextIndex === activeIndex) return;

          const previousPanel = panels[activeIndex];
          const nextPanel = panels[nextIndex];

          activeIndex = nextIndex;

          previousPanel.setAttribute("aria-hidden", "true");
          previousPanel.inert = true;
          nextPanel.setAttribute("aria-hidden", "false");
          nextPanel.inert = false;

          panels.forEach((panel, index) => {
            const isActive = index === activeIndex;
            panel.style.zIndex = isActive ? "1" : "0";

            const action = panel.querySelector<HTMLButtonElement>(
              ".experience-action"
            );

            if (action) {
              action.tabIndex = isActive ? 0 : -1;
            }
          });

          activatePanelMotion(nextPanel);
          updateNavbarTheme(flavors[activeIndex].id);

          gsap.to(previousPanel, {
            autoAlpha: 0,
            scale: 0.975,
            duration: 0.24,
            ease: "power2.in",
            overwrite: true,
          });

          gsap.fromTo(
            nextPanel,
            { autoAlpha: 0, scale: 1.035 },
            {
              autoAlpha: 1,
              scale: 1,
              duration: 0.38,
              ease: "power3.out",
              overwrite: true,
            }
          );

          if (progressFill) {
            gsap.to(progressFill, {
              scaleX: (activeIndex + 1) / panels.length,
              duration: 0.32,
              ease: "power2.out",
              overwrite: true,
            });
          }

          progressSteps.forEach((step, index) => {
            if (index === activeIndex) {
              step.setAttribute("aria-current", "step");
            } else {
              step.removeAttribute("aria-current");
            }
          });
        };

        mobileNavigateRef.current = navigate;
        return;
      }

=======
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
      activatePanelMotion(firstPanel);

      // Flavor journey
      let lastActiveIndex = -1;

      const journey = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=280%",
          pin: true,
          pinSpacing: true,
          refreshPriority: 1,
          scrub: 1.1,
          anticipatePin: 1,
          invalidateOnRefresh: true,

          onEnter: () => updateNavbarTheme("pomegranate"),
          onEnterBack: () => updateNavbarTheme("green"),

          onUpdate: () => {
            let activeIndex = 0;
            let highestOpacity = -1;

            panels.forEach((panel, index) => {
              const opacity = Number(
                gsap.getProperty(panel, "opacity")
              );

              if (opacity > highestOpacity) {
                highestOpacity = opacity;
                activeIndex = index;
              }
            });

            if (activeIndex === lastActiveIndex) return;

            lastActiveIndex = activeIndex;
            activatePanelMotion(panels[activeIndex]);

            panels.forEach((panel, index) => {
              const inactive = index !== activeIndex;

              panel.setAttribute("aria-hidden", String(inactive));
              panel.inert = inactive;

<<<<<<< HEAD
              const action = panel.querySelector<HTMLButtonElement>(
=======
              const action = panel.querySelector<HTMLAnchorElement>(
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
                ".experience-action"
              );

              if (action) {
                action.tabIndex = inactive ? -1 : 0;
              }
            });

<<<<<<< HEAD
            section.querySelectorAll<HTMLElement>("[data-flavor-step]").forEach((step, index) => {
              if (index === activeIndex) {
                step.setAttribute("aria-current", "step");
              } else {
                step.removeAttribute("aria-current");
              }
            });

=======
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
            updateNavbarTheme(flavors[activeIndex].id);
          },
        },
      });

<<<<<<< HEAD
      mobileNavigateRef.current = (direction) => {
        const trigger = journey.scrollTrigger;
        if (!trigger) return;

        const currentIndex = Math.max(0, lastActiveIndex);
        const nextIndex = Math.max(
          0,
          Math.min(panels.length - 1, currentIndex + direction)
        );

        if (nextIndex === currentIndex) return;

        const progress = nextIndex / (panels.length - 1);
        window.scrollTo({
          top: trigger.start + (trigger.end - trigger.start) * progress,
          behavior: "smooth",
        });
      };

=======
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
      journey.to(
        firstPanel.querySelector(".experience-intro"),
        {
          y: -45,
          opacity: 0,
          duration: 0.45,
          ease: "power2.in",
        },
        0.65
      );

      journey.to(
        firstPanel.querySelector(".experience-flavor-info"),
        {
          y: -35,
          opacity: 0,
          duration: 0.35,
          ease: "power2.in",
        },
        0.7
      );

      flavors.forEach((flavor, index) => {
        if (index === 0) return;

        const previousPanel = panels[index - 1];
        const currentPanel = panels[index];

        const position = index;

        journey.to(
          previousPanel,
          {
            autoAlpha: 0,
            scale: 0.96,
            duration: 0.55,
            ease: "power2.inOut",
          },
          position
        );

        journey.fromTo(
          currentPanel,
          {
            autoAlpha: 0,
            scale: 1.06,
          },
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.65,
            ease: "power2.out",
          },
          position + 0.08
        );

        journey.fromTo(
          currentPanel.querySelector(".flavor-product"),
          {
            y: 90,
            rotateZ: index === 1 ? 9 : -9,
            scale: 0.82,
          },
          {
            y: 0,
            rotateZ: 0,
            scale: 1,
            duration: 0.75,
            ease: "power3.out",
          },
          position + 0.08
        );

        journey.fromTo(
          currentPanel.querySelectorAll(".experience-title-line"),
          {
            yPercent: 110,
            opacity: 0,
          },
          {
            yPercent: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.65,
            ease: "power3.out",
          },
          position + 0.12
        );

        journey.fromTo(
          currentPanel.querySelector(".flavor-subtitle"),
          {
            y: 25,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power3.out",
          },
          position + 0.3
        );

        journey.fromTo(
          currentPanel.querySelector(".flavor-description"),
          {
            y: 20,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power3.out",
          },
          position + 0.4
        );

        journey.fromTo(
          currentPanel.querySelector(".experience-action"),
          {
            y: 20,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power3.out",
          },
          position + 0.48
        );
      });

      journey.fromTo(
        section.querySelector(".flavor-progress__fill"),
        {
          scaleY: 0,
        },
        {
          scaleY: 1,
          duration: 2.8,
          ease: "none",
        },
        0
      );

      journey.to(
        section.querySelector(".experience-scroll-cue"),
        {
          opacity: 0,
          y: 15,
          duration: 0.2,
        },
        2.55
      );

    }, section);

    return () => {
      if (pointerFrameRef.current !== null) {
        cancelAnimationFrame(pointerFrameRef.current);
      }

      activeMotionTweens.forEach((tween) => tween.kill());
<<<<<<< HEAD
      mobileNavigateRef.current = null;
      swipeStartRef.current = null;
=======
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
      ctx.revert();
    };
  }, []);

  // Mouse parallax
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;

    pointerEventRef.current = {
      x: event.clientX,
      y: event.clientY,
      target: event.currentTarget,
    };

    if (pointerFrameRef.current !== null) return;

    pointerFrameRef.current = window.requestAnimationFrame(() => {
      pointerFrameRef.current = null;

      const latest = pointerEventRef.current;
      const section = sectionRef.current;

      if (!latest || !section) return;

      const bounds = latest.target.getBoundingClientRect();

      if (!bounds.width || !bounds.height) return;

      const x = (latest.x - bounds.left) / bounds.width;
      const y = (latest.y - bounds.top) / bounds.height;

      const panels = gsap.utils.toArray<HTMLElement>(
        ".flavor-panel",
        section
      );

      const activePanel = panels.reduce<HTMLElement | null>(
        (active, panel) => {
          const opacity = Number(gsap.getProperty(panel, "opacity"));

          const activeOpacity = active
            ? Number(gsap.getProperty(active, "opacity"))
            : 0.5;

          return opacity > activeOpacity ? panel : active;
        },
        null
      );

      if (!activePanel) return;

      gsap.to(activePanel.querySelector(".flavor-product__tilt"), {
        rotateY: (x - 0.5) * 13,
        rotateX: (y - 0.5) * -10,
        duration: 0.9,
        ease: "power3.out",
        overwrite: "auto",
      });

      gsap.to(activePanel.querySelector(".flavor-depth"), {
        x: (x - 0.5) * -22,
        y: (y - 0.5) * -16,
        duration: 1,
        ease: "power3.out",
        overwrite: "auto",
      });

      gsap.to(
        activePanel.querySelectorAll(".flavor-orbit__particle"),
        {
          x: (x - 0.5) * -18,
          y: (y - 0.5) * -14,
          duration: 1.2,
          ease: "power3.out",
          overwrite: "auto",
        }
      );
    });
  };

  const handlePointerLeave = () => {
    if (pointerFrameRef.current !== null) {
      cancelAnimationFrame(pointerFrameRef.current);
    }

    pointerFrameRef.current = null;
    pointerEventRef.current = null;

    const section = sectionRef.current;

    if (!section) return;

    gsap.to(
      section.querySelectorAll(
        ".flavor-product__tilt, .flavor-depth, .flavor-orbit__particle"
      ),
      {
        x: 0,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        duration: 1,
        ease: "power3.out",
        overwrite: "auto",
      }
    );
  };

<<<<<<< HEAD
  const handleSwipePointerDown = (event: PointerEvent<HTMLElement>) => {
    if (
      event.pointerType === "mouse" ||
      !event.isPrimary ||
      !window.matchMedia("(max-width: 700px)").matches
    ) {
      return;
    }

    const target = event.target as HTMLElement;

    if (target.closest("button, a, input, select, textarea")) return;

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
      ref={sectionRef}
      id="home"
      className="fresco-experience"
<<<<<<< HEAD
      role="region"
      aria-roledescription="carousel"
      aria-label="FRESCO flavor showcase. Use the left and right arrow keys to change flavors."
      tabIndex={0}
      onPointerDown={handleSwipePointerDown}
      onPointerUp={handleSwipePointerUp}
      onPointerCancel={() => { swipeStartRef.current = null; }}
      onKeyDown={handleSwipeKeyDown}
=======
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="experience-background" />

      {flavors.map((flavor, index) => {
        const HeadingTag = index === 0 ? "h1" : "h2";

        return (
          <div
            key={flavor.id}
            className={`flavor-panel flavor-panel--${flavor.id}`}
            aria-hidden={index !== 0}
            inert={index !== 0}
            style={
              {
                "--flavor-color": flavor.color,
                "--flavor-background": flavor.background,
                "--flavor-accent": flavor.accent,
              } as CSSProperties
            }
          >
            <div className="flavor-atmosphere" />
            <div className="flavor-grain" />

            <div className="flavor-copy">
              <div className="experience-intro">
                <HeadingTag className="experience-title">
                  {flavor.title.map((line, lineIndex) => (
                    <span
                      key={`${flavor.id}-${lineIndex}`}
                      className={`experience-title-line ${
                        lineIndex === 1 ? "is-accent" : ""
                      }`}
                    >
                      {line}

                      {lineIndex === 3 && (
                        <span className="experience-title-period">
                          .
                        </span>
                      )}
                    </span>
                  ))}
                </HeadingTag>
              </div>

              <div className="experience-flavor-info">
<<<<<<< HEAD
                
=======
                <span className="flavor-copy-line flavor-subtitle">
                  {flavor.subtitle}
                </span>
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005

                <p className="flavor-description">
                  {flavor.description}
                </p>

                <button
                  type="button"
                  className="experience-action"
                  tabIndex={index === 0 ? 0 : -1}
                  onClick={() => openQuickView(flavor.id as "pomegranate" | "citrus" | "green")}
                >
                  <span>Discover this flavor</span>
                  <ArrowUpRight size={19} />
                </button>
              </div>
            </div>

            <div className="flavor-visual">
              <div className="flavor-halo" />

              <div className="flavor-orbit flavor-orbit--one">
                <span className="flavor-orbit__particle" />
              </div>

              <div className="flavor-orbit flavor-orbit--two">
                <span className="flavor-orbit__particle flavor-orbit__particle--small" />
              </div>

              <div className="flavor-depth">
                <div className="flavor-product">
                  <div className="flavor-product__tilt">
                    <div className="flavor-product__image-wrap">
                      <Image
                        src={flavor.image}
                        alt={`FRESCO ${flavor.name} premium cold-pressed juice`}
                        fill
                        preload={index === 0}
                        fetchPriority={index === 0 ? "high" : "auto"}
                        quality={70}
                        sizes="(max-width: 650px) 76vw, 45vw"
                        className="flavor-product__image"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flavor-product-caption">
                <span>{flavor.number}</span>
                <i />

                <div>
                  <small>{flavor.note}</small>
                  <strong>{flavor.name}</strong>
                </div>
              </div>
            </div>

<<<<<<< HEAD
           
=======
            <div className="flavor-bottom-line">
              <span>FRESHLY PRESSED. FULL OF CHARACTER.</span>
              <span>100% NATURAL · COLD PRESSED</span>
            </div>
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
          </div>
        );
      })}

      <div className="experience-topline">
        <span className="experience-brand">
          FRESCO<span>.</span>
        </span>

<<<<<<< HEAD
      
=======
        <span className="experience-topline-note">
          ONE BOTTLE. THREE FLAVORS.
        </span>
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
      </div>

      <div className="flavor-progress" aria-hidden="true">
        <div className="flavor-progress__track">
          <div className="flavor-progress__fill" />
        </div>

<<<<<<< HEAD
        <div className="flavor-progress__labels" aria-hidden="true">
          {flavors.map((flavor, index) => (
            <span
              key={flavor.id}
              data-flavor-step={index}
              aria-current={index === 0 ? "step" : undefined}
            >
              {flavor.number}
            </span>
          ))}
        </div>
      </div>

      <div className="experience-scroll-cue" aria-hidden="true">
        <div className="experience-scroll-icon experience-scroll-icon--desktop">
          <ArrowDown size={17} />
        </div>
        <div className="experience-scroll-icon experience-scroll-icon--mobile">
          <ArrowLeftRight size={17} />
        </div>
        <span className="experience-cue-desktop">SCROLL TO DISCOVER</span>
        <span className="experience-cue-mobile">SWIPE TO EXPLORE</span>
=======
        <div className="flavor-progress__labels">
          <span>01</span>
          <span>02</span>
          <span>03</span>
        </div>
      </div>

      <div className="experience-scroll-cue">
        <div className="experience-scroll-icon">
          <ArrowDown size={17} />
        </div>

        <span>SCROLL TO DISCOVER</span>
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
      </div>
    </section>
  );
}
