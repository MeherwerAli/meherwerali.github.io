import { featuredProjects, services } from "./portfolio-data";
import { ProjectCard } from "./project-card";
import { SectionRule, SiteFooter, SiteHeader } from "./site-chrome";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader active="home" />
      <main id="main-content">
        <section className="home-hero grid-background">
          <div className="shell hero-inner">
            <p className="code-label">/* Senior Software Engineer &amp; AI Engineering Consultant */</p>
            <h1 className="hero-title">
              <span>Hi, I&apos;m Meherwer Ali.</span>
              <span className="hero-title-muted">I build AI platforms<br className="desktop-break" /> and AI-integrated software<i className="cursor" aria-hidden="true" /></span>
            </h1>
            <p className="hero-summary">
              I&apos;m an AI engineering consultant with 8+ years in distributed systems. I&apos;m building the enterprise AI platform and AI-assisted, spec-driven business products at Emirates Development Bank, across TypeScript and NestJS, Java and Spring Boot.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="/work/">View Work <span aria-hidden="true">→</span></a>
              <a className="secondary-button" href="/contact/">Work with me</a>
            </div>
          </div>
        </section>

        <section className="shell services-section" aria-labelledby="services-title">
          <SectionRule>What I do</SectionRule>
          <h2 className="sr-only" id="services-title">What I do</h2>
          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="shell featured-section" aria-labelledby="featured-title">
          <SectionRule>Featured Work</SectionRule>
          <h2 className="sr-only" id="featured-title">Featured work</h2>
          <div className="featured-grid">
            {featuredProjects.map((project) => (
              <ProjectCard project={project} compact key={project.slug} />
            ))}
          </div>
          <a className="view-all-link" href="/work/"><span>//</span> View all projects <i aria-hidden="true">→</i></a>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
