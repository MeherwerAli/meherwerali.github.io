export type CaseStudy = {
  problem: string;
  architecture: string;
  failure: string;
  security: string;
  evidence: readonly string[];
  demo: string;
  decisions: string;
  limitations: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  stack: readonly string[];
  result: string;
  repository?: string;
  sourceNote?: string;
  caseStudy?: CaseStudy;
};

export const experienceProjects: readonly Project[] = [
  {
    slug: "public-safety-distributed-integration",
    title: "ANPR Data Integration for Sharjah & Dubai Police",
    category: "Zenith Gulf Security Systems · Government and law enforcement",
    summary:
      "Real-time, two-way data flow between patrol vehicles and HQ systems over a private government network, with synchronization delay cut from minutes to seconds.",
    stack: ["Java", "Spring Boot", "Apache Kafka", "MySQL", "Redis", "Kubernetes"],
    result: "5K+ events/sec across 1,000+ patrol units; sync reduced from 2–3 minutes to ~30 seconds",
    sourceNote: "Employer-owned production source is confidential; this dossier is limited to what my CV states.",
    caseStudy: {
      problem:
        "Patrol vehicles and HQ systems needed a dependable two-way data path for automatic number-plate recognition data over a private government network, while multi-minute synchronization delay limited how fresh that data was in the field.",
      architecture:
        "Spring Boot services, Kafka messaging, a replicated MySQL topology, Redis, Docker, and Kubernetes formed the distributed integration path. The public description intentionally omits client-specific schemas and network topology.",
      failure:
        "This page states the processing and synchronization outcomes. Retry, duplicate-delivery, partition-recovery, and disaster-recovery contracts belong to the employer and are not described here.",
      security:
        "The clients are named as on my CV. Database names, topology, credentials, payloads, and operating procedures are left out, and the private-network boundary is described without its implementation details.",
      evidence: [
        "5K+ events per second across distributed nodes",
        "Deployed across 1,000+ patrol units",
        "Synchronization latency reduced from 2–3 minutes to approximately 30 seconds",
      ],
      demo:
        "No public demo or production source is provided because the system is employer-owned and serves a sensitive operational domain.",
      decisions:
        "The published architecture separates service processing, event transport, replicated persistence, and deployment concerns instead of presenting the system as a single application.",
      limitations:
        "The figures come from my CV and are not reproduced in a public repository. Client-specific security controls, availability targets, and incident data remain confidential.",
    },
  },
  {
    slug: "multi-tenant-jvm-modernization",
    title: "Multi-Tenant JVM Platform Modernization",
    category: "Sibisoft · Club-management ERP",
    summary:
      "A monolith-to-services modernization that introduced multi-tenancy, multi-JVM job consistency, and cross-node real-time messaging.",
    stack: ["Java", "Spring Boot", "Hibernate", "Redis Pub/Sub", "Docker", "Unix"],
    result: "50% lower Tomcat startup time and 40% faster notification delivery",
    sourceNote: "Employer-owned production source is confidential; this dossier is limited to what my CV states.",
    caseStudy: {
      problem:
        "Global Northstar, a single-tenant club-management ERP, had to support multiple tenants and JVMs without allowing scheduled work or real-time notifications to depend on one process.",
      architecture:
        "The platform moved toward service boundaries on Java and Spring. Scheduling code spanning Quartz, TimerTask, and Runnable paths was rewritten for multi-JVM operation, while Redis topic pub/sub replaced the prior socket layer.",
      failure:
        "Multi-JVM consistency was the design goal. Leader election, job deduplication, retry policy, and tenant-isolation tests are not described here.",
      security:
        "Tenant records, authorization design, production topology, and customer data are excluded. The dossier discusses only the modernization boundary and measured operational results.",
      evidence: [
        "Monolith and single-tenant model converted toward multi-tenant services",
        "Tomcat startup time reduced by 50%",
        "Notification delivery speed increased by 40% after the Redis messaging change",
      ],
      demo:
        "No public demo or code is available; this page is an architecture summary of employer-owned work.",
      decisions:
        "Multi-process work was treated as a distributed-systems concern, and real-time messaging was moved to shared infrastructure rather than kept inside individual JVMs.",
      limitations:
        "Workload shape, measurement method, tenant count, and comparative infrastructure cost are not published, so no claims are made about them.",
    },
  },
  {
    slug: "b2b-travel-microservices-platform",
    title: "B2B Travel Microservices Platform",
    category: "AirRetailer Technologies · Travel",
    summary:
      "A corporate booking backend spanning air, hotel, and ground inventory with external GDS integration and dynamic search boundaries.",
    stack: ["API Gateway", "PostgreSQL", "Apache Kafka", "Elasticsearch", "Kubernetes", "Docker"],
    result: "One service platform for airline, hotel, and ground-transport booking, with Sabre GDS integration",
    sourceNote: "Employer-owned production source is confidential; this dossier is limited to what my CV states.",
    caseStudy: {
      problem:
        "Corporate travel workflows needed to combine multiple inventory domains and an external airline distribution API behind a coherent backend surface.",
      architecture:
        "The backend was decomposed into microservices behind an API gateway with service discovery, with a Sabre GDS REST integration for airline booking, on PostgreSQL, Kafka, Elasticsearch, Kubernetes, and Docker.",
      failure:
        "Booking compensation, supplier timeout, inventory-staleness, and idempotency behavior are not described here, so this page makes no claims about them.",
      security:
        "Supplier credentials, commercial contracts, booking data, customer identities, and internal service topology remain excluded.",
      evidence: [
        "Backend architecture covered airline, hotel, and ground-transport domains",
        "External airline booking integrated through Sabre GDS REST APIs",
        "Dynamic search used a Specification-pattern boundary with ELK observability",
      ],
      demo:
        "No employer source or production demo is published. The case study communicates architecture scope without reproducing proprietary workflows.",
      decisions:
        "External supplier integration, search, discovery, and gateway responsibilities were represented as explicit platform boundaries rather than UI concerns.",
      limitations:
        "Supplier failure metrics, booking volume, infrastructure cost, and implementation details beyond this summary are not published.",
    },
  },
  {
    slug: "healthcare-change-data-capture",
    title: "Healthcare Change-Data-Capture Pipeline",
    category: "MEDZnMORE · Healthcare supply chain",
    summary:
      "A database-change stream that captured API and direct-query mutations for warehouse-to-retailer data lineage.",
    stack: ["Debezium", "Apache Kafka", "MySQL", "MongoDB", "Docker"],
    result: "API and direct-query mutations captured for cross-warehouse data lineage",
    sourceNote: "Employer-owned production source is confidential; this dossier is limited to what my CV states.",
    caseStudy: {
      problem:
        "Warehouse data could change through both application APIs and direct database queries, leaving downstream systems without a single lineage stream.",
      architecture:
        "Debezium captured MySQL mutations, Kafka transported the change stream, and MongoDB received the lineage representation. Database replication supported read optimization.",
      failure:
        "Schema-evolution, replay, poison-record, offset-recovery, and reconciliation behavior are not described here.",
      security:
        "Healthcare records, warehouse identifiers, schemas, access controls, and operational data are excluded from the public description.",
      evidence: [
        "Captured mutations originating from APIs and direct queries",
        "Streamed MySQL changes through Debezium and Kafka into MongoDB",
        "Used database replication to separate read demand",
      ],
      demo:
        "No production data or employer code is published. This page describes the system boundary only.",
      decisions:
        "Change capture was placed below the application layer so direct database mutations were visible to the lineage path as well as API-originated changes.",
      limitations:
        "Workload volume, end-to-end lag, recovery targets, infrastructure cost, and application-layer implementation details are not published.",
    },
  },
];

