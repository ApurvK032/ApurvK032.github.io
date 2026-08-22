"use client";

import {
  siAnsys,
  siArm,
  siAutodesk,
  siBambulab,
  siEspressif,
  siMeta,
  siNvidia,
  siOnnx,
  siPlatformio,
  siStmicroelectronics,
  siYolo,
} from "simple-icons";
import { useEffect, useRef } from "react";
import type {
  CSSProperties,
  PointerEvent as ReactPointerEvent,
} from "react";

const MARQUEE_DURATION = 118_000;

type IconData = {
  hex: string;
  path: string;
  slug: string;
  title: string;
};

type CustomIcon = "fusion360" | "solidworks";

type Skill = {
  color?: string;
  custom?: CustomIcon;
  icon?: IconData;
  image?: string;
  name: string;
  slug: string;
};

const devicon = (slug: string) => `/icons/skills/${slug}.svg`;

const skills: Skill[] = [
  { name: "ROS 2", slug: "ros", image: devicon("ros") },
  { name: "Gazebo", slug: "gazebo", image: devicon("gazebo") },
  { name: "Python", slug: "python", image: devicon("python") },
  { name: "C++", slug: "cplusplus", image: devicon("cplusplus") },
  { name: "MATLAB", slug: "matlab", image: devicon("matlab") },
  { name: "OpenCV", slug: "opencv", image: devicon("opencv") },
  { name: "PyTorch", slug: "pytorch", image: devicon("pytorch") },
  { name: "TensorFlow", slug: "tensorflow", image: devicon("tensorflow") },
  { name: "scikit-learn", slug: "scikitlearn", image: devicon("scikitlearn") },
  { name: "YOLO", slug: "yolo", icon: siYolo },
  { name: "NVIDIA CUDA", slug: "nvidia", icon: siNvidia },
  { name: "ONNX", slug: "onnx", icon: siOnnx },
  { name: "NumPy", slug: "numpy", image: devicon("numpy") },
  { name: "Jupyter", slug: "jupyter", image: devicon("jupyter") },
  { name: "Arduino", slug: "arduino", image: devicon("arduino") },
  { name: "ESP32 / Espressif", slug: "espressif", icon: siEspressif },
  { name: "Raspberry Pi", slug: "raspberrypi", image: devicon("raspberrypi") },
  { name: "PlatformIO", slug: "platformio", icon: siPlatformio },
  {
    name: "STMicroelectronics",
    slug: "stmicroelectronics",
    icon: siStmicroelectronics,
  },
  { name: "Arm", slug: "arm", icon: siArm },
  {
    name: "Fusion 360",
    slug: "fusion360",
    custom: "fusion360",
    color: "#ff8a00",
  },
  {
    name: "SolidWorks",
    slug: "solidworks",
    custom: "solidworks",
    color: "#e43d30",
  },
  { name: "Autodesk", slug: "autodesk", icon: siAutodesk },
  { name: "ANSYS", slug: "ansys", icon: siAnsys },
  { name: "Bambu Lab", slug: "bambulab", icon: siBambulab },
  { name: "Unity", slug: "unity", image: devicon("unity") },
  { name: "CMake", slug: "cmake", image: devicon("cmake") },
  { name: "Docker", slug: "docker", image: devicon("docker") },
  { name: "Git", slug: "git", image: devicon("git") },
  { name: "Linux", slug: "linux", image: devicon("linux") },
  { name: "Meta Quest", slug: "meta", icon: siMeta },
];

function CustomSkillIcon({ kind }: { kind: CustomIcon }) {
  if (kind === "fusion360") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M4 3h15.3L22 7H9.1L7.3 10h11.9v4H7.4l-2.2 7H1.3L6.8 3Z"
          fill="#ff9b21"
        />
        <path d="m9.1 7-1.8 3h7.3l2.1-3Z" fill="#e8651a" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4.1 7.2C6.6 3.4 13 2.5 17.8 4.8l-2.1 3.1C12 6.2 8.3 6.7 7.1 8.5c-1.1 1.8 1.2 2.5 4.2 3 4.5.7 8.8 1.8 6.3 6-2.4 4-9.4 4.8-14.4 2.2l2-3.3c3.9 2 8.1 1.5 9.3-.4 1-1.7-1.2-2.3-4.3-2.8-4.6-.8-8.6-2-6.1-6Z"
        fill="#e43d30"
      />
      <path
        d="M17.7 9.1h3.5l1.6 2.4-1.6 2.4h-3.5l1.6-2.4Z"
        fill="#ff8178"
      />
    </svg>
  );
}

