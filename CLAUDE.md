# General Instructions

Quality comes before speed on this project. For design and content decisions, state the trade-offs you weighed.

# SEO & web-quality baseline

This site must meet the 19-item checklist in `D:\Dhruv-Personal\CLAUDE.md` (SSR, sitemap.xml, Search Console, Googlebot unblocked, no stray noindex, no redirect chains, no 404s, canonicals, meta descriptions, one H1 per page, FAQ schema, breadcrumbs, no orphan pages, alt text, WebP, CLS fixed, <2 s load, author bio, tier-1 backlinks). Audit against it before any SEO, performance, or content task and log gaps in `docs/`.

## Explanations and output format (owner rules, 2026-11-13)
Same rules as `~/.claude/CLAUDE.md`; repeated here so they load in every session.
- **Explain in ASD-STE100 (Simplified Technical English), about 80% strict.**
  Short sentences (about 20 words for instructions, 25 for descriptions), one
  topic per sentence, active voice, simple present/past/future tenses, one
  meaning per word, the same term for the same thing each time, no idioms, no
  needless words. The other 20% is latitude: keep necessary technical names
  and product terms when the simplified word would lose accuracy.
- **Create diagrams when the user asks for one.** Draw it as a local file
  (inline SVG in an HTML file, or Mermaid in an HTML file), not as a
  published page.
- **Give written output as HTML, not `.md` or `.txt`.** Reports, plans,
  audits, and other documents made for the user are self-contained
  `.html` files in the repo. Exceptions: files that a tool reads by a fixed
  name or format (`CLAUDE.md`, `MEMORY.md` and memory files, `SKILL.md`,
  `README.md`, MDX site content, existing `.md` files that are only edited).
- **Handover documents are `.md` files only.** Do not write a handover as
  `.html` or in any other format. (owner rule, 2026-11-13)