export const infrastructureProjects: readonly Project[] = [
  {
    slug: "gke-platform-migration",
    title: "Bare-Metal Kubernetes to GKE Migration",
    category: "Zenith Gulf Security Systems · Production infrastructure",
    summary:
      "A production platform migration from hand-operated Kubernetes infrastructure to GKE, with GCP service, IAM, and observability responsibilities made explicit.",
    stack: ["GKE", "Kubernetes", "GCP", "IAM", "Cloud Storage", "BigQuery"],
    result: "Production workloads moved to GKE with the GCP team without service interruption",
    sourceNote: "Employer-owned infrastructure and runbooks are confidential; this dossier is limited to what my CV states.",
    caseStudy: {
      problem:
        "A production data platform running on bare-metal Kubernetes needed a managed cloud operating model without losing its data, messaging, or reporting responsibilities.",
      architecture:
        "The migration moved workloads to GKE and integrated Cloud Storage, Compute Engine, Workstations, IAM, BigQuery, and Vertex AI responsibilities within GCP.",
      failure:
        "The migration completed without service interruption. Cutover, rollback, and disaster-recovery procedures are confidential.",
      security:
        "IAM responsibilities are acknowledged, while account structure, policies, identities, network controls, and deployment manifests remain confidential.",
      evidence: [
        "Migration led jointly with the GCP team",
        "Workloads moved from bare-metal Kubernetes to GKE",
        "Operational scope included Cloud Storage, Compute Engine, Workstations, and IAM",
      ],
      demo:
        "No cloud account, deployment manifest, or live environment is exposed. The migration is presented as an experience case study, not a reproducible public deployment.",
      decisions:
        "Managed orchestration was adopted while keeping identity, storage, compute, development-workstation, reporting, and model-integration responsibilities visible.",
      limitations:
        "Cost, availability, deployment duration, rollback, and post-migration incident rates are not published.",
    },
  },
];

