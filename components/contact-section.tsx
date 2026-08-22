type ContactSectionProps = {
  email: string;
  github: string;
  linkedin: string;
  phone: string;
  resumeFile: string;
};

const destinations = [
  { id: "resume", label: "Open resume" },
  { id: "linkedin", label: "Open LinkedIn" },
  { id: "github", label: "Open GitHub" },
  { id: "email", label: "Send an email" },
  { id: "phone", label: "Call Apurv" },
] as const;

export function ContactSection({
  email,
  github,
  linkedin,
  phone,
  resumeFile,
}: ContactSectionProps) {
  const hrefs = {
    resume: resumeFile,
    linkedin,
    github,
    email: `mailto:${email}`,
    phone: `tel:${phone.replace(/[^+\d]/g, "")}`,
  };

  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <div className="contact-shell">
        <div className="contact-convergence-targets">
          {destinations.map((destination) => (
            <a
              key={destination.id}
              className={`contact-destination contact-destination--${destination.id}`}
              aria-label={destination.label}
              href={hrefs[destination.id]}
              target={
                destination.id === "resume" ||
                destination.id === "linkedin" ||
                destination.id === "github"
                  ? "_blank"
                  : undefined
              }
              rel={
                destination.id === "resume" ||
                destination.id === "linkedin" ||
                destination.id === "github"
                  ? "noreferrer"
                  : undefined
              }
            >
              <span
                className="contact-destination-marker"
                data-contact-target={destination.id}
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
        <h2 id="contact-title">
          <span>Looking for robotics,</span>
          <span>perception, embedded,</span>
          <span>or product-development</span>
          <span>
            roles? <a href={`mailto:${email}`}>Let&apos;s talk.</a>
          </span>
        </h2>
      </div>
      <footer className="codex-credit">
        <span>Made by Apurv with Codex · Minneapolis, MN</span>
        <svg viewBox="0 0 32 32" role="img" aria-label="Codex">
          <defs>
            <linearGradient id="codex-mark-gradient" x1="8" y1="3" x2="24" y2="29">
              <stop offset="0" stopColor="#9e9cff" />
              <stop offset="0.48" stopColor="#6475f4" />
              <stop offset="1" stopColor="#2344d8" />
            </linearGradient>
          </defs>
          <path
            d="M16 1.8c3.1 0 5.6 1.2 7 3.3 2.5-.2 4.7.9 5.8 3 1.1 2.2.7 4.7-.8 6.3 1.7 1.8 2.1 4.3 1 6.5-1.2 2.2-3.4 3.3-5.8 3.1-1.3 2.2-3.8 3.6-6.6 3.6-2.7 0-5.1-1.3-6.5-3.4-2.5.3-4.9-.8-6.1-3-1.2-2.2-.8-4.8.8-6.5-1.6-1.8-2-4.4-.8-6.5 1.2-2.2 3.5-3.2 6-3 1.4-2.1 3.7-3.4 6-3.4Z"
            fill="url(#codex-mark-gradient)"
            stroke="#b9c0ff"
            strokeWidth="0.7"
          />
          <path
            d="m10.2 10.1 4.1 5.9-4.1 5.9M17.7 21.8h5.2"
            fill="none"
            stroke="#ffffff"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.7"
          />
        </svg>
      </footer>
    </section>
  );
}
