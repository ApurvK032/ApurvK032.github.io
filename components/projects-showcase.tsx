"use client";

import Image from "next/image";
import { type ReactNode, useEffect, useState } from "react";

import { DeferredVideo } from "@/components/deferred-video";

type Project = {
  number: string;
  category: string;
  title: string;
  description: string;
  facts: Array<{ label: string; value: string }>;
  href?: string;
  links?: Array<{ label: string; href: string }>;
  primaryImage: string;
  primaryPoster?: string;
  primaryAlt: string;
  primaryLabel?: string;
  insetImage: string;
  insetAlt: string;
  insetLabel?: string;
  extraMedia?: Array<{ src: string; alt: string; label: string }>;
  caption: string;
  containPrimary?: boolean;
  darkPrimary?: boolean;
  containInset?: boolean;
  rotatePrimary?: boolean;
  rotateInset?: boolean;
};

type TeleopMode = {
  id: "quest" | "leader";
  title: string;
  shortTitle: string;
  description: ReactNode;
  image: string;
  poster: string;
  alt: string;
  label: string;
  demoHref: string;
  demoLabel: string;
};

const teleopModes: TeleopMode[] = [
  {
    id: "quest",
    title: "Bimanual VR Teleoperation",
    shortTitle: "Quest 3 · Bimanual control",
    description: (
      <>
        Built a Meta Quest 3 teleoperation platform for two WidowX AI arms with
        ~90 Hz control, <strong className="teleop-mode-emphasis">estimated sub-35 ms end-to-end latency</strong>, calibrated Parallel/Mirrored modes,
        collision safety, and selectable RGB-D views.
        <br />
        <br />
        Validated over 8,084 physical control cycles with zero IK or safety
        failures. Ready for demonstration collection and vision-based policy
        training.
      </>
    ),
    image: "/media/projects/previews/widowx-quest-28-40.mp4",
    poster: "/images/projects/posters/widowx-quest-28-40-poster.webp",
    alt: "Dual WidowX AI arms moving during the Meta Quest teleoperation run",
    label: "Teleoperation using Meta Quest 3 controllers",
    demoHref: "https://www.youtube.com/watch?v=5dVzGSaLcpU",
    demoLabel: "Watch demo",
  },
  {
    id: "leader",
    title: "Vision-Based Joint Mimicry",
    shortTitle: "RGB-D · Joint mimicry",
    description: (
      <>
        Built a vision-based joint-mimicry system that only requires a fully
        3D-printed leader arm (with zero electrical or metal parts) and a depth
        RGB-D camera. Articulated CAD-mesh tracking recovers the leader’s joint
        configuration directly from the camera feed and maps it to the WidowX
        AI follower.
        <br />
        <br />
        Validated the full perception-to-control loop in MuJoCo and on physical
        hardware, creating an encoder-free interface for demonstration
        collection and safer joint-level teaching.
      </>
    ),
    image: "/media/projects/previews/widowx-mujoco-overlay-04-16.mp4",
    poster:
      "/images/projects/posters/widowx-mujoco-overlay-04-16-poster.webp",
    alt: "MuJoCo simulation following a CAD-tracked physical leader arm",
    label: "RGB-D leader-arm joint mimicry",
    demoHref: "https://www.youtube.com/watch?v=pCG0TpFCu6Q",
    demoLabel: "Watch demo",
  },
];

const mimicrySlides = [
  {
    id: "mujoco",
    image: "/media/projects/previews/widowx-mujoco-overlay-04-16.mp4",
    poster:
      "/images/projects/posters/widowx-mujoco-overlay-04-16-poster.webp",
    alt: "MuJoCo follower matching the tracked leader-arm joint motion",
    label: "MuJoCo validation",
  },
  {
    id: "hardware",
    image: "/media/projects/previews/widowx-leader-follower-real-22-34.mp4",
    poster:
      "/images/projects/posters/widowx-leader-follower-real-22-34-poster.webp",
    alt: "Physical WidowX AI follower mirroring the visually tracked 3D-printed leader arm",
    label: "Real leader to physical follower",
  },
];