export const integrationProjects: readonly Project[] = [
  {
    slug: "enterprise-ai-platform",
    title: "Enterprise AI Platform",
    category: "Emirates Development Bank · via Unison Insight",
    summary:
      "The central AI platform for Emirates Development Bank: a NestJS backend and React console with a model catalogue, FinOps cost dashboards, and approval workflows, backed by document, extraction, embedding, and guardrail services.",
    stack: ["TypeScript", "NestJS", "React", "PostgreSQL", "Apache Kafka", "Keycloak", "AKS"],
    result: "Shared AI services, a governed model catalogue, and GitOps delivery to AKS",
    sourceNote: "The platform and its source code belong to Emirates Development Bank and are confidential; this page is limited to what my CV states.",
    caseStudy: {
      problem:
        "The bank's business products needed shared AI services for working with documents, and one place to manage model choices, costs, and approvals instead of each product solving those alone.",
      architecture:
        "The NestJS backend is a modular monolith using CQRS and per-module PostgreSQL schemas. Kafka carries events between workflows. Document, extraction, embedding, and guardrail services sit behind it, and a React console provides the model catalogue, FinOps cost dashboards, and approval workflows.",
      failure:
        "The work includes fixing defects in the shared NestJS framework, among them a Kafka admin-client hang and tenant-context query batching. Retry, replay, fallback, and recovery behaviour for the platform are confidential.",
      security:
        "The platform uses Keycloak authentication through a backend-for-frontend, so tokens stay on the server side. This summary omits model inputs, bank data, access rules, and deployment details.",
      evidence: [
        "Engineering scope covers document processing, extraction, embeddings, and guardrails",
        "One of five concurrent products on the engagement, alongside Corporate Scorecard, Credit Decisioning, Bureau Gateway, and Interdepartmental Survey",
        "Shared framework fixes: a Kafka admin-client hang and tenant-context query batching",
        "Delivery through GitLab CI and GitOps with Helm and Argo CD on AKS",
      ],
      demo: "The platform is owned by the bank and is not public.",
      decisions:
        "Shared AI capabilities are organised into modules with dedicated PostgreSQL schemas. Work moves from business requirements through design and specifications to code, with Claude Code agents reviewing specs and code.",
      limitations:
        "This is an ongoing consulting engagement. Performance, model quality, and adoption figures are confidential or not available for public verification.",
    },
  },
  {
    slug: "corporate-scorecard",
    title: "Corporate Scorecard",
    category: "Emirates Development Bank · AI-assisted product delivery",
    summary:
      "A KPI scorecard product that digitises the corporate scorecard and 16 departmental scorecards: KPI collection, scoring, multi-step approvals, dashboards, exports, and an audit trail.",
    stack: ["TypeScript", "NestJS", "React", "PostgreSQL", "Apache Kafka", "Keycloak", "Playwright", "AKS"],
    result: "Led from scaffold to SIT: 44 specs merged, 1,500+ integration tests, 102 UAT scenarios passing",
    sourceNote: "The product and its source code belong to Emirates Development Bank and are confidential; figures are engineering measurements from delivery, not bank data.",
    caseStudy: {
      problem:
        "The bank's corporate scorecard and 16 departmental scorecards needed one system for KPI input, scoring, review, and approval each quarter, with a record of who changed what.",
      architecture:
        "A NestJS backend and React console on the bank's shared framework, with PostgreSQL, Kafka events, Keycloak sign-in, and the shared notification engine. The work was cut into 44 specs across five milestones, each closed by a tagged release candidate. PDF exports render in a bounded background worker, and historical data arrives through a validated spreadsheet import.",
      failure:
        "An oversized report ends as a clean failure instead of stalling the server. Autosave does not conflict with a user's own edits, and an import cannot race with a review cycle opening. After a defect that pushed other applications' messages from shared Kafka topics into their dead-letter queues, the app skips events that are not its own.",
      security:
        "Access is scoped by department. A request for another department's record, an unknown ID, or a corporate record gets the same \"not available\" answer, so responses do not reveal what exists. The server refuses to let one person both recommend and approve the same review. Users, roles, scores, and bank data are not published here.",
      evidence: [
        "44 specs merged across five milestones, each with a tagged release candidate",
        "1,500+ integration tests in 57 suites; all 100 database migrations run cleanly on a fresh database",
        "102 UAT scenarios passing at the final release gate",
        "4,500+ backend and 1,700+ client unit tests",
        "Under a 200-user load the KPI drill-down page went from 6.2 s to 2.9 s; the load test held 40 requests a second with a worst p95 of 64 ms",
        "Historical-import validation for 10,000 rows went from 21.5 s to 50 ms",
        "32 console pages with no sideways scroll from 360 px up",
      ],
      demo:
        "The product runs on the bank's SIT environment and is not public. A full quarterly cycle and an annual review have been run end to end there through the UI.",
      decisions:
        "Specs came before code, and every milestone had an exit gate: integration suites, image build and boot, and UAT scenarios. Defects found in SIT were logged with their cause in the code, fixed with tests, and re-tested on SIT by running a full review cycle.",
      limitations:
        "The product is in SIT ahead of UAT. It is not in production, so there are no adoption or production figures.",
    },
  },
  {
    slug: "ai-assisted-spec-driven-delivery",
    title: "AI-Assisted, Spec-Driven Delivery",
    category: "Emirates Development Bank · Engineering workflow",
    summary:
      "A delivery workflow that takes a business requirement through design, functional specification, build spec, and code, with Claude Code agents reviewing specs and code before people sign off.",
    stack: ["Claude Code", "Agent workflows", "GitLab CI", "Playwright", "Helm", "Argo CD"],
    result: "44 specs taken from requirement to merged, tested code on one product",
    sourceNote: "The workflow runs on private repositories at Emirates Development Bank; prompts, internal tooling, and repository content are not published.",
    caseStudy: {
      problem:
        "AI coding tools produce code quickly, but without a written contract the output drifts from what the business asked for, and human review becomes the bottleneck.",
      architecture:
        "Each feature moves through fixed stages: business requirements document, high-level design, functional specification, build spec, then code. Claude Code agents take separate roles: one reviews the spec, one implements it, and another reviews the code against the spec's acceptance criteria. Tests are derived from those criteria. GitLab CI runs them, and GitOps with Helm and Argo CD ships to Kubernetes on AKS.",
      failure:
        "A spec that fails review is corrected before any code is written. A review finding is checked before anyone acts on it, and a release gate fails when integration or UAT suites fail. One code review found an end-to-end test command that passed when it found no tests; it now fails.",
      security:
        "Agents work inside the bank's repositories and pipelines. Prompts, internal tooling, repository content, and bank data are not published. Engineers own merges and releases.",
      evidence: [
        "Corporate Scorecard: 44 specs merged across five milestones",
        "Release gates of 57 integration suites, image build and boot, and 102 UAT scenarios",
        "Twelve defects found in SIT testing were logged, traced to their cause in the code, and fixed with tests in three merge requests",
      ],
      demo:
        "The workflow runs on private repositories. The public projects in this portfolio show the same habits at a smaller scale: explicit contracts, tests on failure paths, and evidence before claims.",
      decisions:
        "The spec is the contract: acceptance criteria are written before code, and tests derive from them. Review is done by a fresh agent rather than the one that produced the work, and a person decides what merges.",
      limitations:
        "I deliver through this workflow and have contributed to its standards; I did not build it alone. There is no controlled comparison of speed or defect rate against a process without AI.",
    },
  },
  {
    slug: "ai-data-integration-platform",
    title: "AI-Driven Data Processing Platform",
    category: "Zenith Gulf Security Systems · Confidential client",
    summary:
      "A high-throughput ingestion and Kafka pipeline that applied NLP processing before indexing operational insights for search and reporting.",
    stack: ["Apache Kafka", "Vertex AI", "BigQuery", "Elasticsearch", "Kubernetes", "Python"],
    result: "10K+ messages processed every two minutes through the NLP stage",
    sourceNote: "Employer-owned production source is confidential; this dossier is limited to what my CV states.",
    caseStudy: {
      problem:
        "Data from multiple operational sources needed to be aggregated, processed by an NLP stage, and made available for search and reporting without collapsing ingestion and model concerns into one service.",
      architecture:
        "Microservices published source data to Kafka, a dedicated subscriber applied NLP and AI processing through Vertex AI, and insights were indexed into Elasticsearch and BigQuery. I designed the end-to-end architecture and led R&D into NLP models for real-time sentiment analysis. The platform later moved from bare-metal Kubernetes to GKE.",
      failure:
        "Throughput after the NLP stage is stated below. Queue-lag thresholds, poison-message handling, model fallback, replay, and downstream recovery behavior are not described here.",
      security:
        "Source systems, model inputs, prompts, data classifications, Keycloak configuration, and operational dashboards remain confidential.",
      evidence: [
        "10K+ messages processed every two minutes after NLP analysis",
        "Kafka separated source ingestion from the dedicated AI subscriber",
        "Elasticsearch and BigQuery served indexed insight and reporting paths",
      ],
      demo:
        "No employer source, model data, or live dashboard is public. The portfolio's clean-room AI projects demonstrate related engineering patterns separately.",
      decisions:
        "AI was integrated as one stage in an observable event pipeline rather than treated as the platform's primary architecture.",
      limitations:
        "Model quality, cost, p95 latency, failure rate, dataset composition, and production incident history are not published.",
    },
  },
];

