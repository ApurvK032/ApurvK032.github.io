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
  codeHref: string;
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
    codeHref: "https://github.com/ApurvK032/bimanual-teleop-data-collection",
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
    codeHref: "https://github.com/ApurvK032/visual-teleop",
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
    category: "Manipulation · Perception · Sim-to-real RL",
    title: "MIRA: Markerless Reactive Arm",
    description:
      "A WidowX AI arm that stacks cubes while a person keeps moving them. Objects are tracked in 6D from one RGB-D camera using only their CAD models, with no markers, and reinforcement-learning policies trained entirely in MuJoCo run unchanged on the real arm.",
    facts: [
      { label: "Perception", value: "6D poses at ~60 fps; 0 wrong poses in 16,274 simulated test frames" },
      { label: "Hardware", value: "2.1 mm RMS camera-to-arm calibration; 10/10 scripted stacks" },
      { label: "Sim-to-real RL", value: "Early real-arm runs: 5 of 8 stacks from in-range starts, median 4.6 s" },
    ],
    href: "https://github.com/ApurvK032/mira-manipulation",
    primaryImage: "/media/projects/previews/mira-rl-stack.mp4",
    primaryPoster: "/images/projects/posters/mira-rl-stack-poster.webp",
    primaryAlt:
      "A WidowX AI arm picks up a red cube and stacks it on a green cube using learned policies, with the camera's tracking overlay inset",
    insetImage: "/images/projects/mira-real-stack.webp",
    insetAlt:
      "Red cube stacked on the green cube by the real arm, seen from the robot's camera",
    insetLabel: "Stacked on the real arm",
    caption: "",
    containPrimary: true,
    darkPrimary: true,
  },
  {
    number: "03",
    category: "Humanoids · Reinforcement learning",
    title: "π-WBC: Humanoid Whole-Body Control",
    description:
      "A PPO teacher-student whole-body controller for a 29-DoF humanoid, trained in Isaac Lab and run without retraining in three simulators. On top of it, a pick-and-place task generates the camera demonstrations that will train a vision-language-action model.",
    facts: [
      { label: "Robustness", value: "1 fall in 66,000 MuJoCo test episodes without kicks; survives 2.5 m/s kicks at least 95% of the time" },
      { label: "Sim-to-sim", value: "One policy across Isaac Lab (Newton), Isaac Sim (PhysX) and MuJoCo" },
      { label: "Task and data", value: "94.8% of 384 unseen layouts solved; 2,000 demonstration episodes recorded" },
    ],
    href: "https://github.com/ApurvK032/pi-wbc",
    primaryImage: "/media/projects/previews/pi-wbc-pick-and-place.mp4",
    primaryPoster: "/images/projects/posters/pi-wbc-pick-and-place-poster.webp",
    primaryAlt:
      "A simulated Unitree G1 walks to a table, picks up a red can and drops it in a bin, shown beside its head-camera view",
    insetImage: "/images/projects/pi-wbc-kick-recovery.webp",
    insetAlt:
      "The simulated G1 recovering from a kick while walking",
    insetLabel: "Kicked at 2 m/s while walking",
    caption: "",
    containPrimary: true,
    darkPrimary: true,
  },
  {
    number: "04",
    category: "Agentic AI · Dexterous manipulation",
    title: "dex-coder: LLM-Written Controllers",
    description:
      "Instead of training a policy, an LLM coding agent writes, debugs and improves the perception and control code for a Unitree G1 with a Dex3 hand, from RGB-D cameras alone. The result is scored on layouts, physics and sensing conditions the agent never saw.",
    facts: [
      { label: "Result", value: "5 of 5 agent runs produced a working camera-only controller" },
      { label: "Generalization", value: "92-100% success on unseen layouts under every held-out condition" },
      { label: "Cost", value: "About $2.60 and 17 minutes per controller, no human in the loop" },
    ],
    href: "https://github.com/ApurvK032/dex-coder",
    primaryImage: "/media/projects/previews/dex-coder-vision-sort.mp4",
    primaryPoster: "/images/projects/posters/dex-coder-vision-sort-poster.webp",
    primaryAlt:
      "A simulated humanoid hand sorts a cube into a bin using a controller written by an LLM agent, beside the robot's head-camera view",
    insetImage: "/images/projects/dex-coder-stack.webp",
    insetAlt:
      "An agent-written controller stacking one cube on another in simulation",
    insetLabel: "Agent-written stacking controller",
    caption: "",
    containPrimary: true,
    darkPrimary: true,
  },
  {
    number: "05",
    category: "Robot learning · Vision-language-action",
    title: "humanoid-vla: Language-Guided Manipulation",
    description:
      "Fine-tunes SmolVLA, a 450M-parameter vision-language-action model, so a simulated Unitree G1 sorts colored blocks from instructions such as “Put the green block in the right bin”. Demonstrations come from a scripted expert, and the policy is judged in closed loop on layouts it never trained on.",
    facts: [
      { label: "Policy", value: "73% closed-loop success on held-out layouts (51 of 70 episodes)" },
      { label: "Data", value: "Scripted expert succeeds in 499 of 500 held-out episodes" },
      { label: "Stack", value: "SmolVLA, LeRobot, PyTorch and MuJoCo on a single RTX 4070" },
    ],
    href: "https://github.com/ApurvK032/humanoid-vla",
    primaryImage: "/media/projects/previews/humanoid-vla-policy-pair.mp4",
    primaryPoster: "/images/projects/posters/humanoid-vla-policy-pair-poster.webp",
    primaryAlt:
      "The fine-tuned policy sorting a green block and a blue block into different bins under two instructions",
    insetImage: "/images/projects/humanoid-vla-expert.webp",
    insetAlt:
      "The scripted expert sorting a block in MuJoCo",
    insetLabel: "Scripted expert demonstration",
    caption: "",
    containPrimary: true,
    darkPrimary: true,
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
    contribution:
      "My part: dual-camera point-cloud synchronization and arm-trajectory planning.",
    href: "https://arxiv.org/abs/2610.19336",
  },
];

const googleScholarUrl =
  "https://scholar.google.com/citations?user=1XwQNOMAAAAJ";

const otherTechnicalWork = [
  {
    title: "ROS LLM Ops",
    category: "ROS 2 · Nav2 · Local LLM mission planning",
    href: "https://github.com/ApurvK032/ros-llm-ops",
  },
  {
    title: "Aria Glasses Teleoperation",
    category: "Hand tracking · Eye-gesture clutch",
    href: "https://github.com/ApurvK032/aria-teleop",
  },
  {
    title: "Meta Quest 3 Bowling Ball Tracker",
    category: "Mixed reality · SAM2 tracking",
    href: "https://github.com/ApurvK032/quest3-bowling-ball-tracking",
  },
  {
    title: "Semantic-Aware Image Retargeting",
    category: "Computer vision · DINOv3 · Depth Anything 3",
    href: "https://github.com/ApurvK032/cv5561-f25-team-asa",
  },
  {
    title: "Autonomous Parking Bot",
    category: "ROS 2 · Gazebo · Nav2",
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
                          <a
                            className="teleop-mode-demo-link"
                            href={teleopModes[0].codeHref}
                            target="_blank"
                            rel="noreferrer"
                          >
                            View code <span aria-hidden="true">↗</span>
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
                            <a
                              className="teleop-mode-demo-link"
                              href={teleopModes[1].codeHref}
                              target="_blank"
                              rel="noreferrer"
                            >
                              View code <span aria-hidden="true">↗</span>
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
                      <span className="research-paper-authors">
                        {paper.contribution}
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