const projects: Project[] = [
  {
    number: "01",
    category: "Robotics research · Teleoperation",
    title: "Trossen WidowX AI Teleoperation Stack",
    description:
      "Two human-in-the-loop interfaces for the WidowX AI, exploring responsive Cartesian control through handheld controllers and vision-based joint mimicry through a physical leader arm.",
    facts: [],
    primaryImage: "/media/projects/previews/widowx-quest-28-40.mp4",
    primaryPoster:
      "/images/projects/posters/widowx-quest-28-40-poster.webp",
    primaryAlt:
      "Dual WidowX AI arms moving during the Meta Quest teleoperation run",
    primaryLabel: "Teleoperation using Meta Quest 3 controllers",
    insetImage: "/media/projects/previews/widowx-mujoco-overlay-04-16.mp4",
    insetAlt: "MuJoCo simulation following a CAD-tracked physical leader arm",
    insetLabel: "Teleoperation using visual CAD mesh tracking",
    caption: "",
  },
  {
    number: "02",
    category: "Mixed reality · Computer vision",
    title: "Meta Quest 3 Bowling Ball Tracker",
    description:
      "A mixed-reality bowling analysis pipeline that sends Quest camera frames to a nearby GPU, tracks the ball through the shot, reconstructs its motion in lane coordinates, and returns a compact result for in-headset replay.",
    facts: [
      { label: "Perception", value: "Classical seed detection + live SAM2 tracking" },
      { label: "System", value: "Quest capture → laptop analysis → headset replay" },
      { label: "Output", value: "Lane-space trajectory and shot statistics" },
    ],
    href: "https://github.com/ApurvK032/quest3-bowling-ball-tracking",
    links: [
      {
        label: "Narrated demo video",
        href: "/media/projects/meta-quest-bowling-narrated-demo.mp4",
      },
    ],
    primaryImage: "/media/projects/previews/quest-bowling-45-60.mp4",
    primaryPoster:
      "/images/projects/posters/quest-bowling-45-60-poster.webp",
    primaryAlt:
      "Bowling vision pipeline demonstrating YOLO seeding, SAM2 tracking, and lane replay",
    insetImage: "/images/projects/quest-bowling-figure-2-flowchart.png",
    insetAlt:
      "Figure 2 flowchart showing the end-to-end Quest and laptop interaction flow",
    caption: "",
    containPrimary: true,
    darkPrimary: true,
    containInset: true,
  },
  {
    number: "03",
    category: "Computer vision · Computational photography",
    title: "Semantic-Aware Image Retargeting",
    description:
      "A class-aware content-retargeting pipeline that adapts its energy function to image composition. DINOv3 predicts composition class, Depth Anything 3 and RGB-VST expose geometry and visual saliency, and a multi-operator stage combines cropping, scaling, and depth-aware seam carving to preserve important content.",
    facts: [
      { label: "Semantics", value: "DINOv3 composition classification" },
      { label: "Spatial cues", value: "Depth Anything 3 + RGB-VST saliency" },
      { label: "Retargeting", value: "Crop, scale, and depth-aware seam carving" },
    ],
    href: "https://github.com/ApurvK032/cv5561-f25-team-asa",
    links: [
      {
        label: "Project video",
        href: "/media/projects/semantic-aware-image-retargeting-final-video.mp4",
      },
      {
        label: "View poster",
        href: "/media/projects/semantic-aware-image-retargeting-poster.pdf",
      },
    ],
    primaryImage: "/images/projects/semantic-energy-breakdown.webp",
    primaryAlt:
      "Semantic energy maps showing depth, saliency, composition, and final retargeted outputs",
    primaryLabel: "Semantic signals and retargeted outputs",
    insetImage: "/images/projects/semantic-retargeting-pipeline.webp",
    insetAlt:
      "Pipeline from composition, depth, and saliency analysis through energy-map construction and retargeting",
    insetLabel: "Semantic-aware retargeting pipeline",
    caption: "",
    containPrimary: true,
    containInset: true,
    rotatePrimary: true,
    rotateInset: true,
  },
];

