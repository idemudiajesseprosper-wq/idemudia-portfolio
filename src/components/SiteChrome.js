"use client";

import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navigationItems = [
  ["Home", "/"],
  ["About", "/about"],
  ["Work", "/work"],
  ["Contact", "/contact"],
  ["Start a project", "/contact"],
];

function Header({ theme, onToggleTheme, themeSwitching }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    const mobileQuery = window.matchMedia("(max-width: 700px)");
    const closeOnDesktop = (event) => {
      if (!event.matches) setOpen(false);
    };
    mobileQuery.addEventListener("change", closeOnDesktop);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      mobileQuery.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  return (
    <>
      <header className="header">
        <Link
          className="brand"
          href="/"
          aria-label="Prosper Idemudia, home"
          onClick={() => setOpen(false)}
        >
          <span className="brand-icon">
            <Image
              src="/prosper-symbol.png"
              alt=""
              fill
              sizes="52px"
              priority
              unoptimized
            />
          </span>
        </Link>
        <nav className="nav" aria-label="Main navigation">
          {navigationItems.map(([name, href]) => (
            <Link
              key={name}
              className={
                name === "Start a project" ? "nav-mobile-project" : undefined
              }
              href={href}
              aria-current={
                name !== "Start a project" && pathname === href
                  ? "page"
                  : undefined
              }
            >
              {name}
              {name === "Start a project" && (
                <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
              )}
            </Link>
          ))}
        </nav>
        <Link className="header-project" href="/contact">
          Start a project
        </Link>
        <button
          type="button"
          className="theme-toggle"
          aria-label={
            theme === "light" ? "Switch to dark mode" : "Switch to light mode"
          }
          aria-pressed={theme === "dark"}
          title={theme === "light" ? "Dark mode" : "Light mode"}
          disabled={themeSwitching}
          onClick={onToggleTheme}
        >
          {theme === "light" ? (
            <Moon size={19} strokeWidth={1.6} />
          ) : (
            <Sun size={19} strokeWidth={1.6} />
          )}
        </button>
        <button
          type="button"
          className="menu"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="mobile-navigation"
          aria-expanded={open}
          onClick={() => setOpen((wasOpen) => !wasOpen)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      <nav
        id="mobile-navigation"
        className={
          open
            ? "mobile-navigation mobile-navigation-open"
            : "mobile-navigation"
        }
        aria-label="Mobile navigation"
        inert={!open}
      >
        <div className="mobile-navigation-links">
          {navigationItems.map(([name, href], index) => (
            <Link
              key={name}
              href={href}
              style={{ "--nav-index": index }}
              aria-current={
                name !== "Start a project" && pathname === href
                  ? "page"
                  : undefined
              }
              onClick={() => setOpen(false)}
            >
              {name}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
export default function SiteChrome({ children }) {
  const [theme, setTheme] = useState("light");
  const [wipe, setWipe] = useState(null);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("prosper-theme");
    const initialTheme = savedTheme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = initialTheme;
    setTheme(initialTheme);
  }, []);

  function toggleTheme(event) {
    if (wipe) return;
    const nextTheme = theme === "light" ? "dark" : "light";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.localStorage.setItem("prosper-theme", nextTheme);
      document.documentElement.dataset.theme = nextTheme;
      setTheme(nextTheme);
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    setWipe({
      nextTheme,
      phase: "cover",
      x: `${rect.left + rect.width / 2}px`,
      y: `${rect.top + rect.height / 2}px`,
    });
  }

  function advanceWipe() {
    if (wipe?.phase === "cover") {
      window.localStorage.setItem("prosper-theme", wipe.nextTheme);
      document.documentElement.dataset.theme = wipe.nextTheme;
      setTheme(wipe.nextTheme);
      setWipe({ ...wipe, phase: "reveal" });
    } else {
      setWipe(null);
    }
  }

  return (
    <div className="site-shell">
      {wipe && (
        <div
          className={`theme-wipe theme-wipe-${wipe.phase} theme-wipe-${wipe.nextTheme}`}
          style={{ "--wipe-x": wipe.x, "--wipe-y": wipe.y }}
          aria-hidden="true"
          onAnimationEnd={advanceWipe}
        />
      )}
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        themeSwitching={Boolean(wipe)}
      />
      {children}
    </div>
  );
}
