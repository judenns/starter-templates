# Template

[Agent Skill](https://agentskills.io) that scaffolds a Vanilla, React or Astro project (JS/TS) with Oxlint, Oxfmt, Tailwind CSS, Lightning CSS and an `@/` alias, locked to Node LTS and the latest stable pnpm. Needs Node 22.23.4+/24.11+ and pnpm 11+.

```bash
git clone https://github.com/judenns/starter-templates.git ~/Work/starter-templates
ln -s ~/Work/starter-templates ~/.claude/skills/template   # or ~/.agents/skills/template
```

Use: `/template react my-app`, or "Create an Astro site called blog".

Flags: `--no-tailwind` (plain CSS with a reset instead of Tailwind), `--gsap` (installs GSAP), e.g. `/template astro blog --gsap`.

MIT
