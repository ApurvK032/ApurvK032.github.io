---
name: Apurv Kushwaha
headline: Robotics M.S. student working on robot learning, manipulation, teleoperation, and perception.
phone: +1-971-488-6640
email: kushw022@umn.edu
location: Minneapolis, MN
github: https://github.com/ApurvK032
linkedin: https://www.linkedin.com/in/kushwahaapurv/
website: https://apurvkushwaha.com/
siteTitle: Apurv Kushwaha | Robotics Portfolio
siteDescription: Robotics portfolio for Apurv Kushwaha, M.S. Robotics at the University of Minnesota, featuring robot learning, manipulation, teleoperation, and perception projects on real arms and simulated humanoids.
siteUrl: https://apurvkushwaha.com/
resumeFile: /resume/Apurv_Kushwaha_Resume.pdf
resumeStatus: Resume PDF is available here for quick review.
ogImage: /og-image.jpg
---

## Summary

Robotics M.S. student at the University of Minnesota working on robot learning, manipulation, and teleoperation, from collecting demonstrations to running learned policies on real hardware.

Current research in Prof. Zhu-Tian Chen's lab covers bimanual Meta Quest 3 teleoperation, synchronized data collection for LeRobot datasets, and camera-only tracking of a 3D-printed leader arm. Independent projects cover vision-language-action fine-tuning, whole-body humanoid control, sim-to-real reinforcement learning, and LLM-written robot controllers. Earlier work spans medical devices, environmental systems, and embedded firmware.

## Skills

- Robot learning: imitation learning, VLA fine-tuning (SmolVLA, GR00T N1.6), reinforcement learning (PPO), sim-to-real, LeRobot, PyTorch
- Robotics and simulation: MuJoCo, Isaac Lab, Isaac Sim, ROS 2, Nav2, Gazebo, inverse kinematics, motion planning
- Perception and XR: 6D pose tracking, RGB-D (RealSense, ZED), OpenCV, YOLO, SAM2, Meta Quest 3, WebXR, Unity
- Software and embedded: Python, C++, Linux, Git, Docker, CMake, CI, ESP32, Arduino, I2C, SPI, UART, CAN, Fusion 360, SolidWorks

## Education

- Master of Science in Robotics (GPA 3.83/4.00), University of Minnesota Twin Cities, Minneapolis, MN — Aug 2025 to May 2027
- Bachelor of Technology in Engineering Physics, Indian Institute of Technology Guwahati, Guwahati, India — Jul 2020 to May 2024

## Experience

- Graduate Research Assistant, Minnesota Robotics Institute, University of Minnesota (Prof. Zhu-Tian Chen's lab), Minneapolis, MN — Apr 2026 to Present: Built a bimanual teleoperation platform for two Trossen WidowX AI arms, with Meta Quest 3 control at 90 Hz, zero IK failures, per-tick MuJoCo collision checks, and safety stops.
- Built its data pipeline: lossless ZED stereo recording aligned to arm telemetry (−2.5 ms offset over a 105 s two-arm episode), per-episode quality gates, and LeRobot v3.0 dataset export.
- Developed camera-only teleoperation: a 3D-printed, electronics-free leader arm tracked from RGB-D drives the follower arm, validated in MuJoCo and on hardware.
- Engineering Technical Lead, SamaritanBio, New Delhi, India — Nov 2024 to Jun 2025: Led end-to-end development of a 24-hour catheter-based urine-monitoring device covering mechanical design, electronics, embedded firmware, and prototype validation.
- Built a pump-driven bench simulator for 24-hour testing that reduced measurement inconsistency by 87%; demoed the device to 2 hospitals and 3 investors.
- Research and Development Engineer, Swachh.io, New Delhi, India — May 2024 to Nov 2024: Developed vehicle-mounted pollution-control prototypes, built ESP32 data-acquisition and control systems, and led six interns through integration and testing.
- Earlier, as a Design and Simulations Intern at Swachh.io (2022), contributed simulation and validation work used in reports that helped secure a $50K+ grant.

## Research

- Probabilistic Physics Digital Twin for Human-Robot Interaction — Y. Hu, H. Chandirasekar, A. Kushwaha, J. King, Z.-T. Chen. Under review at IEEE ICRA 2027. [arXiv:2610.19336](https://arxiv.org/abs/2610.19336)

## Projects

- MIRA: Markerless Reactive Arm — [code](https://github.com/ApurvK032/mira-manipulation): Markerless 6D object tracking from one RGB-D camera and CAD models (~60 fps) drives a WidowX AI arm that stacks cubes while a person keeps moving them; PPO policies trained only in MuJoCo run unchanged on the real arm.
- π-WBC: Humanoid Whole-Body Control — [code](https://github.com/ApurvK032/pi-wbc): PPO teacher-student controller for the 29-DoF Unitree G1, trained in Isaac Lab and run unchanged in Isaac Sim PhysX and MuJoCo; 1 fall in 66,000 MuJoCo test episodes without kicks.
- humanoid-vla — [code](https://github.com/ApurvK032/humanoid-vla): SmolVLA fine-tuned for language-conditioned block sorting on a simulated Unitree G1; 73% closed-loop success on held-out layouts (51 of 70 episodes).
- dex-coder — [code](https://github.com/ApurvK032/dex-coder): An LLM coding agent writes camera-only controllers for a Unitree G1 with a Dex3 hand; 5 of 5 runs produced a working controller with 92-100% success on unseen layouts.
- ROS LLM Ops — [code](https://github.com/ApurvK032/ros-llm-ops): Mission supervisor and evidence-gated recovery agent for a ROS 2 warehouse robot, evaluated over 234 simulated missions.
- Bimanual teleoperation and data collection — [code](https://github.com/ApurvK032/bimanual-teleop-data-collection), [demo](https://www.youtube.com/watch?v=5dVzGSaLcpU): Meta Quest 3 teleoperation of two WidowX AI arms with synchronized recording and LeRobot v3.0 export.
- Quest 3 Mixed-Reality Bowling Analysis — [code](https://github.com/ApurvK032/quest3-bowling-ball-tracking), [demo](https://drive.google.com/file/d/1ChvX2wGKDNvMor3lKa0ZUYFAq08_IGWq/view?usp=sharing): Course team project combining YOLO-seeded SAM2 tracking, lane-space trajectory reconstruction, and mixed-reality replay on Meta Quest 3.

## Achievements

- Developed and validated cross-platform robotics systems spanning Quest 3, Windows, Linux, Unity, Python, and embedded hardware
- Built public project documentation with reproducible setup instructions, demos, measured results, and explicit limitations
- Led cross-functional engineering work spanning mechanical, electronics, firmware, software, and validation

## Extras

- GitHub profile: [ApurvK032](https://github.com/ApurvK032)
- LinkedIn: [kushwahaapurv](https://www.linkedin.com/in/kushwahaapurv/)
- Portfolio listed on GitHub: [apurvkushwaha.com](https://apurvkushwaha.com/)
- Additional public link: [Chess.com profile](https://www.chess.com/member/quixotix008)
