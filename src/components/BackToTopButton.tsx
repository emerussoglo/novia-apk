"use client";

import { useEffect, useState, useCallback } from "react";

interface BackToTopButtonProps {
  /** Seuil de scroll en pixels avant d'afficher le bouton */
  threshold?: number;
  /** Texte pour l'accessibilité */
  ariaLabel?: string;
}

export default function BackToTopButton({
  threshold = 300,
  ariaLabel = "Retour en haut de la page",
}: BackToTopButtonProps) {
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  const handleScroll = useCallback(() => {
    setVisible(window.scrollY > threshold);
  }, [threshold]);

  useEffect(() => {
    setMounted(true);
    // Vérification initiale après montage
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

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
      title="Retour en haut"
    >
      <i className="fa-solid fa-arrow-up" aria-hidden="true"></i>
      <span className="visually-hidden">{ariaLabel}</span>
    </button>
  );
}