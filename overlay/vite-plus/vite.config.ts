import tailwindcss from '@tailwindcss/vite'
import { defineConfig, lazyPlugins } from 'vite-plus'

// Blocks to merge into the scaffold's config: keep everything it already has.
// Only what differs from Vite+ defaults, so upgrades bring new defaults for free
export default defineConfig({
	fmt: {
		useTabs: true,
		singleQuote: true,
		semi: false,
		sortPackageJson: false,
		// Tailwind: sorts classes, the stylesheet makes custom theme tokens known
		sortTailwindcss: { stylesheet: './src/css/index.css' },
	},
	lint: {
		rules: {
			// React: add to the scaffold's rules
			'react/set-state-in-effect': 'error',
		},
	},
	resolve: {
		// `@/…` imports come from "paths" in tsconfig
		tsconfigPaths: true,
	},
	css: {
		// Nesting, prefixes and minification for Vite's default browser target
		transformer: 'lightningcss',
		lightningcss: { drafts: { customMedia: true } },
	},
	// Tailwind: add tailwindcss() to the scaffold's lazyPlugins list (vanilla has none: add this line)
	plugins: lazyPlugins(() => [tailwindcss()]),
})
