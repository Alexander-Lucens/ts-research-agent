import { z } from 'zod';

export const searchSchema = z.object({
	query: z.string()
		.min(1, "Query cannot be empty")
		.describe("The search query to find information on the web. Be specific."),
});

export const scrapeSchema = z.object({
	url: z.string()
		.url("Must be a valid URL")
		.describe("The specific URL to read content from."),
});

export type SearchInput = z.infer<typeof searchSchema>;
export type ScrapeInput = z.infer<typeof scrapeSchema>;
