
import Link from "next/link";


import "./FinalCTA.css";
import FinalCTAMotion from "./FinalCTAMotion";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Flavors", href: "#collection" },
  { label: "Our Story", href: "#experience" },
  { label: "Benefits", href: "#benefits" },
];

function ArrowUpRightIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="19"
      height="19"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function ArrowUpIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="19"
      height="19"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 19V5" />
      <path d="m5 12 7-7 7 7" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="17"
      height="17"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle
        cx="17.5"
        cy="6.5"
        r="1"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="17"
      height="17"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
    </svg>
  );
}

export default function FinalCTA() {
  return (
    <section
      className="final-cta-section"
      id="contact"
    >
      <FinalCTAMotion />
      <div className="final-cta-glow final-cta-glow-one" />
      <div className="final-cta-glow final-cta-glow-two" />

      <div className="final-cta-container">
        <div className="final-cta-content">
        
          <h2 className="final-cta-heading">
            MAKE EVERY
            <br />
            SIP <span>COUNT.</span>
          </h2>

          <p className="final-cta-description">
            Find the flavor that feels like you.
            Keep it fresh. Keep it FRESCO.
          </p>

          <Link
            href="#collection"
            className="final-cta-button"
          >
            DISCOVER YOUR FLAVOR
            <span>
              <ArrowUpRightIcon />
            </span>
          </Link>

          <div className="final-cta-decoration">
            <span className="final-cta-decoration-line" />
<<<<<<< HEAD
         
=======
            <span>YOUR NEXT FAVORITE IS A SIP AWAY.</span>
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
          </div>
        </div>

        <footer className="fresco-footer">
          <div className="footer-main">
            <div className="footer-brand">
              <Link href="#home" className="footer-logo">
                FRESCO<span>.</span>
              </Link>

              <p>
                A fresher way to experience
                <br />
                the bold side of nature.
              </p>

              <div className="footer-socials">
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <InstagramIcon />
                </a>

                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                >
                  <FacebookIcon />
                </a>

                <a
                  href="https://www.youtube.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                >
                  <YoutubeIcon />
                </a>
              </div>
            </div>

            <div className="footer-navigation">
              <span className="footer-column-title">
                EXPLORE
              </span>

              <nav aria-label="Footer navigation">
                {footerLinks.map((link) => (
                  <Link href={link.href} key={link.label}>
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="footer-note">
              <span className="footer-column-title">
                OUR PHILOSOPHY
              </span>

              <p>
                Real ingredients.
                <br />
                Distinctive flavors.
                <br />
                A little more freshness.
              </p>

              <span className="footer-note-mark">
                F / ORIGINALS
              </span>
            </div>

            <a href="#home" className="footer-back-top">
              <ArrowUpIcon />
              <span>BACK TO TOP</span>
            </a>
          </div>

          <div className="footer-bottom">
            <span>
              © 2026 FRESCO. ALL RIGHTS RESERVED.
            </span>
<<<<<<< HEAD
           
=======
            <span>MADE WITH A FRESH PERSPECTIVE.</span>
            <span>FRESH THINKING, EVERY DAY.</span>
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
          </div>
        </footer>
      </div>
    </section>
  );
}
