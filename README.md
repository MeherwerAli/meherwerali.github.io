# Meherwer Ali — engineering portfolio

Static TypeScript portfolio for the positioning:

> Senior Software Engineer & AI Engineering Consultant | AI Platforms · AI-Assisted Delivery · Distributed Systems

The site leads with AI engineering work (an enterprise AI platform, an AI-assisted spec-driven delivery workflow, and the product built through it), then distributed systems, infrastructure, and public repositories. Each case study covers the problem, architecture, failure semantics, security boundary, benchmark/evaluation evidence, demo status, decisions, and known limitations.

## Local verification

```bash
npm ci
npm run verify
npm audit --audit-level=high
npm run check:external
```

`next build` produces a static `out/` directory. Pushes to `main` deploy through the GitHub Pages workflow, which can also be run manually. GitHub Pages must use GitHub Actions as its publishing source.

## Evidence posture

- New flagship metrics describe current local validation only.
- Missing releases, recordings, deployments, and GPU results are shown as pending rather than implied.
- Employers and clients are named as on the CV. Figures from employer work are engineering measurements only.
- No proprietary code, credential, private configuration, role title, security finding, or business data is included.
- Generated social card: `public/og.png`; built-in image generation produced a restrained developer-workspace composition with code, architecture, and observability panels.
