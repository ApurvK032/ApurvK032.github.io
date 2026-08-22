"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type MinneapolisPhoto = {
  src: string;
  alt: string;
  contain?: boolean;
};

const minneapolisPhotos: MinneapolisPhoto[] = [
  {
    src: "/images/hobbies/minneapolis/skyline.webp",
    alt: "Minneapolis skyline illuminated at dusk",
  },
  {
    src: "/images/hobbies/minneapolis/park-drive.webp",
    alt: "A sunny drive through a Minneapolis park",
  },
  {
    src: "/images/hobbies/minneapolis/frozen-falls.webp",
    alt: "Frozen waterfall surrounded by snow in Minneapolis",
  },
  {
    src: "/images/hobbies/minneapolis/museum-figure.webp",
    alt: "Colorful figure installation inside a Twin Cities art museum",
  },
  {
    src: "/images/hobbies/minneapolis/stone-bridge.webp",
    alt: "Stone railway bridge along a Minneapolis trail",
  },
  {
    src: "/images/hobbies/minneapolis/hockey-championship.webp",
    alt: "Teams lined up on the ice at a hockey championship",
  },
  {
    src: "/images/hobbies/minneapolis/john-stevens-statue.webp",
    alt: "John H. Stevens statue in a snow-covered Minneapolis park",
    contain: true,
  },
  {
    src: "/images/hobbies/minneapolis/lakeside-boathouse.webp",
    alt: "A small boathouse framed by trees on a quiet Twin Cities lake",
  },
];

export function MinneapolisGallery() {
  const [activePhoto, setActivePhoto] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const interval = window.setInterval(() => {
      setActivePhoto((current) => (current + 1) % minneapolisPhotos.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div
      className="hobby-gallery hobby-gallery--slideshow"
      role="region"
      aria-label="Twin Cities photograph slideshow"
    >
      <div
        className="hobby-gallery-track"
        style={{ transform: `translateX(-${activePhoto * 100}%)` }}
      >
        {minneapolisPhotos.map((photo, index) => (
          <div
            className={`hobby-gallery-slide${photo.contain ? " hobby-gallery-slide--contain" : ""}`}
            aria-hidden={activePhoto !== index}
            key={photo.src}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              unoptimized
              loading={index === 0 ? "eager" : "lazy"}
              sizes="(max-width: 560px) 100vw, 50vw"
            />
          </div>
        ))}
      </div>

      <div className="hobby-gallery-indicators" aria-label="Choose a photograph">
        {minneapolisPhotos.map((photo, index) => (
          <button
            className={activePhoto === index ? "is-active" : undefined}
            type="button"
            onClick={() => setActivePhoto(index)}
            aria-label={`Show photograph ${index + 1}`}
            aria-pressed={activePhoto === index}
            key={photo.src}
          />
        ))}
      </div>
    </div>
  );
}
