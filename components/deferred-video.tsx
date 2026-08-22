"use client";

import { useEffect, useRef, useState } from "react";

type DeferredVideoProps = {
  ariaLabel: string;
  className?: string;
  poster?: string;
  src: string;
};

export function DeferredVideo({
  ariaLabel,
  className,
  poster,
  src,
}: DeferredVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);

    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const video = videoRef.current;

    if (!video || !("IntersectionObserver" in window)) {
      setIsNearViewport(true);
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
        }

        setIsVisible(entry.isIntersecting);
      },
      {
        rootMargin: "400px 0px",
        threshold: 0.01,
      },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;

    if (!video || !isNearViewport) {
      return;
    }

    if (isVisible && !prefersReducedMotion) {
      void video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  }, [isNearViewport, isVisible, prefersReducedMotion]);

  return (
    <video
      ref={videoRef}
      className={className}
      src={isNearViewport ? src : undefined}
      poster={poster}
      muted
      loop
      playsInline
      preload={isNearViewport ? "metadata" : "none"}
      aria-label={ariaLabel}
      disablePictureInPicture
    />
  );
}
