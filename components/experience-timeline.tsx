"use client";

import { useEffect, useRef, useState } from "react";

interface TimelineEntry {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  description: string;
  highlights: string[];
  tags: string[];
}

const timelineEntries: TimelineEntry[] = [
  {
    id: "graduate-researcher",
    title: "Graduate Researcher",
    subtitle: "University of Minnesota",
    period: "Apr 2026 — Present",
    description:
      "Developing human-in-the-loop robot manipulation systems that connect Meta Quest 3 teleoperation with CAD and RGB-D tracking for a Trossen WidowX AI manipulator.",
    highlights: [
      "Implemented task-frame calibration, articulated-joint tracking, inverse kinematics, and safety-gated MuJoCo validation.",
      "Validated Quest-based hardware control at 90 Hz with zero IK failures during a 51-second run.",
    ],
    tags: ["Teleoperation", "Meta Quest 3", "MuJoCo", "Inverse Kinematics"],
  },
  {
    id: "umn-robotics",
    title: "University of Minnesota Twin Cities",
    subtitle: "M.S. Robotics",
    period: "Aug 2025 — May 2027",
    description:
      "Graduate study focused on perception, simulation, autonomous systems, and the practical integration of intelligent software with physical machines.",
    highlights: [
      "Building across robotics, computer vision, XR, embedded systems, and simulation-to-real deployment.",
      "Applying research concepts through reproducible systems, hardware validation, and measured experiments.",
    ],
    tags: ["Robotics", "Perception", "Simulation", "Physical AI"],
  },
  {
    id: "samaritan-ai",
    title: "SamaritanBio",
    subtitle: "Lead Technical Engineer · MedTech Startup",
    period: "Nov 2024 — Jun 2025",
    description:
      "Led end-to-end development of a smart medical device spanning mechanical design, electronics integration, embedded firmware, and prototype validation.",
    highlights: [
      "Built and integrated CAD, 3D-printed parts, sensors, electronics, and ESP32 firmware into a working prototype presented to investors and hospitals.",
      "Designed 24-hour reliability tests that improved signal stability and reduced measurement inconsistency by 87%.",
    ],
    tags: ["ESP32", "Medical Devices", "CAD", "Prototype Validation"],
  },
  {
    id: "swachh-io",
    title: "Swachh.io",
    subtitle: "R&D Engineer · Environmental Solutions Startup",
    period: "May 2024 — Nov 2024",
    description:
      "Supported end-to-end development of environmental monitoring and pollution-control prototypes intended for real-world deployment.",
    highlights: [
      "Coordinated more than four interns across mechanical, electronics, and software workstreams.",
      "Contributed simulation and validation work used in reports that helped secure a $50K+ grant.",
    ],
    tags: ["Environmental Systems", "R&D", "Simulation", "Technical Leadership"],
  },
  {
    id: "iit-guwahati",
    title: "Indian Institute of Technology · Guwahati",
    subtitle: "Bachelor of Technology · Engineering Physics",
    period: "Jul 2020 — May 2024",
    description:
      "Built an interdisciplinary engineering foundation that now informs work across robotics, sensing, embedded systems, and quantitative experimentation.",
    highlights: [
      "Developed the analytical and hands-on engineering foundation for later work in mechatronics and intelligent physical systems.",
      "Graduated before moving into startup engineering roles and advanced robotics study.",
    ],
    tags: ["Engineering Physics", "B.Tech.", "IIT Guwahati"],
  },
];

export function ExperienceTimeline() {
  const [openId, setOpenId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    const items = Array.from(
      section.querySelectorAll<HTMLElement>(".experience-item"),
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let animationFrame: number | null = null;

    const clamp = (value: number) => Math.min(Math.max(value, 0), 1);

    const updateMotion = () => {
      animationFrame = null;

      if (reducedMotion.matches) {
        items.forEach((item) => {
          item.style.setProperty("--experience-x", "0vw");
          item.style.setProperty("--experience-opacity", "1");
        });
        return;
      }

      const viewportHeight = window.innerHeight;
      const entryDistance = Math.max(viewportHeight * 0.28, 220);
      const exitStart = Math.min(viewportHeight * 0.16, 140);
      const exitDistance = Math.max(viewportHeight * 0.24, 190);

      items.forEach((item) => {
        const bounds = item.getBoundingClientRect();
        const entryProgress = clamp(
          (viewportHeight - bounds.top) / entryDistance,
        );
        const exitProgress = clamp(
          (exitStart - bounds.bottom) / exitDistance,
        );
        const easedEntry = 1 - Math.pow(1 - entryProgress, 3);
        const easedExit = exitProgress * exitProgress * (3 - 2 * exitProgress);
        const horizontalPosition =
          exitProgress > 0
            ? 110 * easedExit
            : -110 * (1 - easedEntry);
        const opacity = clamp(
          Math.min(entryProgress * 1.4, 1 - exitProgress),
        );

        item.style.setProperty(
          "--experience-x",
          `${horizontalPosition.toFixed(2)}vw`,
        );
        item.style.setProperty(
          "--experience-opacity",
          opacity.toFixed(3),
        );
      });
    };

    const requestMotionUpdate = () => {
      if (animationFrame === null) {
        animationFrame = window.requestAnimationFrame(updateMotion);
      }
    };

    section.dataset.motionReady = "true";
    updateMotion();
    window.addEventListener("scroll", requestMotionUpdate, { passive: true });
    window.addEventListener("resize", requestMotionUpdate);
    reducedMotion.addEventListener("change", requestMotionUpdate);
    const resizeObserver = new ResizeObserver(requestMotionUpdate);
    items.forEach((item) => resizeObserver.observe(item));

    return () => {
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }

      window.removeEventListener("scroll", requestMotionUpdate);
      window.removeEventListener("resize", requestMotionUpdate);
      reducedMotion.removeEventListener("change", requestMotionUpdate);
      resizeObserver.disconnect();
      items.forEach((item) => {
        item.style.removeProperty("--experience-x");
        item.style.removeProperty("--experience-opacity");
      });
      delete section.dataset.motionReady;
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="experience-section"
      aria-label="Experience and education"
    >
      <div className="experience-shell">
        <header className="journey-heading">
          <h2>How I got here.</h2>
        </header>

        <div className="experience-list">
          {timelineEntries.map((entry) => {
            const isOpen = openId === entry.id;
            const panelId = `${entry.id}-details`;

            return (
              <article
                className="experience-item"
                data-open={isOpen}
                key={entry.id}
              >
                <button
                  className="experience-trigger"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : entry.id)}
                >
                  <span className="experience-toggle" aria-hidden="true">
                    <span />
                    <span />
                  </span>
                  <span className="experience-summary">
                    <span className="experience-title">{entry.title}</span>
                    <span className="experience-subtitle">{entry.subtitle}</span>
                  </span>
                  <span className="experience-period">{entry.period}</span>
                </button>

                <div
                  className="experience-details"
                  id={panelId}
                  role="region"
                  aria-label={`${entry.title} details`}
                >
                  <div className="experience-details-inner">
                    <p className="experience-description">{entry.description}</p>
                    <ul>
                      {entry.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                    <div className="experience-tags" aria-label="Focus areas">
                      {entry.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
