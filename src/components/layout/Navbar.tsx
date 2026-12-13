
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, ShoppingBag, X } from "lucide-react";
import { useCommerceActions, useCommerceCart } from "@/features/commerce/CommerceProvider";
import "./Navbar.css";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Flavors", href: "#collection" },
  { label: "Our Story", href: "#story" },
  { label: "Benefits", href: "#benefits" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { openCart } = useCommerceActions();
  const { itemCount } = useCommerceCart();

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  return (
    <header
      className={`fresco-navbar ${isScrolled ? "is-scrolled" : ""}`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          closeMenu();

          event.currentTarget
            .querySelector<HTMLButtonElement>(".fresco-navbar__toggle")
            ?.focus();
        }
      }}
    >
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div className="fresco-navbar__inner">
        <Link
          href="#home"
          className="fresco-logo"
          aria-label="FRESCO home"
          onClick={closeMenu}
        >
          FRESCO<span>.</span>
        </Link>

        <nav
          className="fresco-navbar__links"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="#collection"
          className="fresco-navbar__cta"
          onClick={closeMenu}
        >
          <span>Discover Juice</span>
          <ArrowUpRight size={17} />
        </Link>

        <button type="button" className="fresco-cart-trigger" onClick={openCart} aria-label={`Open shopping bag, ${itemCount} items`}>
          <ShoppingBag size={19} strokeWidth={1.7} />
          <span className="fresco-cart-count" aria-live="polite">{itemCount > 99 ? "99+" : itemCount}</span>
        </button>

        <button
          type="button"
          className="fresco-navbar__toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="fresco-mobile-menu"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      <div
        id="fresco-mobile-menu"
        className={`fresco-mobile-menu ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeMenu();
          }
        }}
      >
        <nav aria-label="Mobile navigation">
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              style={{
                transitionDelay: menuOpen ? `${index * 70}ms` : "0ms",
              }}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span>0{index + 1}</span>
              {link.label}
            </Link>
          ))}

          <Link
            href="#collection"
            className="fresco-mobile-menu__cta"
            onClick={closeMenu}
            tabIndex={menuOpen ? 0 : -1}
          >
            Discover Our Flavors
            <ArrowUpRight size={19} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
