import type { Metadata } from "next";
import {
  aiProjects,
  experienceProjects,
  infrastructureProjects,
  integrationProjects,
  publicBackendProjects,
  supportingProjects,
} from "../portfolio-data";
import { ProjectCard } from "../project-card";
import { SectionRule, SiteFooter, SiteHeader } from "../site-chrome";

export const metadata: Metadata = {
  title: "Work — Meherwer Ali",
  description: "Case studies on enterprise AI platforms, AI-assisted delivery, distributed systems, and Kubernetes delivery.",
};

const workGroups = [
  {
    title: "AI engineering & AI-integrated products",
    description: "Enterprise AI platform services, an AI-assisted delivery workflow and the product built through it, and public projects in LLM integration, retrieval, and evaluation.",
    projects: [...integrationProjects, ...aiProjects],
  },
  {
    title: "Distributed systems",
    description: "Event-driven and service-oriented systems across Java, Spring, and Node.js, from employer work and public references.",
    projects: [...experienceProjects, ...publicBackendProjects],
  },
  {
    title: "Production infrastructure",
    description: "Kubernetes, GKE, GCP, IAM, deployment, and platform operations.",
    projects: infrastructureProjects,
  },
  {
    title: "Supporting engineering projects",
    description: "Smaller public references for network automation, typed document pipelines, and engineering knowledge.",
    projects: supportingProjects,
  },
] as const;

export default function WorkPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader active="work" />
      <main id="main-content" className="page-main">
        <header className="shell page-intro">
          <h1>Work</h1>
          <p>
            Selected work in AI platform engineering, AI-assisted delivery, distributed systems, and production infrastructure across TypeScript and NestJS, Java and Spring Boot.
          </p>
        </header>
        <div className="shell projects-section">
          {workGroups.map((group) => {
            const titleId = `${group.title.replaceAll(" ", "-").replaceAll("&", "and").toLowerCase()}-title`;
            return (
              <section className="project-group" aria-labelledby={titleId} key={group.title}>
                <SectionRule>{group.title}</SectionRule>
                <h2 className="sr-only" id={titleId}>{group.title}</h2>
                <p className="project-group-intro">{group.description}</p>
                <div className="project-list">
                  {group.projects.map((project) => <ProjectCard project={project} key={project.slug} />)}
                </div>
              </section>
            );
          })}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
