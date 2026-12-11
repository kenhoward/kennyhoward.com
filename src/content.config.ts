import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

export const collections = {
	work: defineCollection({
		// Load Markdown files in the src/content/work directory.
		loader: glob({ base: './src/content/work', pattern: '**/*.md', }),
		schema: z.object({
			title: z.string(),
			description: z.string(),
			publishDate: z.coerce.date(),
			tags: z.array(z.string()),
			img: z.string(),
			img_alt: z.string().optional(),
			showcasePriority: z.number(),
			websiteUrl: z.string().optional(),
			githubUrl: z.string().optional(),
			contractWork: z.boolean().optional(),
			currentWork: z.boolean().optional(),
			portraitImg: z.boolean().optional(),
		}),
	}),
};
