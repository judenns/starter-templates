Notes for agents working ON this repo. To create a project, follow SKILL.md.

Repo = Agent Skill (agentskills.io/specification) named `template`; root is the skill folder, symlinked as `~/.claude/skills/template` or `~/.agents/skills/template` (link name must equal `name`).
Skill runs `pnpm create vite-plus ...` then applies `overlay/`. Exceptions: vanilla js (`pnpm create vite`) and astro (`pnpm create astro`; Vite+ breaks it) skip Vite+, oxlint/oxfmt added directly. Scaffold supplies all project files; repo ships config only.

Layout:
- SKILL.md: workflow the agent follows. Frontmatter `name` must stay `template`.
- overlay/vite-plus/vite.config.ts: blocks merged into scaffold's Vite+ config (fmt, lint rule, resolve, css, Tailwind plugin).
- overlay/vanilla-js/, overlay/astro/: copied as-is (oxfmtrc.json -> .oxfmtrc.json; astro.config.ts replaces the scaffold's empty astro.config.mjs). Both ship with Tailwind on; `--no-tailwind` removes those lines after the copy.
- overlay/oxlintrc.json: -> .oxlintrc.json on plain variants (vanilla js, astro). Schema + empty `rules`: gives editors a project marker and rules a home.
- overlay/vanilla-ts/, overlay/vanilla-js/ (main + hello), overlay/react-ts/, overlay/react-js/ (main, App, Hello): minimal skeleton that replaces each Vite scaffold's demo (counter, demo CSS, assets, public/icons.svg are deleted). Not an app. TS skeletons import with `@/` so a build proves the alias, JS ones use relative paths (no alias there). Astro's scaffold is already minimal.
- overlay/css/: global.css, plus index.tailwind.css (-> index.css, default: Tailwind + global.css in @layer base) or reset.css + index.css (`--no-tailwind`: both into @layer base).
- overlay/gitignore: replaces the project .gitignore (no dot so it doesn't apply here). Full list: covers what the Vite and Astro scaffolds ignore plus env, coverage, .claude/. Keep it a superset of both when scaffolds change.
- overlay/README.md: replaces the project README. Placeholders `{name}`, `{stack}`, `{dependencies}` filled from the final package.json. Keep it minimal.
- commands/template.md: /template command for OpenCode.
- README.md: minimal, human-facing.

Rules:
- SKILL.md agent-neutral: plain shell + file edits, no agent-specific tool names. Frontmatter: Agent Skills fields (name, description, license, compatibility, allowed-tools). allowed-tools pre-approves everything the skill runs (pnpm, node -v, file read/edit/write). Overlay files are copied by read + write, never shell cp: the skill folder is outside the project, so shell access to it prompts. User ask rules (e.g. `Bash(pnpm add:*)`) override allowed-tools. Extra fields (argument-hint) fine.
- SKILL.md < 500 lines; long material goes in a file referenced by relative path.
- SKILL.md/AGENTS.md are for LLMs: terse, no decorative formatting.
- Configure only what differs from tool defaults. Don't repeat what the scaffold sets (vp scripts, type-aware lint, Vite+ catalog/overrides).
- Format rules (oxfmt) must stay identical across overlay/vite-plus/vite.config.ts (`fmt`), overlay/vanilla-js/oxfmtrc.json and overlay/astro/oxfmtrc.json: tabs, single quotes, `semi: false`, `sortPackageJson: false`, `sortTailwindcss.stylesheet` = the variant's index.css. Width 100 is the default, don't set it. Change one, change all (astro adds only its `astro` block).
- Lint: the Vite+ scaffold already sets plugins, the base React rules, the vite-plus rule and type-aware options. The overlay adds one rule, `react/set-state-in-effect` (React variants). Plain variants run oxlint's defaults: no `plugins` key (it replaces the default set), no type-aware lint on astro (`astro check` covers types, and it needs TS 7 tooling next to astro's TS 6).
- `check` runs with `--deny-warnings` (oxlint's default rules are all warnings, so without it a warning never fails check). Skeleton files must lint clean.
- Tailwind v4 is the default (`@tailwindcss/vite`, in `lazyPlugins` on Vite+), `--no-tailwind` opts out. Preflight replaces reset.css. `--gsap` only installs packages (`gsap`, plus `@gsap/react` for react).
- Node and pnpm locked per project: package.json `devEngines.runtime` (node) and `devEngines.packageManager` (pnpm), exact versions read from `node -v` / `pnpm -v` at scaffold time, `onFail: download`. Vite+ scaffolds already write `packageManager`; plain variants need both.
- No hand-pinned versions. Only exception: `typescript@^6` for Astro (`astro check` refuses TS 7; create-vite pins 6 too). Remove once astro check supports 7 or Astro replaces it.
- CSS via Vite's built-in Lightning CSS (`css.transformer: 'lightningcss'`, `drafts.customMedia`). No PostCSS, no browserslist.
- Shipped code style: tabs, width 100, single quotes, no semicolons.

Adding a template: add its `pnpm create vite-plus <template> ... -- <options>` command to SKILL.md section 2, a row to the section 3 table, and any template-specific step to section 3.

Verifying a change: in a temp dir, run the skill for vanilla ts, vanilla js, react ts, react js, astro, plus one `--no-tailwind` and one `--gsap` run. Each must pass `pnpm install && pnpm format && pnpm build && pnpm run check`, reset CSS present in build output (Preflight, or reset.css with `--no-tailwind`), `@/` import resolving (TS variants + astro), no scaffold demo file left (counter, style.css, App.css, src/assets), .gitignore = overlay/gitignore, `devEngines` locks node + pnpm (pnpm-lock.yaml has `node@runtime:` and `packageManagerDependencies`), README lists every package.json dependency. Upstream scaffolds drift: re-run after changing the skill and whenever a create command's output changes.
