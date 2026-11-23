"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/lib/products";

interface ProductGalleryProps {
  product: Product;
  placement?: "detail";
  className?: string;
}

export default function ProductGallery({
  product,
  placement = "detail",
  className = "",
}: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Utiliser les images de la galerie ou fallback sur mockupImage
  const images = product.images && product.images.length > 0
    ? product.images
    : [product.mockupImage];

  const currentImage = images[selectedIndex];

  const handleThumbnailClick = (index: number) => {
    setSelectedIndex(index);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    } else if (e.key === "ArrowRight") {
      setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    } else if (e.key === "Escape") {
      setIsFullscreen(false);
    }
  };

  const openFullscreen = () => {
    if (images.length > 1) {
      setIsFullscreen(true);
    }
  };

  return (
    <div
      className={`product-gallery product-gallery-${placement} ${className}`}
      onKeyDown={handleKeyDown}
      role="region"
      aria-label="Galerie d'images du produit"
    >
      {/* Image principale */}
      <div className="product-gallery-main" onClick={openFullscreen}>
        <Image
          src={currentImage}
          alt={`${product.name} - Vue ${selectedIndex + 1}/${images.length}`}
          fill
          sizes={placement === "detail" ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 640px) 90vw, 320px"}
          className="product-gallery-image"
          priority={placement === "detail"}
          placeholder="blur"
          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
        />
        {images.length > 1 && (
          <div className="product-gallery-fullscreen-hint" aria-hidden="true">
            <i className="fa-solid fa-expand"></i>
            <span>Cliquer pour agrandir</span>
          </div>
        )}
        {!currentImage && (
          <div className="product-gallery-placeholder" aria-hidden="true">
            <i className="fa-solid fa-image"></i>
            <span>Image non disponible</span>
          </div>
        )}
      </div>

      {/* Thumbnails / Galerie si plusieurs images */}
      {images.length > 1 && (
        <div
          className="product-gallery-thumbnails"
          role="tablist"
          aria-label="Vignettes de la galerie"
        >
          {images.map((img, index) => (
            <button
              key={img}
              type="button"
              role="tab"
              aria-selected={index === selectedIndex}
              aria-label={`Voir l'image ${index + 1} sur ${images.length}`}
              className={`product-gallery-thumb ${index === selectedIndex ? "active" : ""}`}
              onClick={() => handleThumbnailClick(index)}
            >
              <Image
                src={img}
                alt=""
                width={80}
                height={80}
                className="product-gallery-thumb-image"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}

      {/* Compteur d'images */}
      {images.length > 1 && (
        <div className="product-gallery-counter" aria-live="polite">
          {selectedIndex + 1} / {images.length}
        </div>
      )}

      {/* Modal plein écran */}
      {isFullscreen && (
        <div
          className="product-gallery-fullscreen"
          role="dialog"
          aria-modal="true"
          aria-label="Image en plein écran"
          onClick={() => setIsFullscreen(false)}
          onKeyDown={handleKeyDown}
        >
          <button
            type="button"
            className="product-gallery-fs-close"
            onClick={(e) => { e.stopPropagation(); setIsFullscreen(false); }}
            aria-label="Fermer le plein écran"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
          <button
            type="button"
            className="product-gallery-fs-nav prev"
            onClick={(e) => { e.stopPropagation(); setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1)); }}
            aria-label="Image précédente"
          >
            <i className="fa-solid fa-chevron-left"></i>
          </button>
          <button
            type="button"
            className="product-gallery-fs-nav next"
            onClick={(e) => { e.stopPropagation(); setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1)); }}
            aria-label="Image suivante"
          >
            <i className="fa-solid fa-chevron-right"></i>
          </button>
          <div className="product-gallery-fs-image-wrapper">
            <Image
              src={currentImage}
              alt={`${product.name} - Vue ${selectedIndex + 1}/${images.length}`}
              fill
              className="product-gallery-fs-image"
              priority
            />
          </div>
          <div className="product-gallery-fs-counter">
            {selectedIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </div>
  );
}