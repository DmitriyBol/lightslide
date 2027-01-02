import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

const rootDir = import.meta.dirname;

// Resolve 'lightslide' directly to the package source — no build step needed.
export default defineConfig({
	plugins: [react()],
	resolve: {
		// The library is aliased to ../src (source below), so its own `import 'react'` resolves
		// from the repo root while the app resolves from playground/node_modules — two React
		// copies, and hooks crash at runtime ("Cannot read properties of null (reading
		// 'useRef')"). Dedupe forces a single React / react-dom instance across both.
		dedupe: ['react', 'react-dom'],
		// Order matters: the more specific subpath alias must come first, otherwise the bare
		// `lightslide` alias would swallow `lightslide/a11y` and mis-resolve it.
		alias: [
			{
				find: 'lightslide/a11y',
				replacement: path.resolve(rootDir, '../src/modules/a11y/index.ts'),
			},
			{
				find: 'lightslide/navigation',
				replacement: path.resolve(rootDir, '../src/modules/Navigation/index.ts'),
			},
			{
				find: 'lightslide/pagination',
				replacement: path.resolve(rootDir, '../src/modules/Pagination/index.ts'),
			},
			{
				find: 'lightslide/flow',
				replacement: path.resolve(rootDir, '../src/modules/flow/index.ts'),
			},
			{
				find: 'lightslide/wheel',
				replacement: path.resolve(rootDir, '../src/modules/wheel/index.ts'),
			},
			{
				find: 'lightslide/free',
				replacement: path.resolve(rootDir, '../src/modules/free/index.ts'),
			},
			{
				find: 'lightslide/autoplay',
				replacement: path.resolve(rootDir, '../src/modules/autoplay/index.ts'),
			},
			{
				find: 'lightslide/analytics',
				replacement: path.resolve(
					rootDir,
					'../src/modules/analytics/index.ts',
				),
			},
			{
				find: 'lightslide/breakpoints',
				replacement: path.resolve(
					rootDir,
					'../src/modules/breakpoints/index.ts',
				),
			},
			{
				find: 'lightslide/autoheight',
				replacement: path.resolve(
					rootDir,
					'../src/modules/autoHeight/index.ts',
				),
			},
			{
				find: 'lightslide/fade',
				replacement: path.resolve(rootDir, '../src/modules/fade/index.ts'),
			},
			{
				find: 'lightslide',
				replacement: path.resolve(rootDir, '../src/index.ts'),
			},
		],
	},
});
