import adapter from '@sveltejs/adapter-auto';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			// adapter-auto picks the right adapter for the host (Vercel, Netlify, ...).
			adapter: adapter()
		})
	],
	server: { port: 3003 }
});
