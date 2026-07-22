import { defineCollection, z } from "astro:content";

const postCollection = defineCollection({
	type: "content",
	schema: z.object({
		title: z.string(),
		description: z.string(),
		dateFormatted: z.string(),
	}),
});

const projectCollection = defineCollection({
	type: "content",
	schema: z.object({
		title: z.string(),
		description: z.string(),
		image: z.string().optional(),
		dateFormatted: z.string().optional(),
		tools: z.array(z.string()).default([]),
		role: z.string().optional(),
		links: z
			.array(
				z.object({
					label: z.string(),
					url: z.string(),
				}),
			)
			.default([]),
		featured: z.boolean().default(true),
		order: z.number().default(0),
	}),
});

export const collections = {
	post: postCollection,
	projects: projectCollection,
};