const researchPapers = [
  {
    title: "Probabilistic Physics Digital Twin for Human-Robot Interaction",
    authors: [
      "Y. Hu",
      "H. Chandirasekar",
      "A. Kushwaha",
      "J. King",
      "Z.-T. Chen",
    ],
    status: "Under review · IEEE ICRA 2027",
    href: "https://arxiv.org/abs/2610.19336",
  },
];

const googleScholarUrl =
  "https://scholar.google.com/citations?user=1XwQNOMAAAAJ";

const otherTechnicalWork = [
  {
    title: "Warehouse Pick-and-Drop Optimization",
    category: "Path planning · Search optimization",
    href: "https://github.com/ApurvK032/WarehouseBot-Pick-and-Drop-Optimization",
  },
  {
    title: "Bayesian Trader",
    category: "Probabilistic AI · Decision systems",
    href: "https://github.com/ApurvK032/5512-Final-Stock-Trader",
  },
  {
    title: "Kinova Trajectory Planning",
    category: "Manipulation · MoveIt",
    href: "https://github.com/ApurvK032/Kinova-Gen3-Trajectory-Planning",
  },
  {
    title: "Autonomous Parking Bot",
    category: "ROS · Gazebo",
    href: "https://github.com/ApurvK032/Autonomous-Car-Parking-Bot",
  },
  {
    title: "Meta Ray-Ban Extended App",
    category: "Wearable devices · Android",
    href: "https://github.com/ApurvK032/meta-ray-ban-extended-app",
  },
];

