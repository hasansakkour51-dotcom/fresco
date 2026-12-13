
"use client";

import { useEffect, useState } from "react";
import "./Preloader.css";

export default function Preloader() {
  const [isLeaving, setIsLeaving] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let finished = false;
    let finishTimer: ReturnType<typeof setTimeout>;
    let exitTimer: ReturnType<typeof setTimeout>;
   

    const startTime = Date.now();

    const finishLoading = () => {
      if (finished) return;
      finished = true;

      const elapsed = Date.now() - startTime;
      const delay = Math.max(0, 1150 - elapsed);

      finishTimer = setTimeout(() => {
        setIsLeaving(true);

        exitTimer = setTimeout(() => {
          setIsVisible(false);
          document.body.style.overflow = previousOverflow;
        }, 800);
      }, delay);
    };

    if (document.readyState === "complete") {
      finishLoading();
    } else {
      window.addEventListener("load", finishLoading, { once: true });
    }

    const fallback = setTimeout(finishLoading, 3500);

    return () => {
      window.removeEventListener("load", finishLoading);
      clearTimeout(fallback);
      clearTimeout(finishTimer);
      clearTimeout(exitTimer);
 
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`fresco-loader ${isLeaving ? "is-leaving" : ""}`}
      role="status"
      aria-label="Loading FRESCO"
    >
      <div className="fresco-loader__grain" />

      <div className="fresco-loader__glow fresco-loader__glow--red" />
      <div className="fresco-loader__glow fresco-loader__glow--orange" />
      <div className="fresco-loader__glow fresco-loader__glow--green" />

      <div className="fresco-loader__content">
        <div className="fresco-loader__top">
          <span>F / FRESCO STUDIO</span>
          <span>PURE BY NATURE</span>
        </div>

        <div className="fresco-loader__brand">
          <div className="fresco-loader__brand-line">
            <span className="fresco-loader__letter">F</span>
            <span className="fresco-loader__letter">R</span>
            <span className="fresco-loader__letter">E</span>
            <span className="fresco-loader__letter">S</span>
            <span className="fresco-loader__letter">C</span>
            <span className="fresco-loader__letter">O</span>
            <span className="fresco-loader__registered">®</span>
          </div>

<<<<<<< HEAD
         
=======
          <div className="fresco-loader__tagline">
            <span>PURE BY NATURE.</span>
            <span>BOLD BY FLAVOR.</span>
          </div>
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
        </div>

        <div className="fresco-liquid" aria-hidden="true">
          <div className="fresco-liquid__field" />
          <div className="fresco-liquid__shape fresco-liquid__shape--one" />
          <div className="fresco-liquid__shape fresco-liquid__shape--two" />
          <div className="fresco-liquid__shape fresco-liquid__shape--three" />

          <div className="fresco-liquid__highlight fresco-liquid__highlight--one" />
          <div className="fresco-liquid__highlight fresco-liquid__highlight--two" />

          <div className="fresco-liquid__core" />
        </div>

        <div className="fresco-loader__bottom">
          <div className="fresco-loader__flavors">
<<<<<<< HEAD
          
            <i className="flavor-dot flavor-dot--red" />
            <i className="flavor-dot flavor-dot--orange" />
            <i className="flavor-dot flavor-dot--green" />
           
=======
            <span>POMEGRANATE</span>
            <i className="flavor-dot flavor-dot--red" />
            <i className="flavor-dot flavor-dot--orange" />
            <i className="flavor-dot flavor-dot--green" />
            <span>GREEN BLEND</span>
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
          </div>

          <div className="fresco-loader__progress">
            <span />
          </div>

<<<<<<< HEAD
        
=======
          <div className="fresco-loader__footer">
            <span>CRAFTED FROM NATURE</span>
            <span>AN EXPERIENCE IN MOTION</span>
          </div>
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
        </div>
      </div>

      <div className="fresco-loader__exit" />
    </div>
  );
}