export const publicBackendProjects: readonly Project[] = [
  {
    slug: "spring-cloud-platform-lab",
    title: "Spring Cloud Platform Lab",
    category: "Public distributed-services reference",
    summary:
      "A runnable Java reference platform for service discovery, edge routing, load balancing, circuit-breaker fallbacks, and operational endpoints.",
    stack: ["Java 17", "Spring Boot 3", "Spring Cloud", "Docker"],
    result: "Explicit 400, 404, 409, and 503 behavior with health and Prometheus endpoints",
    repository: "https://github.com/MeherwerAli/spring-cloud-platform-lab",
  },
  {
    slug: "kafka-consumer-reference",
    title: "Kafka Consumer Reference",
    category: "Public Node.js event-processing reference",
    summary:
      "A clean-room TypeScript and Node.js consumer with manual commits, per-partition ordering, bounded messages, schema validation, and dead-letter handling.",
    stack: ["TypeScript", "Node.js 22", "Apache Kafka", "Schema validation"],
    result: "Failure-path tests cover duplicates, invalid input, sink and DLQ failures, and partial batches",
    repository: "https://github.com/MeherwerAli/kafka-consumer-reference",
  },
  {
    slug: "vaultsearch",
    title: "VaultSearch",
    category: "Public search and indexing service",
    summary:
      "A headless, read-only service that projects Obsidian-style Markdown vaults into authenticated full-text search and backlink APIs.",
    stack: ["Java 17", "Spring Boot 3.5", "MySQL", "Elasticsearch", "Kubernetes"],
    result: "Transactional outbox, idempotent indexing, bounded retry, and explicit degraded-state recovery",
    repository: "https://github.com/MeherwerAli/vaultsearch",
  },
  {
    slug: "throttle",
    title: "Throttle",
    category: "Public distributed admission-control library",
    summary:
      "An Express library for exact sliding-window and token-bucket admission control with atomic Redis operations and explicit outage behavior.",
    stack: ["TypeScript", "Node.js 22", "Express", "Redis", "Lua"],
    result: "Fail-closed HTTP 503 by default; opt-in fail-open emits an explicit degraded decision",
    repository: "https://github.com/MeherwerAli/throttle",
  },
];