export function ProjectsShowcase() {
  const [activeMimicrySlide, setActiveMimicrySlide] = useState(0);
  const [isMimicryAutoPlaying, setIsMimicryAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isMimicryAutoPlaying) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveMimicrySlide(
        (current) => (current + 1) % mimicrySlides.length,
      );
    }, 4000);

    return () => window.clearInterval(interval);
  }, [isMimicryAutoPlaying]);

  return (
    <section className="projects-section" aria-labelledby="projects-title">
      <div className="projects-shell">
        <header className="projects-heading">
          <h2 id="projects-title">What I’ve been building lately.</h2>
        </header>

        <div className="projects-list">
          {projects.map((project, index) => {
            const isTeleopProject = index === 0;

            return (
              <article
                className={`project-story${index % 2 === 1 ? " project-story--reverse" : ""}${isTeleopProject ? " project-story--teleop" : ""}`}
                key={project.title}
              >
                {isTeleopProject ? (
                  <>
                    <figure className="project-media project-media--teleop">
                      <div className="teleop-video-carousel">
                        <div className="teleop-video-viewport">
                          <div className="teleop-video-track">
                            <div className="teleop-video-slide teleop-video-slide--contain">
                              <DeferredVideo
                                src={teleopModes[0].image}
                                poster={teleopModes[0].poster}
                                ariaLabel={teleopModes[0].alt}
                              />
                              <span className="teleop-video-label">
                                Part 01 · {teleopModes[0].title}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </figure>

                    <div className="project-copy">
                      <p className="project-eyebrow">
                        <span>{project.number}</span>
                        {project.category}
                      </p>
                      <h3>{project.title}</h3>
                      <p className="project-description">{project.description}</p>

                      <div className="teleop-modes teleop-modes--single">
                        <div className="teleop-mode-entry">
                          <div className="teleop-mode teleop-mode--active">
                            <span className="teleop-mode-number">01</span>
                            <span className="teleop-mode-content">
                              <strong className="teleop-mode-title">
                                {teleopModes[0].title}
                              </strong>
                              <span className="teleop-mode-description">
                                {teleopModes[0].description}
                              </span>
                            </span>
                          </div>
                          <a
                            className="teleop-mode-demo-link"
                            href={teleopModes[0].demoHref}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {teleopModes[0].demoLabel}{" "}
                            <span aria-hidden="true">↗</span>
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="teleop-part-two">
                      <div className="project-copy teleop-part-two-copy">
                        <div className="teleop-modes teleop-modes--single teleop-modes--part-two">
                          <div className="teleop-mode-entry">
                            <div className="teleop-mode teleop-mode--active">
                              <span className="teleop-mode-number">02</span>
                              <span className="teleop-mode-content">
                                <strong className="teleop-mode-title">
                                  {teleopModes[1].title}
                                </strong>
                                <span className="teleop-mode-description">
                                  {teleopModes[1].description}
                                </span>
                              </span>
                            </div>
                            <a
                              className="teleop-mode-demo-link"
                              href={teleopModes[1].demoHref}
                              target="_blank"
                              rel="noreferrer"
                            >
                              {teleopModes[1].demoLabel}{" "}
                              <span aria-hidden="true">↗</span>
                            </a>
                          </div>
                        </div>
                      </div>

                      <figure className="project-media project-media--teleop teleop-part-two-media">
                        <div className="teleop-video-carousel">
                          <div className="teleop-video-viewport">
                            <div
                              className="teleop-video-track"
                              style={{
                                transform: `translateX(-${activeMimicrySlide * 100}%)`,
                              }}
                            >
                              {mimicrySlides.map((slide, slideIndex) => (
                                <div
                                  className="teleop-video-slide"
                                  aria-hidden={activeMimicrySlide !== slideIndex}
                                  key={slide.id}
                                >
                                  <DeferredVideo
                                    src={slide.image}
                                    poster={slide.poster}
                                    ariaLabel={slide.alt}
                                  />
                                  <span className="teleop-video-label">{slide.label}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="teleop-video-controls">
                            <button
                              type="button"
                              onClick={() => {
                                setIsMimicryAutoPlaying(false);
                                setActiveMimicrySlide(
                                  (current) =>
                                    (current - 1 + mimicrySlides.length) %
                                    mimicrySlides.length,
                                );
                              }}
                              aria-label="Show previous joint-mimicry clip"
                            >
                              ←
                            </button>
                            <div
                              className="teleop-video-indicators"
                              aria-label="Choose joint-mimicry clip"
                            >
                              {mimicrySlides.map((slide, slideIndex) => (
                                <button
                                  className={
                                    activeMimicrySlide === slideIndex
                                      ? "is-active"
                                      : undefined
                                  }
                                  type="button"
                                  onClick={() => {
                                    setIsMimicryAutoPlaying(false);
                                    setActiveMimicrySlide(slideIndex);
                                  }}
                                  aria-label={`Show ${slide.label}`}
                                  aria-pressed={activeMimicrySlide === slideIndex}
                                  key={slide.id}
                                />
                              ))}
                            </div>
                            <span
                              className="teleop-video-count"
                              aria-live={isMimicryAutoPlaying ? "off" : "polite"}
                            >
                              0{activeMimicrySlide + 1} / 0{mimicrySlides.length}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setIsMimicryAutoPlaying(false);
                                setActiveMimicrySlide(
                                  (current) => (current + 1) % mimicrySlides.length,
                                );
                              }}
                              aria-label="Show next joint-mimicry clip"
                            >
                              →
                            </button>
                          </div>
                        </div>
                      </figure>
                    </div>
                  </>
                ) : (
                  <>
                    <figure
                      className={`project-media${project.extraMedia ? " project-media--gallery" : ""}`}
                    >
                      <div className="project-media-primary">
                        {project.primaryImage.endsWith(".mp4") ? (
                          <DeferredVideo
                            className={[
                              project.containPrimary
                                ? "project-image--contain"
                                : "",
                              project.darkPrimary ? "project-image--dark" : "",
                            ]
                              .filter(Boolean)
                              .join(" ") || undefined}
                            src={project.primaryImage}
                            poster={project.primaryPoster}
                            ariaLabel={project.primaryAlt}
                          />
                        ) : (
                          <Image
                            className={[
                              project.containPrimary
                                ? "project-image--contain"
                                : "",
                              project.darkPrimary ? "project-image--dark" : "",
                              project.rotatePrimary
                                ? "project-image--rotate-counterclockwise"
                                : "",
                            ]
                              .filter(Boolean)
                              .join(" ") || undefined}
                            src={project.primaryImage}
                            alt={project.primaryAlt}
                            fill
                            unoptimized
                            sizes="(max-width: 980px) 100vw, 56vw"
                          />
                        )}
                        {project.primaryLabel ? (
                          <span className="project-media-primary-label">
                            {project.primaryLabel}
                          </span>
                        ) : null}
                      </div>
                      {project.extraMedia ? (
                        <div className="project-media-row">
                          <div className="project-media-tile project-media-tile--lead">
                            <Image
                              src={project.insetImage}
                              alt={project.insetAlt}
                              fill
                              unoptimized
                              sizes="(max-width: 980px) 50vw, 20vw"
                            />
                            <span>{project.insetLabel}</span>
                          </div>
                          {project.extraMedia.map((media) => (
                            <div className="project-media-tile" key={media.src}>
                              <Image
                                src={media.src}
                                alt={media.alt}
                                fill
                                unoptimized
                                sizes="(max-width: 980px) 50vw, 16vw"
                              />
                              <span>{media.label}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="project-media-inset">
                          <Image
                            className={[
                              project.containInset ? "project-image--contain" : "",
                              project.rotateInset
                                ? "project-image--rotate-counterclockwise"
                                : "",
                            ]
                              .filter(Boolean)
                              .join(" ") || undefined}
                            src={project.insetImage}
                            alt={project.insetAlt}
                            fill
                            unoptimized
                            sizes="(max-width: 980px) 44vw, 22vw"
                          />
                          {project.insetLabel ? <span>{project.insetLabel}</span> : null}
                        </div>
                      )}
                      {project.caption ? <figcaption>{project.caption}</figcaption> : null}
                    </figure>

                    <div className="project-copy">
                      <p className="project-eyebrow">
                        <span>{project.number}</span>
                        {project.category}
                      </p>
                      <h3>{project.title}</h3>
                      <p className="project-description">{project.description}</p>

                      {project.facts.length ? (
                        <dl className="project-facts">
                          {project.facts.map((fact) => (
                            <div key={fact.label}>
                              <dt>{fact.label}</dt>
                              <dd>{fact.value}</dd>
                            </div>
                          ))}
                        </dl>
                      ) : null}

                      {project.href || project.links?.length ? (
                        <div className="project-links">
                          {project.href ? (
                            <a
                              className="project-link"
                              href={project.href}
                              target="_blank"
                              rel="noreferrer"
                            >
                              Explore the project{" "}
                              <span aria-hidden="true">↗</span>
                            </a>
                          ) : null}
                          {project.links?.map((link) => (
                            <a
                              className="project-link"
                              href={link.href}
                              target="_blank"
                              rel="noreferrer"
                              key={link.href}
                            >
                              {link.label} <span aria-hidden="true">↗</span>
                            </a>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </div>

        <section
          className="other-work research-papers"
          aria-labelledby="research-papers-title"
        >
          <h2 id="research-papers-title">Research papers</h2>
          <ul className="other-work-list">
            {researchPapers.map((paper, index) => (
              <li key={paper.title}>
                <a href={paper.href} target="_blank" rel="noreferrer">
                  <span className="other-work-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="other-work-copy">
                    <span className="research-paper-main">
                      <strong>{paper.title}</strong>
                      <span className="research-paper-authors">
                        {paper.authors.map((author, authorIndex) => (
                          <span key={author}>
                            {authorIndex > 0 ? ", " : null}
                            {author === "A. Kushwaha" ? (
                              <b>{author}</b>
                            ) : (
                              author
                            )}
                          </span>
                        ))}
                        {" · arXiv"}
                      </span>
                    </span>
                    <span>{paper.status}</span>
                  </span>
                  <span className="other-work-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a
            className="project-link"
            href={googleScholarUrl}
            target="_blank"
            rel="noreferrer"
          >
            Google Scholar <span aria-hidden="true">↗</span>
          </a>
        </section>

        <section
          className="other-work"
          aria-labelledby="other-work-title"
        >
          <h2 id="other-work-title">Other technical work</h2>
          <ul className="other-work-list">
            {otherTechnicalWork.map((project, index) => (
              <li key={project.title}>
                <a href={project.href} target="_blank" rel="noreferrer">
                  <span className="other-work-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="other-work-copy">
                    <strong>{project.title}</strong>
                    <span>{project.category}</span>
                  </span>
                  <span className="other-work-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
