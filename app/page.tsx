import { ContactSection } from "@/components/contact-section";
import { DeferredVideo } from "@/components/deferred-video";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { GoToTop } from "@/components/go-to-top";
import { MinneapolisGallery } from "@/components/minneapolis-gallery";
import { ProjectsShowcase } from "@/components/projects-showcase";
import { ScrollFadeHero } from "@/components/scroll-fade-hero";
import { SkillsMarquee } from "@/components/skills-marquee";
import { getPortfolioData } from "@/lib/content";

export default function HomePage() {
  const { frontmatter } = getPortfolioData();

  return (
    <main>
      <ScrollFadeHero
        email={frontmatter.email}
        phone={frontmatter.phone}
      />
      <ExperienceTimeline />
      <ProjectsShowcase />
      <SkillsMarquee />
      <section
        className="hobbies-section"
        aria-labelledby="hobbies-title"
      >
        <div className="hobbies-shell">
          <h2 id="hobbies-title">
            ...and when I&apos;m not working on nerdy stuff
          </h2>
          <ul className="hobbies-list">
            <li className="hobby-item--with-gallery">
              <h3 className="hobby-label">Morning bike rides</h3>
              <div className="hobby-gallery hobby-gallery--video">
                <DeferredVideo
                  src="/media/hobbies/bike-rides-cover.mp4"
                  poster="/images/hobbies/bike-rides-cover-poster.webp"
                  ariaLabel="Cyclists riding toward a Minneapolis lake with the skyline in the distance"
                />
              </div>
              <div className="hobby-links">
                <a
                  href="https://photos.google.com/share/AF1QipNj5kNnu0ZekPtxtE7X7MSoQ9TtxE9ToEqiB4BlIILE0zYVpab4DioLPhiXnzdOxg?key=YVFlRXNKZnhmN0xjdWpuTTh4NGhhLWhWVWVPVXZB"
                  target="_blank"
                  rel="noreferrer"
                >
                  Snapshots <span aria-hidden="true">↗</span>
                </a>
                <a href="/summer-rides/">
                  Interactive ride map <span aria-hidden="true">↗</span>
                </a>
              </div>
            </li>
            <li className="hobby-item--with-gallery">
              <h3 className="hobby-label">Exploring Twin Cities</h3>
              <MinneapolisGallery />
              <div className="hobby-links">
                <a
                  href="https://photos.app.goo.gl/U9FVt7Yufd59vYDP7"
                  target="_blank"
                  rel="noreferrer"
                >
                  Snapshots <span aria-hidden="true">↗</span>
                </a>
              </div>
            </li>
          </ul>
        </div>
      </section>
      <ContactSection
        email={frontmatter.email}
        github={frontmatter.github}
        linkedin={frontmatter.linkedin}
        phone={frontmatter.phone}
        resumeFile={frontmatter.resumeFile}
      />
      <GoToTop />
    </main>
  );
}
