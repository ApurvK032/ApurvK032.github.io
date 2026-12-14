"use client";

import { useEffect, useRef, useState } from "react";

interface TimelineEntry {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  location?: string;
  description: string;
  highlights: string[];
  tags: string[];
}

const timelineEntries: TimelineEntry[] = [
  {
    id: "graduate-researcher",
    title: "Graduate Research Assistant",
    subtitle: "Prof. Zhu-Tian Chen’s Lab · University of Minnesota",
    period: "Apr 2026 — Present",
    description:
      "Working in Prof. Zhu-Tian Chen’s lab at the Minnesota Robotics Institute, developing human-in-the-loop systems for scalable robot demonstration collection and learning-based manipulation.",
    highlights: [
      "Built a bimanual teleoperation and data-collection platform for two Trossen WidowX AI arms: Meta Quest 3 control at 90 Hz with zero IK failures, MuJoCo collision checks on every tick, and safety stops.",
      "Built its data pipeline: lossless stereo recording aligned to arm telemetry (−2.5 ms offset over a 105 s two-arm episode), quality checks on every episode, and LeRobot v3.0 dataset export.",
      "Co-authored “Probabilistic Physics Digital Twin for Human-Robot Interaction”, under review at IEEE ICRA 2027.",
    ],
    tags: [
      "Robot Learning",
      "Data Collection",
      "Model Training",
      "Human-in-the-Loop",
      "Sim-to-Real",
    ],
  },
  {
    id: "umn-robotics",
    title: "University of Minnesota Twin Cities",
    subtitle: "M.S. Robotics · GPA 3.83/4.00",
    period: "Aug 2025 — May 2027",
    description:
      "Graduate training at the intersection of perception, autonomy, and intelligent physical systems, with an emphasis on translating algorithms into reliable behavior in simulation and on real robots.",
    highlights: [
      "Relevant coursework: Computer Vision, Intelligent Robotic Systems, Artificial Intelligence I & II, Machine Learning, and Mixed Reality Systems.",
      "Building a systems-level foundation in sensing, learning, planning, and control for reliable deployment on physical robotic platforms.",
    ],
    tags: [
      "Computer Vision",
      "Robot Learning",
      "Planning & Control",
      "Simulation-to-Real",
    ],
  },
  {
    id: "samaritan-ai",
    title: "SamaritanBio",
    subtitle: "Engineering Technical Lead · MedTech Startup",
    period: "Nov 2024 — Jun 2025",
    location: "New Delhi",
    description:
      "Led end-to-end product development of a smart medical device, translating user and stakeholder needs into product requirements across mechanical design, electronics, embedded firmware, and prototype validation.",
    highlights: [
      "Managed the product-development lifecycle across requirements definition, concept iteration, rapid prototyping, subsystem integration, and stakeholder demonstrations.",
      "Built and integrated CAD, 3D-printed parts, sensors, electronics, and ESP32 firmware into a working prototype presented to investors and hospitals.",
      "Designed 24-hour reliability tests that improved signal stability and reduced measurement inconsistency by 87%.",
    ],
    tags: [
      "Product Development",
      "Product Management",
      "MedTech",
      "Embedded Systems",
      "Prototype Validation",
    ],
  },
  {
    id: "swachh-io",
    title: "Swachh.io",
    subtitle: "R&D Engineer · Environmental Solutions Startup",
    period: "May 2024 — Nov 2024",
    location: "New Delhi",
    description:
      "Developed on-vehicle air-pollution mitigation technologies for new vehicles and retrofit applications in collaboration with IIT Delhi, contributing from system design through prototype validation.",
    highlights: [
      "Led six interns working across mechanical, electronics, sensing, and software subsystems.",
      "Contributed to product management and design for manufacturing (DFM), including subsystem integration, testing, and technical documentation for real-world vehicle deployment.",
      "Earlier, as a Design and Simulations Intern in 2022, contributed simulation and validation work used in reports that helped secure a $50K+ grant.",
    ],
    tags: [
      "Vehicle Emissions",
      "Product Management",
      "DFM",
      "System Integration",
      "Technical Leadership",
    ],
  },
  {
    id: "iit-guwahati",
    title: "Indian Institute of Technology · Guwahati",
    subtitle: "Bachelor of Technology · Engineering Physics",
    period: "Jul 2020 — May 2024",
    location: "Guwahati, India",
    description:
      "Built an interdisciplinary foundation across physics, computation, electronics, modeling, and optimization that now informs my work in robotics and intelligent physical systems.",
    highlights: [
      "Relevant coursework: Deep Learning; Big Data Analytics: Tools & Techniques; Simulation Techniques in Physical Systems; Optimization Methods in Engineering; Signals and Systems; Digital Electronics and Microprocessors; and Measurement Techniques.",
      "Served as a Core Team Member of the Robotics Club at IIT Guwahati, contributing to hands-on robotics projects, peer learning, and technical activities.",
      "Combined analytical coursework with laboratory and project experience spanning electronics, sensing, simulation, and computational methods.",
    ],
    tags: [
      "Engineering Physics",
      "Deep Learning",
      "Simulation",
      "Embedded Systems",
      "Robotics Club",
    ],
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
                    {entry.location ? (
                      <p className="experience-location">{entry.location}</p>
                    ) : null}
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
