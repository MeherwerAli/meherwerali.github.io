import type { Metadata } from "next";
import { SectionRule, SiteFooter, SiteHeader } from "../site-chrome";

export const metadata: Metadata = {
  title: "About — Meherwer Ali",
  description: "Meherwer Ali’s experience in AI engineering consulting, distributed systems, and hands-on technical leadership.",
};

const focus = [
  "Distributed systems architecture",
  "AI platform services and product delivery",
  "Event-driven design and data consistency",
  "SQL and NoSQL data modelling",
  "Kubernetes delivery and observability",
  "Technical leadership and mentorship",
] as const;

const stack = [
  { label: "Backend platforms", values: ["Java 17", "Spring Boot 3", "Spring Cloud", "Hibernate"] },
  { label: "Service platforms", values: ["TypeScript", "Node.js", "NestJS", "CQRS", "TypeORM", "Express", "Python"] },
  { label: "Data & messaging", values: ["Apache Kafka", "Redis", "PostgreSQL", "MySQL", "MongoDB", "Debezium"] },
  { label: "Cloud & operations", values: ["Kubernetes", "AKS", "GKE", "Docker", "Helm", "Argo CD", "GitLab CI", "Terraform"] },
  { label: "AI engineering", values: ["Document extraction", "Embeddings", "Guardrails", "Vertex AI", "Evaluations"] },
  { label: "Testing & identity", values: ["JUnit", "Mockito", "Testcontainers", "Playwright", "Keycloak", "OAuth 2.0"] },
  { label: "Frontend", values: ["React", "Next.js", "AngularJS", "Redux", "Zustand"] },
] as const;

const evidence = [
  {
    date: "Sep 2026 — Present",
    title: "AI engineering consulting",
    summary: "Enterprise AI platform and business workflows for a UAE development bank.",
    bullets: [
      "Build document processing, extraction, embedding, and guardrail services with NestJS, PostgreSQL, Kafka, and Keycloak.",
      "Led implementation of a corporate KPI scorecard and 16 departmental scorecards from initial scaffold into system integration testing ahead of user acceptance testing.",
      "Use AI-assisted specification and code review, then deliver through GitLab CI, Helm, and Argo CD to AKS.",
    ],
  },
  {
    date: "Aug 2023 — Jul 2026",
    title: "Real-time public-safety integration",
    summary: "Résumé-backed, redacted employer architecture case study.",
    bullets: [
      "Designed a Java and Spring Boot integration path using Kafka, replicated MySQL, Redis, Docker, and Kubernetes.",
      "Résumé evidence records 5K+ events per second across 1,000+ field units.",
      "Database synchronization moved from 2–3 minutes to approximately 30 seconds.",
    ],
  },
  {
    date: "2020 — 2021",
    title: "Multi-tenant JVM platform modernization",
    summary: "Résumé-backed, redacted employer architecture case study.",
    bullets: [
      "Moved a single-tenant monolith toward multi-tenant service boundaries.",
      "Reworked scheduled execution for multi-JVM consistency and reduced Tomcat startup time by 50%.",
      "Replaced process-local sockets with Redis messaging and improved notification delivery speed by 40%.",
    ],
  },
  {
    date: "2018 — 2026",
    title: "Production platform ownership",
    summary: "AWS delivery, Kubernetes operations, GKE migration, GCP services, IAM, and observability.",
    bullets: [
      "Owned AWS production deployment and DevOps responsibilities early in the career path.",
      "Later led a bare-metal Kubernetes to GKE migration with the GCP team.",
      "Kept storage, compute, IAM, event processing, reporting, and observability inside the engineering boundary.",
    ],
  },
  {
    date: "Current portfolio",
    title: "Reliable AI integration and applied AI",
    summary: "Public clean-room systems that extend the software platform foundation.",
    bullets: [
      "An LLM gateway makes rate, cost, schema, policy, webhook, and trace behavior explicit.",
      "A cited research workflow grounds claims and persists approval decisions.",
      "A deterministic evaluation lab separates quality evidence from hardware-performance claims.",
    ],
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader active="about" />
      <main id="main-content" className="page-main">
        <header className="shell page-intro about-intro">
          <h1>About</h1>
        </header>

        <section className="shell about-layout" aria-labelledby="about-summary-title">
          <div className="about-story">
            <h2 className="sr-only" id="about-summary-title">About Meherwer Ali</h2>
            <p className="about-lead">
              I&apos;m <span>Meherwer Ali</span>, a Senior Software Engineer and AI Engineering Consultant with 8+ years of experience. I design distributed systems and build enterprise AI platforms across Java and Spring Boot, TypeScript and NestJS.
            </p>
            <p>
              I design service boundaries around business domains, choose data stores around access patterns, and decide where processes need strong consistency. I carry those decisions through testing, delivery, observability, and production support.
            </p>
            <p>
              I stay hands-on as a technical lead. I mentor engineers, review designs and code, and work with Product and QA to take systems from specification to production.
            </p>

            <div className="experience-block">
              <SectionRule>Selected engineering experience</SectionRule>
              <div className="timeline">
                {evidence.map((item) => (
                  <article className="timeline-item" key={item.title}>
                    <div className="timeline-heading">
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.summary}</p>
                      </div>
                      <time>{item.date}</time>
                    </div>
                    <ul>
                      {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            <div className="philosophy-block">
              <SectionRule>Philosophy</SectionRule>
              <ul className="philosophy-list">
                <li><span>//</span> Design for failure, then prove the recovery path</li>
                <li><span>//</span> Events over hidden coupling</li>
                <li><span>//</span> Measure latency, cost, and quality before claiming improvement</li>
                <li><span>//</span> Own the lifecycle, not just the ticket</li>
              </ul>
            </div>
          </div>

          <aside className="about-sidebar" aria-label="Engineering focus and stack">
            <section>
              <h2><span>/*</span> Focus <span>*/</span></h2>
              <ul className="focus-list">
                {focus.map((item) => <li key={item}><span>→</span>{item}</li>)}
              </ul>
            </section>
            <section>
              <h2><span>/*</span> Stack <span>*/</span></h2>
              <div className="stack-groups">
                {stack.map((group) => (
                  <div className="stack-group" key={group.label}>
                    <h3>{group.label}</h3>
                    <ul className="tag-list">
                      {group.values.map((value) => <li key={value}>{value}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
            <section>
              <h2><span>/*</span> Boundaries <span>*/</span></h2>
              <p className="sidebar-copy">
                Employer case studies use redacted résumé evidence. Company and client identities, proprietary code, private topology, credentials, operational data, and JobsApply material stay out.
              </p>
            </section>
          </aside>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
