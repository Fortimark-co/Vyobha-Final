"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MenuOverlay } from "./MenuOverlay";

const EASE = [0.22, 1, 0.36, 1] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoHover, setLogoHover] = useState(false);
  const lastY = useRef(0);
  const accumDown = useRef(0);
  const accumUp = useRef(0);

  useEffect(() => {
    const HIDE_AFTER = 240;
    const SHOW_AFTER = 12;
    const MIN_Y_TO_HIDE = 120;

    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastY.current;
      lastY.current = y;

      setScrolled(y > 24);

      if (dy > 0) {
        accumUp.current = 0;
        accumDown.current += dy;
        if (y > MIN_Y_TO_HIDE && accumDown.current > HIDE_AFTER) {
          setHidden(true);
        }
      } else if (dy < 0) {
        accumDown.current = 0;
        accumUp.current += -dy;
        if (accumUp.current > SHOW_AFTER) {
          setHidden(false);
        }
      }

      if (y < MIN_Y_TO_HIDE) setHidden(false);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const textColor = open ? "var(--color-cream)" : "var(--color-ink)";

  return (
    <>
      <motion.header
        initial={false}
        animate={{
          y: hidden && !open ? "-110%" : "0%",
          opacity: hidden && !open ? 0 : 1,
        }}
        transition={{
          duration: hidden ? 0.45 : 0.7,
          ease: EASE,
        }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        <div
          className="transition-all duration-500"
          style={{
            backdropFilter:
              scrolled && !open ? "blur(14px) saturate(1.05)" : "none",
            WebkitBackdropFilter:
              scrolled && !open ? "blur(14px) saturate(1.05)" : "none",
            background: open
              ? "transparent"
              : scrolled
              ? "rgba(255, 255, 255, 0.78)"
              : "linear-gradient(to bottom, rgba(255,255,255,0.65), rgba(255,255,255,0))",
            borderBottom:
              scrolled && !open
                ? "1px solid rgba(43, 27, 23, 0.08)"
                : "1px solid transparent",
          }}
        >
          <div
            className="grid items-center"
            style={{
              padding: "14px var(--viewport-gutter)",
              maxWidth: 1600,
              margin: "0 auto",
              minHeight: 68,
              color: textColor,
              gridTemplateColumns: "1fr auto 1fr",
              gap: 16,
              transition: "color 420ms var(--ease-authority)",
            }}
          >
            <div className="flex items-center justify-self-start">
              <button
                onClick={() => setOpen((v) => !v)}
                className="flex items-center gap-3"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                style={{ padding: "6px 0" }}
                type="button"
              >
                <span
                  className="relative block"
                  style={{ width: 26, height: 14 }}
                  aria-hidden
                >
                  <span
                    className="absolute left-0 block"
                    style={{
                      top: open ? 7 : 4,
                      width: 26,
                      height: 1,
                      background: "currentColor",
                      transform: open ? "rotate(45deg)" : "none",
                      transition: "all 480ms var(--ease-authority)",
                    }}
                  />
                  <span
                    className="absolute left-0 block"
                    style={{
                      top: open ? 7 : 10,
                      width: 26,
                      height: 1,
                      background: "currentColor",
                      transform: open ? "rotate(-45deg)" : "none",
                      transition: "all 480ms var(--ease-authority)",
                    }}
                  />
                </span>
                <motion.span
                  className="font-mono"
                  animate={{ opacity: open ? 0 : 1 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  style={{
                    fontSize: 11,
                    letterSpacing: "0.3em",
                    color: textColor,
                    pointerEvents: open ? "none" : undefined,
                  }}
                >
                  {open ? "CLOSE" : "MENU"}
                </motion.span>
              </button>
            </div>

            <a
              href="/"
              className="flex items-center gap-3 justify-self-center"
              aria-label="Vyobha home"
              onMouseEnter={() => setLogoHover(true)}
              onMouseLeave={() => setLogoHover(false)}
              onFocus={() => setLogoHover(true)}
              onBlur={() => setLogoHover(false)}
            >
              <motion.span
                className="block"
                animate={{ scale: open ? 1.45 : 1 }}
                transition={{ duration: 0.55, ease: EASE }}
                style={{ display: "inline-flex", transformOrigin: "center" }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                  className="transition-transform duration-700 hover:rotate-180"
                  style={{ color: textColor, display: "block" }}
                >
                  <path
                    d="M2 6 L11 20 L20 6 M6 3 L11 10 L16 3"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                  />
                </svg>
              </motion.span>
              <motion.span
                className="font-mono overflow-hidden whitespace-nowrap"
                animate={{
                  opacity: logoHover ? 1 : 0,
                  width: logoHover ? "auto" : 0,
                  marginLeft: logoHover ? 0 : -12,
                }}
                transition={{ duration: 0.45, ease: EASE }}
                style={{
                  fontSize: 12,
                  letterSpacing: "0.32em",
                  color: textColor,
                  display: "inline-block",
                }}
              >
                VYOBHA
              </motion.span>
            </a>

            <div className="flex items-center justify-self-end">
              <motion.a
                href="/contact"
                animate={{
                  opacity: open ? 0 : 1,
                  pointerEvents: open ? "none" : "auto",
                }}
                transition={{ duration: 0.4, ease: EASE }}
                className="flex items-center gap-1.5 group"
                style={{ padding: "6px 0" }}
              >
                <span
                  className="font-mono"
                  style={{
                    fontSize: 11,
                    letterSpacing: "0.3em",
                    color: textColor,
                    transition: "color 280ms var(--ease-authority)",
                  }}
                  onMouseEnter={(e) => {
                    if (!open)
                      e.currentTarget.style.color = "var(--color-saddle)";
                  }}
                  onMouseLeave={(e) => {
                    if (!open) e.currentTarget.style.color = textColor;
                  }}
                >
                  CONTACT
                </span>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
                  <path
                    d="M2 8 L8 2 M3.5 2 H8 V6.5"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="square"
                  />
                </svg>
              </motion.a>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && <MenuOverlay onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