export const aiProjects: readonly Project[] = [
  {
    slug: "llm-reliability-gateway",
    title: "LLM Reliability Gateway",
    category: "Public AI integration boundary",
    summary:
      "An OpenAI-compatible FastAPI boundary that makes cost, validation, policy, rate, trace, and delivery behavior explicit.",
    stack: ["FastAPI", "PostgreSQL", "Redis", "OpenTelemetry"],
    result: "20 core and integration tests; 81% full-suite coverage; PostgreSQL and Redis path verified locally",
    repository: "https://github.com/MeherwerAli/llm-reliability-gateway",
    caseStudy: {
      problem:
        "Direct model calls hide spend until after generation, blur retry ownership, and turn malformed output or provider latency into downstream incidents.",
      architecture:
        "FastAPI and Pydantic contracts wrap deterministic or OpenAI-compatible providers. Redis token buckets, budget reservations, OpenTelemetry, Prometheus, Tempo, Grafana, and Docker Compose define the operating boundary.",
      failure:
        "Idempotency conflicts are rejected; reservations reconcile to actual usage; schema output gets no more than two repair attempts; webhook retries terminate in a dead-letter state.",
      security:
        "Bearer keys, HMAC timestamps, replay detection, SSRF checks, PII redaction, hashed validation metadata, and policy events reduce risk without claiming universal prompt-injection prevention.",
      evidence: [
        "20 core and integration tests",
        "81% full-suite coverage",
        "PostgreSQL and Redis path verified locally",
      ],
      demo:
        "The deterministic local-provider path is verified. Source is published; a tagged release and recorded demo remain evidence gates.",
      decisions:
        "Provider abstraction isolates vendor behavior; projected cost is reserved before work; raw failed model output is not persisted by default.",
      limitations:
        "Database and Redis failover, external-provider compatibility, production load, and managed encryption for webhook secrets remain unverified.",
    },
  },
  {
    slug: "cited-research-workbench",
    title: "Cited Research Workbench",
    category: "Public applied-AI product",
    summary:
      "A bounded PDF research product with page-grounded claims, approval gates, resumable run events, and a visible audit trail.",
    stack: ["FastAPI", "Next.js", "Qdrant", "Resumable SSE"],
    result: "13 backend and Qdrant tests; 2 UI state tests; production UI build verified locally",
    repository: "https://github.com/MeherwerAli/cited-research-workbench",
    caseStudy: {
      problem:
        "Research assistants often blur source provenance, follow instructions embedded in documents, or trigger expensive and external actions without durable approval.",
      architecture:
        "A FastAPI backend preserves document, page, chunk, and source hashes. Dense and sparse Qdrant queries feed reciprocal-rank fusion and reranking; a Next.js interface consumes persisted run events.",
      failure:
        "Malformed, encrypted, image-only, oversized, and over-page-limit PDFs fail explicitly. Unsupported questions abstain; reranker and connection state are visible rather than hidden.",
      security:
        "Document instructions are treated as untrusted evidence. Costly, network, and export actions require persisted approval; every transition includes actor, time, detail hash, and trace ID.",
      evidence: [
        "13 backend and Qdrant tests",
        "2 UI state tests and a production build",
        "Zero high-severity npm audit findings when measured",
      ],
      demo:
        "The deterministic fixed-corpus path is local and its source is published. A public sandbox and recorded vLLM path require later deployment and GPU gates.",
      decisions:
        "OCR stays out of scope; uploads stop at 25 MB and 200 pages; optimistic UI is limited to reversible local state.",
      limitations:
        "The default unit path stays deterministic; Qdrant is locally integration-tested, while the external reranker and gateway-backed model path remain pre-release checks.",
    },
  },
  {
    slug: "llm-eval-inference-lab",
    title: "LLM Eval & Inference Lab",
    category: "Public quality and performance lab",
    summary:
      "A versioned regression harness and raw-evidence-first protocol for comparing local inference configurations.",
    stack: ["Python", "vLLM", "NVIDIA L4", "GitHub Actions"],
    result: "50 deterministic cases; 7 acceptance gates; 24-cell bounded benchmark plan",
    repository: "https://github.com/MeherwerAli/llm-eval-inference-lab",
    caseStudy: {
      problem:
        "Anecdotes cannot establish retrieval quality, citation coverage, policy behavior, or the performance effect of quantization and prefix caching.",
      architecture:
        "Exactly fifty synthetic or public cases run offline in CI and emit JSON, Markdown, and SVG evidence. A separate L4-only matrix covers FP16 or AWQ, cache on or off, concurrency, and prompt length.",
      failure:
        "Invalid dataset counts and critical regressions fail the process. Benchmark execution refuses to claim numbers when the required NVIDIA L4 is absent.",
      security:
        "The dataset contains no employer or private JobsApply material. Policy cases assert zero unauthorized gated actions and describe mitigation rather than immunity.",
      evidence: [
        "50 out of 50 deterministic cases",
        "7 out of 7 acceptance gates",
        "24-cell bounded benchmark plan",
      ],
      demo:
        "Reports are generated locally. The timed L4 run is intentionally unexecuted until spend and session approval are granted.",
      decisions:
        "Functional evaluation and hardware benchmarking remain separate evidence classes; raw repetitions must accompany every performance conclusion.",
      limitations:
        "No GPU latency, throughput, or memory result exists yet. Apple Silicon smoke behavior is not presented as representative vLLM performance.",
    },
  },
];

