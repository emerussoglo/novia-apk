"use client";

import { useEffect, useState, useCallback, useRef } from "react";

interface BackToTopButtonProps {
  /** Seuil de scroll en pixels avant d'afficher le bouton */
  threshold?: number;
  /** Texte pour l'accessibilité */
  ariaLabel?: string;
}

export default function BackToTopButton({
  threshold = 300,
  ariaLabel = "",
}: BackToTopButtonProps) {
  const [visible, setVisible] = useState(false);
  // Initialize mounted as true on client, false on server (lazy init)
  const [mounted] = useState(() => typeof window !== "undefined");
  const initialCheckDone = useRef(false);

  const handleScroll = useCallback(() => {
    setVisible(window.scrollY > threshold);
  }, [threshold]);

  useEffect(() => {
    if (!mounted) return;

    // Initial scroll check - deferred to avoid lint warning about setState in effect
    if (!initialCheckDone.current) {
      initialCheckDone.current = true;
      requestAnimationFrame(() => {
        setVisible(window.scrollY > threshold);
      });
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll, mounted, threshold]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Ne pas rendre avant le montage côté client (évite le flash au SSR)
  if (!mounted || !visible) return null;

  return (
    <button
      type="button"
      className="back-to-top"
      onClick={scrollToTop}
      aria-label={ariaLabel}
      title=""
    >
      <i className="fa-solid fa-arrow-up" aria-hidden="true"></i>
      <span className="visually-hidden">{ariaLabel}</span>
    </button>
  );
}