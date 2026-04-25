"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";

const MAIN_LINKS = [
  { label: "About", href: "/about" },
  { label: "The Instrument", href: "/experience" },
  { label: "Safety", href: "/safety" },
  { label: "Contact", href: "/contact" },
];

const SECONDARY: { label: string; href: string; external?: boolean }[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Fortimark", href: "https://fortimark.co", external: true },
];

type SheetDef = { color: string; delay: number };

const SHEETS: SheetDef[] = [
  { color: "#876d5a", delay: 0.0 },
  { color: "#e8ddcf", delay: 0.08 },
  { color: "#2b1b17", delay: 0.16 },
  { color: "#5b4636", delay: 0.24 },
];

const EASE = [0.76, 0, 0.24, 1] as const;
const PANEL_HEIGHT = "min(720px, 78vh)";

export function MenuOverlay({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-x-0 top-0 z-40"
      style={{
        height: PANEL_HEIGHT,
        overflow: "hidden",
        color: "var(--color-cream)",
      }}
    >
      <div className="absolute inset-0">
        {SHEETS.map((s, i) => (
          <motion.div
            key={i}
            initial={{ y: "-100%" }}
            animate={{ y: "0%" }}
            exit={{
              y: "-100%",
              transition: {
                duration: 0.55,
                ease: EASE,
                delay: (SHEETS.length - 1 - i) * 0.05,
              },
            }}
            transition={{
              duration: 0.95,
              ease: EASE,
              delay: s.delay,
            }}
            style={{
              position: "absolute",
              inset: 0,
              background: s.color,
              zIndex: i + 1,
            }}
          />
        ))}
      </div>

      <motion.div
        className="absolute inset-x-0 bottom-0"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        exit={{ scaleX: 0 }}
        transition={{ delay: 0.5, duration: 0.6, ease: EASE }}
        style={{
          height: 1,
          background: "rgba(232, 221, 207, 0.22)",
          transformOrigin: "left",
          zIndex: 25,
        }}
      />

      <div
        className="absolute inset-0 z-20"
        style={{
          padding:
            "calc(68px + 32px) var(--viewport-gutter) clamp(28px, 4vh, 48px)",
          pointerEvents: "none",
        }}
      >
        <div
          className="w-full h-full grid"
          style={{
            maxWidth: 1600,
            margin: "0 auto",
            gridTemplateColumns: "minmax(180px, 0.7fr) minmax(0, 2fr)",
            gap: "clamp(2rem, 6vw, 6rem)",
            alignItems: "end",
            pointerEvents: "auto",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.85, duration: 0.5, ease: EASE }}
            className="flex flex-col"
            style={{ gap: "clamp(14px, 1.6vw, 22px)" }}
          >
            {SECONDARY.map((s) => (
              <a
                key={s.label}
                href={s.href}
                {...(s.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="font-mono inline-flex items-center gap-2 transition-colors"
                style={{
                  fontSize: 11,
                  letterSpacing: "0.24em",
                  color: "var(--color-cream)",
                  textTransform: "uppercase",
                  opacity: 0.85,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = "1";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = "0.85";
                }}
              >
                {s.label}
                {s.external && (
                  <svg
                    width="9"
                    height="9"
                    viewBox="0 0 10 10"
                    fill="none"
                    aria-hidden
                  >
                    <path
                      d="M2 8 L8 2 M3.5 2 H8 V6.5"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeLinecap="square"
                    />
                  </svg>
                )}
              </a>
            ))}
          </motion.div>

          <nav className="flex flex-col">
            {MAIN_LINKS.map((link, i) => (
              <div
                key={link.href}
                style={{
                  overflow: "hidden",
                  paddingBlock: "clamp(2px, 0.4vw, 6px)",
                }}
              >
                <motion.a
                  href={link.href}
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "110%" }}
                  transition={{
                    delay: 0.5 + i * 0.07,
                    duration: 0.85,
                    ease: EASE,
                  }}
                  className="font-display block group"
                  style={{
                    fontSize: "clamp(2.25rem, 7.5vw, 6.5rem)",
                    lineHeight: 1.0,
                    fontWeight: 500,
                    letterSpacing: "-0.025em",
                    color: "var(--color-cream)",
                    transition: "color 320ms var(--ease-authority)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--color-paper)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--color-cream)";
                  }}
                >
                  {link.label}
                </motion.a>
              </div>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
