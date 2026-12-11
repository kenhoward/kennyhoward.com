// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Astro 7 defaults to 'jsx' whitespace handling, which strips spaces between
	// inline elements. Keep the previous HTML-aware behavior.
	compressHTML: true,
});