function SkillSet({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul className="skills-set" aria-hidden={duplicate || undefined}>
      {skills.map((skill) => {
        const color = skill.icon ? `#${skill.icon.hex}` : skill.color;

        return (
          <li
            className="skill-logo"
            key={skill.slug}
            aria-label={duplicate ? undefined : skill.name}
            role={duplicate ? undefined : "img"}
            tabIndex={duplicate ? -1 : 0}
            style={{ "--skill-color": color } as CSSProperties}
          >
            {skill.image ? (
              <img
                src={skill.image}
                alt=""
                aria-hidden="true"
                draggable="false"
                loading="lazy"
                decoding="async"
                width="72"
                height="72"
              />
            ) : skill.custom ? (
              <CustomSkillIcon kind={skill.custom} />
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={skill.icon?.path} />
              </svg>
            )}
            <span className="skill-tooltip" aria-hidden="true">
              {skill.name}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export function SkillsMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<Animation | null>(null);
  const draggingRef = useRef(false);
  const lastPointerXRef = useRef(0);
  const directionRef = useRef<1 | -1>(1);

  useEffect(() => {
    const track = trackRef.current;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!track || reduceMotion) {
      return;
    }

    const animation = track.animate(
      [
        { transform: "translate3d(-50%, 0, 0)" },
        { transform: "translate3d(0, 0, 0)" },
      ],
      {
        duration: MARQUEE_DURATION,
        easing: "linear",
        iterations: Number.POSITIVE_INFINITY,
      },
    );

    animationRef.current = animation;

    return () => {
      animation.cancel();
      animationRef.current = null;
    };
  }, []);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !animationRef.current) {
      return;
    }

    draggingRef.current = true;
    lastPointerXRef.current = event.clientX;
    event.currentTarget.dataset.dragging = "true";
    event.currentTarget.setPointerCapture(event.pointerId);
    animationRef.current.pause();
  };

  const handlePointerEnter = () => {
    if (!draggingRef.current) {
      animationRef.current?.pause();
    }
  };

  const handlePointerLeave = () => {
    if (!draggingRef.current) {
      animationRef.current?.play();
    }
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const animation = animationRef.current;
    const track = trackRef.current;

    if (!draggingRef.current || !animation || !track) {
      return;
    }

    const deltaX = event.clientX - lastPointerXRef.current;

    if (Math.abs(deltaX) < 0.1) {
      return;
    }

    const halfTrackWidth = track.scrollWidth / 2;
    const currentTime = Number(animation.currentTime ?? 0);
    let nextTime =
      currentTime + (deltaX / halfTrackWidth) * MARQUEE_DURATION;
    nextTime =
      ((nextTime % MARQUEE_DURATION) + MARQUEE_DURATION) %
      MARQUEE_DURATION;

    animation.currentTime = nextTime;
    directionRef.current = deltaX > 0 ? 1 : -1;
    lastPointerXRef.current = event.clientX;
  };

  const finishDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const animation = animationRef.current;

    if (!draggingRef.current || !animation) {
      return;
    }

    draggingRef.current = false;
    delete event.currentTarget.dataset.dragging;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    const phase = Number(animation.currentTime ?? 0) % MARQUEE_DURATION;
    animation.currentTime =
      directionRef.current < 0
        ? MARQUEE_DURATION * 10_000 + phase
        : phase;
    animation.playbackRate = directionRef.current;
    animation.play();
  };

  return (
    <section className="skills-section" aria-label="Technical skills and tools">
      <div
        className="skills-marquee"
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
      >
        <div className="skills-track" ref={trackRef}>
          <SkillSet />
          <SkillSet duplicate />
        </div>
      </div>
    </section>
  );
}