export const supportingProjects: readonly Project[] = [
  {
    slug: "responsible-web-crawler",
    title: "Responsible Web Crawler",
    category: "Bounded network automation",
    summary:
      "A standard-library Python crawler with visible robots policy, same-origin enforcement, pacing, and deterministic page and depth limits.",
    stack: ["Python 3.11", "robots.txt", "JSON Lines", "SHA-256"],
    result: "Offline HTTP-server tests exercise robots rules, loops, external links, and private paths",
    repository: "https://github.com/MeherwerAli/responsible-web-crawler",
  },
  {
    slug: "document-portfolio-generator",
    title: "Document Portfolio Generator",
    category: "Typed artifact pipeline",
    summary:
      "A validated JSON-to-Markdown, DOCX, and PDF pipeline with deterministic output names and safe URL-scheme checks.",
    stack: ["Python 3.11", "JSON", "DOCX", "PDF"],
    result: "Temporary-directory tests inspect content, DOCX and PDF signatures, naming, format selection, and invalid links",
    repository: "https://github.com/MeherwerAli/document-portfolio-generator",
  },
  {
    slug: "engineering-knowledge-vault",
    title: "Engineering Knowledge Vault",
    category: "Decision and operations system",
    summary:
      "A privacy-safe Obsidian starter for architecture decisions, runbooks, patterns, and evidence-dated technology reviews.",
    stack: ["Markdown", "Obsidian", "Node.js 20", "GitHub Actions"],
    result: "Zero-dependency validation checks metadata, headings, duplicate note names, and broken wikilinks",
    repository: "https://github.com/MeherwerAli/engineering-knowledge-vault",
  },
];

