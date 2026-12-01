import type { Metadata } from "next";
import { SectionRule, SiteFooter, SiteHeader } from "../site-chrome";

export const metadata: Metadata = {
  title: "About — Meherwer Ali",
  description: "Meherwer Ali’s experience in AI engineering consulting, AI-assisted delivery, distributed systems, and hands-on technical leadership.",
};

const focus = [
  "AI platform services: extraction, embeddings, guardrails",
  "AI-assisted, spec-driven delivery with coding agents",
  "Adding AI to existing software and data pipelines",
  "Web products and consoles in React and Next.js",
  "Distributed systems and event-driven design on Kafka",
  "Kubernetes delivery, GitOps, and observability",
  "Technical leadership and mentorship",
] as const;

const stack = [
  { label: "AI engineering", values: ["Document extraction", "Embeddings", "Guardrails", "NLP", "Vertex AI", "Evaluations", "Claude Code agents", "Spec-driven delivery"] },
  { label: "Service platforms", values: ["TypeScript", "Node.js", "NestJS", "CQRS", "TypeORM", "Express", "Python"] },
  { label: "Backend platforms", values: ["Java 17", "Spring Boot 3", "Spring Cloud", "Hibernate"] },
  { label: "Data & messaging", values: ["Apache Kafka", "Redis", "PostgreSQL", "MySQL", "MongoDB", "Elasticsearch", "BigQuery", "Debezium"] },
  { label: "Cloud & operations", values: ["Kubernetes", "AKS", "GKE", "Docker", "Helm", "Argo CD", "GitLab CI", "Terraform"] },
  { label: "Testing & identity", values: ["JUnit", "Mockito", "Testcontainers", "Playwright", "Keycloak", "OAuth 2.0"] },
  { label: "Frontend", values: ["React", "Next.js", "AngularJS", "Redux", "Zustand"] },
] as const;

const evidence = [
  {
    date: "Sep 2026 — Present",
    title: "Information Technology Consultant (AI Engineering)",
    summary: "Unison Insight Technology Services, Dubai. On assignment to Emirates Development Bank.",
    bullets: [
      "Work across five concurrent products: the enterprise AI Platform, Corporate Scorecard, End-to-End Credit Decisioning, Bureau Gateway, and Interdepartmental Survey.",
      "Engineer the AI Platform and its document, extraction, embedding, and guardrail services: a NestJS modular monolith with CQRS, per-module PostgreSQL schemas, Kafka events, and Keycloak BFF authentication.",
      "Led implementation of the Corporate Scorecard, digitising the corporate scorecard and 16 departmental scorecards from scaffold through SIT towards UAT.",
      "Root-caused the failing test suite of Bureau Gateway, the single integration point with Al Etihad Credit Bureau, and wrote its knowledge transfer.",
      "Fixed shared NestJS framework defects, including a Kafka admin-client hang and tenant-context query batching.",
      "Deliver through an AI-assisted, spec-driven pipeline from BRD to HLD, FSD, spec, and code, with Claude Code agents for spec and code review, shipping via GitLab CI, Helm, and Argo CD to AKS.",
    ],
  },
  {
    date: "Aug 2023 — Jul 2026",
    title: "Senior Software Engineer, Team Lead",
    summary: "Zenith Gulf Security Systems, Dubai.",
    bullets: [
      "Designed the architecture for an AI-driven data processing platform and led R&D into NLP models for real-time sentiment analysis; its Kafka pipelines sustained 10,000+ messages every two minutes.",
      "Delivered ANPR integration for Sharjah Police and Dubai Police: two-way data flow between patrol vehicles and HQ over a private government network, at 5,000+ events per second.",
      "Cut database synchronization from 2–3 minutes to approximately 30 seconds across 1,000+ patrol units with Kafka and primary/replica MySQL.",
      "Led the migration from bare-metal Kubernetes to GKE with the GCP team without service interruption, and integrated Vertex AI and BigQuery for reporting.",
    ],
  },
  {
    date: "Jun 2022 — May 2023",
    title: "Software Engineer",
    summary: "AirRetailer Technologies, Dubai.",
    bullets: [
      "Designed the backend architecture for a B2B travel platform covering airlines, hotels, and ground transport.",
      "Integrated Sabre GDS REST APIs for airline booking behind an API gateway with service discovery.",
    ],
  },
  {
    date: "Jan 2022 — Jun 2022",
    title: "Senior Software Engineer I",
    summary: "MEDZnMORE, Karachi.",
    bullets: [
      "Built a Debezium CDC pipeline streaming all MySQL mutations, from both API and direct queries, into MongoDB for data lineage across warehouses.",
    ],
  },
  {
    date: "Apr 2020 — Dec 2021",
    title: "Software Engineer II",
    summary: "Sibisoft, Karachi.",
    bullets: [
      "Led conversion of a single-tenant club-management ERP to multi-tenant microservices.",
      "Rewrote scheduled jobs for multi-JVM consistency, cutting Tomcat startup time by 50%, and replaced the socket layer with Redis pub/sub for 40% faster notification delivery.",
    ],
  },
  {
    date: "Aug 2018 — Apr 2020",
    title: "Development Consultant",
    summary: "Nucleus Solutions, Karachi.",
    bullets: [
      "Owned AWS production deployments and the DevOps pipeline, including S3 media storage.",
      "Stabilised and refactored the backend architecture, improving development velocity by about 60%.",
    ],
  },
  {
    date: "Ongoing",
    title: "Public AI engineering projects",
    summary: "Clean-room systems with published source.",
    bullets: [
      "An LLM gateway makes rate, cost, schema, policy, webhook, and trace behavior explicit.",
      "A cited research workflow grounds claims in pages and persists approval decisions.",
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
              I&apos;m <span>Meherwer Ali</span>, a Senior Software Engineer and AI Engineering Consultant with 8+ years of experience. I build enterprise AI platforms and AI-integrated software on a distributed-systems foundation, across TypeScript and NestJS, Java and Spring Boot.
            </p>
            <p>
              My current work is AI engineering at Emirates Development Bank: shared AI services for documents, a model catalogue with cost controls, and business products delivered through an AI-assisted, spec-driven workflow where coding agents review specs and code and engineers own the merge.
            </p>
            <p>
              Before that I spent years on event-driven systems, data pipelines, and Kubernetes platforms. That is why I treat AI as one stage in a system that still needs contracts, tests, observability, and a recovery path. I stay hands-on as a technical lead: I mentor engineers, review designs and code, and work with Product and QA from specification to production.
            </p>

            <div className="experience-block">
              <SectionRule>Experience</SectionRule>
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
                <li><span>//</span> Write the spec before the code, whoever or whatever writes the code</li>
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
              <h2><span>/*</span> Education <span>*/</span></h2>
              <p className="sidebar-copy">
                BS Computer Science, National University of Computer and Emerging Sciences (FAST), Karachi, 2014 to 2018.
              </p>
            </section>
            <section>
              <h2><span>/*</span> Boundaries <span>*/</span></h2>
              <p className="sidebar-copy">
                Employers and clients are named as on my CV. Proprietary code, private topology, credentials, and operational or customer data stay out. Figures from employer work are engineering measurements, not business data.
              </p>
            </section>
          </aside>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
