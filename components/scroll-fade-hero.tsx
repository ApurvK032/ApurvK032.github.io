"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

type ScrollFadeHeroProps = {
  email: string;
  phone: string;
};

export function ScrollFadeHero({ email, phone }: ScrollFadeHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const dockRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const dock = dockRef.current;

    if (!section || !dock) {
      return;
    }

    let animationFrame = 0;
    let previousConvergenceProgress = 0;
    const sourceOrigins = new Map<string, { x: number; y: number }>();

    const updateFade = () => {
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const fadeDistance = 420;
      const progress = Math.min(
        Math.max((window.scrollY - sectionTop) / fadeDistance, 0),
        1,
      );
      const textProgress = Math.min(progress * 1.15, 1);

      section.style.setProperty("--image-opacity", (1 - progress).toString());
      section.style.setProperty(
        "--text-opacity",
        (1 - textProgress).toString(),
      );
      section.style.setProperty("--text-offset", `${progress * 140}px`);

      const dockMarginTop = Number.parseFloat(
        window.getComputedStyle(dock).marginTop,
      );
      const dockThreshold = sectionTop + section.clientHeight + dockMarginTop;
      dock.dataset.stuck = window.scrollY >= dockThreshold ? "true" : "false";

      const experience = document.querySelector<HTMLElement>(
        ".experience-section",
      );
      const contactThreshold = experience
        ? experience.getBoundingClientRect().top +
          window.scrollY -
          dock.clientHeight
        : sectionTop + section.clientHeight;

      dock.dataset.contactVisible =
        window.scrollY >= contactThreshold ? "true" : "false";

      const targetStrip = document.querySelector<HTMLElement>(
        ".contact-convergence-targets",
      );
      const sourceLinks = Array.from(
        dock.querySelectorAll<HTMLElement>("[data-contact-source]"),
      );
      let convergenceProgress = 0;

      if (targetStrip) {
        const targetStripTop = targetStrip.getBoundingClientRect().top;
        const convergenceStart = window.innerHeight * 0.9;
        const convergenceEnd = window.innerHeight * 0.47;
        convergenceProgress = Math.min(
          Math.max(
            (convergenceStart - targetStripTop) /
              (convergenceStart - convergenceEnd),
            0,
          ),
          1,
        );
      }

      dock.dataset.converging =
        convergenceProgress > 0.002 ? "true" : "false";
      dock.style.setProperty(
        "--dock-convergence",
        convergenceProgress.toString(),
      );
      const detailFactor = Math.pow(1 - convergenceProgress, 3);
      dock.style.setProperty(
        "--dock-detail-width",
        `${detailFactor * 12}rem`,
      );
      dock.style.setProperty(
        "--dock-detail-opacity",
        detailFactor.toString(),
      );
      dock.style.setProperty(
        "--dock-detail-gap",
        `${detailFactor * 0.55}rem`,
      );

      const convergenceStarting =
        convergenceProgress > 0.002 && previousConvergenceProgress <= 0.002;

      if (convergenceStarting) {
        sourceLinks.forEach((source) => {
          const id = source.dataset.contactSource;

          if (!id) {
            return;
          }

          source.style.removeProperty("transform");
          source.style.removeProperty("z-index");
          const sourceRect = source.getBoundingClientRect();
          sourceOrigins.set(id, {
            x: sourceRect.left + sourceRect.width / 2,
            y: sourceRect.top + sourceRect.height / 2,
          });
        });
      }

      sourceLinks.forEach((source) => {
        const id = source.dataset.contactSource;

        if (!id) {
          return;
        }

        if (convergenceProgress <= 0.002) {
          source.style.removeProperty("transform");
          source.style.removeProperty("z-index");
          const sourceRect = source.getBoundingClientRect();
          sourceOrigins.set(id, {
            x: sourceRect.left + sourceRect.width / 2,
            y: sourceRect.top + sourceRect.height / 2,
          });
          return;
        }

        const target = document.querySelector<HTMLElement>(
          `[data-contact-target="${id}"]`,
        );
        const origin = sourceOrigins.get(id);

        if (!target || !origin) {
          return;
        }

        const targetRect = target.getBoundingClientRect();
        const targetX = targetRect.left + targetRect.width / 2;
        const targetY = targetRect.top + targetRect.height / 2;
        source.style.removeProperty("transform");
        const sourceRect = source.getBoundingClientRect();
        const sourceX = sourceRect.left + sourceRect.width / 2;
        const sourceY = sourceRect.top + sourceRect.height / 2;
        const desiredX =
          origin.x + (targetX - origin.x) * convergenceProgress;
        const desiredY =
          origin.y + (targetY - origin.y) * convergenceProgress;
        const translateX = desiredX - sourceX;
        const translateY = desiredY - sourceY;
        const scale =
          window.innerWidth <= 560
            ? 1 + convergenceProgress * 0.35
            : 1 + convergenceProgress;

        source.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale})`;
        source.style.zIndex = "2";
      });

      previousConvergenceProgress = convergenceProgress;
    };

    const handleScroll = () => {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = window.requestAnimationFrame(updateFade);
    };

    updateFade();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <>
      <section ref={sectionRef} className="heading-hero">
        <div className="heading-image-frame">
          <div className="heading-image-canvas">
            <Image
              className="heading-image"
              src="/images/robotics-hero-right-4k.webp"
              alt="Apurv wearing a Meta Quest headset while operating a robotic arm in the lab"
              fill
              priority
              unoptimized
              sizes="100vw"
            />
          </div>
          <div className="heading-copy">
            <h1 className="hero-intro">
              Hi! I’m <span className="hero-intro-accent">Apurv</span>.
            </h1>
            <p className="hero-role">I work on robot learning and manipulation.</p>
            <p className="hero-description">
              <span>
                M.S. Robotics at the University of Minnesota, in{" "}
                <strong>Prof. Zhu-Tian Chen’s lab</strong>.{" "}
              </span>
              <span>
                From <strong>teleoperation and data collection</strong> to{" "}
                <strong>learned policies on real hardware</strong>.
              </span>
            </p>
          </div>
        </div>
      </section>
      <nav
        ref={dockRef}
        className="hero-dock"
        aria-label="Profile links"
        data-stuck="false"
        data-contact-visible="false"
      >
        <div className="hero-dock-inner">
          <a
            className="hero-dock-resume"
            data-contact-source="resume"
            href="/resume/Apurv_Kushwaha_Resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Resume
          </a>
          <a
            className="hero-dock-icon"
            data-contact-source="linkedin"
            href="https://www.linkedin.com/in/kushwahaapurv/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5.3 7.3H1.4V22h3.9V7.3ZM3.4 1A2.3 2.3 0 1 0 3.4 5.6 2.3 2.3 0 0 0 3.4 1ZM13 7.3H9.2V22H13v-7.3c0-1.9.4-3.8 2.8-3.8 2.4 0 2.4 2.2 2.4 3.9V22H22v-8.1c0-4-0.9-7-5.5-7-2.2 0-3.7 1.2-4.3 2.3H12V7.3h1Z" />
            </svg>
          </a>
          <a
            className="hero-dock-icon"
            data-contact-source="github"
            href="https://github.com/ApurvK032"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 .7a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.3c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .7Z" />
            </svg>
          </a>
          <div className="hero-dock-contact">
            <a
              className="hero-dock-contact-link"
              data-contact-source="email"
              href={`mailto:${email}`}
              aria-label={`Email ${email}`}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm9 7.1L20.2 7H3.8L12 12.1Zm0 2.3L3 8.8V17h18V8.8l-9 5.6Z" />
              </svg>
              <span className="hero-dock-contact-full">{email}</span>
              <span className="hero-dock-contact-short">Email</span>
            </a>
            <a
              className="hero-dock-contact-link"
              data-contact-source="phone"
              href={`tel:${phone.replace(/[^+\d]/g, "")}`}
              aria-label={`Call ${phone}`}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.6 2h3l1.5 5.2-2 1.7a15.5 15.5 0 0 0 6 6l1.7-2 5.2 1.5v3c0 2.5-2 4.6-4.6 4.6C8.9 22 2 15.1 2 6.6 2 4 4.1 2 6.6 2Z" />
              </svg>
              <span className="hero-dock-contact-full">{phone}</span>
              <span className="hero-dock-contact-short">Call</span>
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}
