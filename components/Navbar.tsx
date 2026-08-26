"use client";

import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Categories", href: "#categories" },
  { label: "Sales", href: "#sales" },
  { label: "FAQ", href: "#faq" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/90 dark:bg-[#14171c]/90 backdrop-blur border-b border-black/5 dark:border-white/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-5 md:px-8 py-4">
        {/* Logo (recreated as styled text — no separate logo asset was supplied) */}
        <Link href="#home" className="text-2xl font-extrabold tracking-tight shrink-0">
          <span className="text-brand">Finest</span>
          <span className="text-brand-2">Mart</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-ink/70 dark:text-cream/70">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setActive(link.label)}
              className={`relative pb-1 transition-colors hover:text-brand ${
                active === link.label ? "text-brand" : ""
              }`}
            >
              {link.label}
              {active === link.label && (
                <span className="absolute left-0 -bottom-0.5 h-0.5 w-full bg-brand rounded-full" />
              )}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3 md:gap-4">
          <ThemeToggle />

          {/* Cart */}
          <div className="relative">
            <button
              onClick={() => setCartOpen((o) => !o)}
              aria-label="Savat"
              className="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition text-ink dark:text-cream"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-brand" />
            </button>

            {cartOpen && (
              <div className="absolute right-0 mt-3 w-56 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#1d2129] shadow-xl p-4 text-sm">
                <p className="font-semibold text-ink dark:text-cream mb-1">Savatingiz</p>
                <p className="text-ink/60 dark:text-cream/60">Hozircha bo&apos;sh. Xarid qilishni boshlang!</p>
              </div>
            )}
          </div>

          <Link
            href="/signin"
            className="hidden sm:inline text-sm font-semibold text-brand hover:underline underline-offset-4"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="hidden sm:inline-flex items-center bg-brand text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:brightness-95 transition"
          >
            Sign Up
          </Link>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Menyu"
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-ink dark:text-cream"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile nav panel */}
      {menuOpen && (
        <div className="md:hidden border-t border-black/5 dark:border-white/10 bg-cream dark:bg-[#14171c] px-5 py-4 flex flex-col gap-4 text-sm font-medium text-ink/80 dark:text-cream/80">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => {
                setActive(link.label);
                setMenuOpen(false);
              }}
              className={active === link.label ? "text-brand" : ""}
            >
              {link.label}
            </a>
          ))}
          <div className="flex gap-4 pt-2 border-t border-black/5 dark:border-white/10">
            <Link href="/signin" className="text-brand font-semibold">
              Sign In
            </Link>
            <Link
              href="/signup"
              className="bg-brand text-white font-semibold px-4 py-2 rounded-full"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