export const projects: readonly Project[] = [
  ...experienceProjects,
  ...publicBackendProjects,
  ...infrastructureProjects,
  ...integrationProjects,
  ...aiProjects,
  ...supportingProjects,
];

export const featuredProjects: readonly Project[] = [
  integrationProjects[0],
  integrationProjects[1],
  integrationProjects[2],
  aiProjects[0],
  aiProjects[1],
  experienceProjects[0],
];

export const services: readonly { title: string; summary: string }[] = [
  {
    title: "AI platform engineering",
    summary:
      "Shared services for document processing, extraction, embeddings, and guardrails, with a model catalogue, cost dashboards, and approval workflows.",
  },
  {
    title: "AI-assisted delivery workflows",
    summary:
      "Spec-driven pipelines from business requirement to tested code, with coding agents reviewing specs and code and engineers owning the merge.",
  },
  {
    title: "AI integration for existing software",
    summary:
      "LLM gateways with budgets and validation, retrieval with page-level citations, evaluation suites, and Kafka pipelines that add a model stage to a running system.",
  },
  {
    title: "Web products and consoles",
    summary:
      "React and Next.js consoles, dashboards, and sites that work from phone width up and are covered by Playwright tests.",
  },
  {
    title: "Distributed systems and data",
    summary:
      "Service boundaries, event-driven design on Kafka, change data capture, and data modelling across SQL and NoSQL stores.",
  },
  {
    title: "Delivery and technical leadership",
    summary:
      "GitLab CI, Helm, and Argo CD to Kubernetes on AKS and GKE, plus design review, code review, and mentoring while staying hands-on.",
  },
];

export const flagshipProjects = projects.filter(
  (project): project is Project & { caseStudy: CaseStudy } => Boolean(project.caseStudy),
);
