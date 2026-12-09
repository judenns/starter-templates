---
name: template
description: Scaffold a new frontend project (vanilla, React or Astro, in JavaScript or TypeScript) with the official create command, then apply Oxlint rules, an Oxfmt format config, Tailwind CSS, an `@/` alias and Lightning CSS on top, plus GSAP on request. Use when asked to start, create, scaffold, bootstrap or set up a new web project, app, site, boilerplate or project template.
license: MIT
compatibility: Needs a shell, Node.js 22.23.4+ or 24.11+ (any newer major is fine), pnpm and network access.
argument-hint: '[vanilla|react|astro] [js|ts] [project-name] [--no-tailwind] [--gsap]'
allowed-tools: Bash(pnpm *) Bash(node -v) Bash(rm -r src/assets src/App.css src/index.css public/icons.svg) Bash(rm -r src/assets src/counter.ts src/style.css public/icons.svg) Bash(rm -r src/assets src/counter.js src/style.css public/icons.svg) Bash(rm astro.config.mjs) Read Edit Write
---

Scaffold with the official create command, then copy CSS, config and a minimal skeleton from `overlay/` (relative to this file's folder). Scaffold supplies all other project files.
Permissions: one shell command per call (no `&&`, pipes, heredocs, variables). The skill folder is outside the project: never ls/cp/cat it; copy an overlay file by reading it and writing it to the target (Write creates missing folders, no mkdir). Change project files with file edits.

## 1. Inputs
template (vanilla | react | astro) and name (project dir) required: ask if missing. lang ts | js, default ts; astro ignores it. Dir exists: stop. Needs `node -v` 22.23.4+ or 24.11+ (newer majors fine) and pnpm.
Flags: Tailwind CSS v4 is on by default, `--no-tailwind` (or "without Tailwind", "plain CSS") turns it off. `--gsap` (or "with GSAP") adds GSAP.

## 2. Scaffold
```sh
# vanilla ts
pnpm create vite-plus vite --no-interactive --no-agent --no-editor --no-hooks --no-git -- <name> --template vanilla-ts
# react ts
pnpm create vite-plus vite --no-interactive --no-agent --no-editor --no-hooks --no-git -- <name> --template react-ts
# react js
pnpm create vite-plus vite --no-interactive --no-agent --no-editor --no-hooks --no-git -- <name> --template react
# vanilla js (plain Vite)
pnpm create vite <name> --template vanilla --no-interactive --no-immediate
# astro (plain: Vite+ breaks it)
pnpm create astro <name> --template minimal --no-install --no-git --yes --no-ai --skip-houston
```
Then `cd <name>`. Lock versions before any `pnpm add`: in package.json `devEngines`, set `packageManager` `{ "name": "pnpm", "version": "<pnpm -v>", "onFail": "download" }` (Vite+ scaffolds already write it: keep theirs) and `runtime` `{ "name": "node", "version": "<node -v, no v>", "onFail": "download" }`. Exact versions; pnpm downloads them when missing and records them in pnpm-lock.yaml. Odd Node major (not LTS): pin it anyway, warn in the report.
No separate install: Vite+ scaffolds install dependencies, and on plain variants (vanilla js, astro) the `pnpm add` steps below install everything.
Other frameworks: see "Other frameworks" below.

## 3. Apply
All variants:
- CSS, into the css dir (see variant). Tailwind: copy `overlay/css/global.css`, and `overlay/css/index.tailwind.css` as `index.css`. `--no-tailwind`: copy `overlay/css/reset.css`, `global.css`, `index.css`.
- Tailwind: `pnpm add tailwindcss @tailwindcss/vite`.
- .gitignore: write `overlay/gitignore` as `.gitignore`, replacing the scaffold's (it holds the full list).
- package.json: add scripts, keep the scaffold's own. `--deny-warnings`: a lint warning fails `check`.
  script | Vite+ | plain
  --- | --- | ---
  lint | vp lint | oxlint
  lint:fix | vp lint --fix | oxlint --fix
  format | vp fmt | oxfmt
  check | vp check --deny-warnings | oxfmt --check && oxlint --deny-warnings

Skeleton (all but astro): replace the scaffold's demo, then delete its demo files. Each entry file imports `./css/index.css` first. Copy (overlay → project):
  variant | copy | then run
  --- | --- | ---
  vanilla ts | `vanilla-ts/main.ts` → `src/main.ts`, `vanilla-ts/hello.ts` → `src/components/hello.ts` | `rm -r src/assets src/counter.ts src/style.css public/icons.svg`
  vanilla js | `vanilla-js/main.js` → `src/main.js`, `vanilla-js/hello.js` → `src/components/hello.js` | `rm -r src/assets src/counter.js src/style.css public/icons.svg`
  react ts | `react-ts/main.tsx` → `src/main.tsx`, `react-ts/App.tsx` → `src/App.tsx`, `react-ts/Hello.tsx` → `src/components/Hello.tsx` | `rm -r src/assets src/App.css src/index.css public/icons.svg`
  react js | `react-js/main.jsx` → `src/main.jsx`, `react-js/App.jsx` → `src/App.jsx`, `react-js/Hello.jsx` → `src/components/Hello.jsx` | `rm -r src/assets src/App.css src/index.css public/icons.svg`
A file in `then run` already missing: drop it from the command.

vanilla ts / react ts / react js (Vite+):
- Merge `overlay/vite-plus/vite.config.ts` into the scaffold's vite.config: `fmt` replaces its empty `fmt: {}`, add `css`, keep everything else. `resolve` only for TS.
- Lint: keep the scaffold's `lint` block. React only: add the overlay's `react/set-state-in-effect` to its `lint.rules`. Vanilla: add nothing.
- Tailwind: import `tailwindcss` from `@tailwindcss/vite` and add `tailwindcss()` to the scaffold's `lazyPlugins(() => [...])` list (react: after `react()`). Vanilla has no `plugins`: add the overlay's `plugins` line and import `lazyPlugins`. `--no-tailwind`: skip this and leave `sortTailwindcss` out of `fmt`.
- TS: add `"paths": { "@/*": ["./src/*"] }` to compilerOptions in tsconfig.json (vanilla) or tsconfig.app.json (react).
- css dir `src/css`.

vanilla js:
- Copy `overlay/vanilla-js/vite.config.js` to `vite.config.js`, `overlay/vanilla-js/oxfmtrc.json` to `.oxfmtrc.json`, `overlay/oxlintrc.json` to `.oxlintrc.json`.
- `--no-tailwind`: in vite.config.js remove the `@tailwindcss/vite` import and the `plugins` line; in `.oxfmtrc.json` remove `sortTailwindcss`.
- `pnpm add -D oxlint oxfmt`
- css dir `src/css`.

astro:
- Config must be TypeScript (`astro.config.ts`, as the Astro docs use): copy `overlay/astro/astro.config.ts` to `astro.config.ts`, then `rm astro.config.mjs` (the scaffold's, empty). Never leave an `.mjs` config.
- Copy `overlay/astro/oxfmtrc.json` to `.oxfmtrc.json`, `overlay/oxlintrc.json` to `.oxlintrc.json`.
- `--no-tailwind`: in astro.config.ts remove the `@tailwindcss/vite` import and the `plugins` line; in `.oxfmtrc.json` remove `sortTailwindcss`.
- `pnpm add -D oxlint oxfmt @astrojs/compiler-rs @astrojs/check typescript@^6` (compiler-rs: oxfmt formats .astro with it. TS 6: `astro check` refuses 7).
- Set script `"build": "astro check && astro build"`.
- tsconfig.json: add `"compilerOptions": { "paths": { "@/*": ["./src/*"] } }`.
- css dir `src/styles`. Import `import '@/styles/index.css'` in src/pages/index.astro frontmatter.

`--gsap` (after the steps above):
- react: `pnpm add gsap @gsap/react`. Others: `pnpm add gsap`.
- Packages only: no config change, no demo code.

README (last, once package.json is final): write `overlay/README.md` as `README.md`, replacing the scaffold's (vanilla js has none). Fill in:
- `{name}`: project name.
- `{stack}`: one line, framework + language, build tool, then Tailwind/GSAP if added. E.g. `React + TypeScript, Vite+, Tailwind CSS v4, GSAP`, `Astro, Tailwind CSS v4`.
- `{dependencies}`: every package in package.json `dependencies` then `devDependencies`, one line each, `` - `name`: what it does `` in a few words, no versions.
Nothing else: no badges, no structure tree, no links.

## 4. Verify
`pnpm install && pnpm format && pnpm build && pnpm run check` (run as separate commands). On failure fix cause, rerun all. Never report success while a step fails. Don't `git init` or commit.

## 5. Report
Confirm: locked Node and pnpm versions (`devEngines`), format config (tabs, single quotes, no semicolons, sortPackageJson false), lint (scaffold's block + the React rule, or `.oxlintrc.json` on plain variants; `check` denies warnings), Tailwind on or off, GSAP if added, Lightning CSS, `@/*` paths (TS + astro), skeleton in place of the demo, index.css imported first, the 4 scripts, README listing the dependencies, verify passed. Next steps: `cd <name>`, `pnpm dev`.

## Other frameworks
Before scaffolding, read the framework's official docs (Context7 if available, else its docs site) for: create command + non-interactive flags, where CSS/Vite config goes, built-in path alias, type check script.
- Scaffold via `pnpm create vite-plus <shorthand|create-pkg> --no-interactive --no-agent --no-editor --no-hooks --no-git -- <name> <template options>` (shorthands: `pnpm create vite-plus --list`). Vite templates (vue-ts, svelte-ts, solid-ts, ...) use the `vite` shorthand and follow the react ts row.
- Skip the Skeleton step: keep the framework's own starter files.
- Priority: official docs/conventions > compatibility > this overlay. Never force overlay setup. Apply an item only where docs confirm it fits; unsure: skip it, tell the user.
- Keep framework conventions: its own alias (`~`, `#lib`, existing `@`) instead of adding `@/`; its own config file for CSS/Vite options; global CSS where docs say (root layout, `css: []`, linked stylesheet, ...).
- Tailwind: prefer the framework's own way to add it (create flag, `add` command, documented plugin) over the Vite plugin step above. Template already ships Tailwind: keep its setup, import `global.css` with `layer(base)` after its Tailwind import, point `sortTailwindcss.stylesheet` at its stylesheet.
- Lint: keep the scaffold's lint setup. The React rule applies to any React-based framework; add no other rule.
- Existing check/typecheck script: combine instead of replacing (e.g. `vp check && svelte-check ...`). Generated types needed first: run the generator before `vp check` (e.g. `react-router typegen && vp check && tsc`).
- Generated files (e.g. TanStack `src/routeTree.gen.ts`): add to `fmt.ignorePatterns`.
- Non-Vite frameworks (Next): Vite+ config only drives fmt/lint; enable Lightning CSS only via a documented option, else skip (Next+Turbopack already uses it).
- `ERR_PNPM_IGNORED_BUILDS` on install (e.g. Nuxt, esbuild): add the named packages under `allowBuilds:` in pnpm-workspace.yaml (`<pkg>: true`), rerun.
- Same verify line and report checklist; mark items skipped on purpose and why.

## Extras
Anything else asked for (e.g. "react with a router"): finish + verify base first, add the extra per its official docs, rerun verify.

## Rules
- Configure only what differs from tool defaults.
- Format (oxfmt/`fmt`): `useTabs: true`, `singleQuote: true`, `semi: false`, `sortPackageJson: false`; keep the default `printWidth` (100). With Tailwind also `sortTailwindcss` with `stylesheet` pointing at index.css. Same values in every variant (Vite+ `fmt` block, `.oxfmtrc.json`). Generated files go in `ignorePatterns`.
- Lint (oxlint/`lint`): the scaffold's rules and type-aware options stay as they are. Only addition: `react/set-state-in-effect` for React. Never set `plugins` in `.oxlintrc.json` unless a rule needs one: it replaces oxlint's default plugin set.
- Versions come from scaffold or `pnpm add`. No pins unless a step says so. Node and pnpm are locked to the versions running the skill (`devEngines`), never typed by hand.
- CSS via Lightning CSS only. No PostCSS, Autoprefixer, browserslist.
