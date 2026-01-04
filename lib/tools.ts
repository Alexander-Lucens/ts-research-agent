import { tool } from 'ai';
import * as cheerio from 'cheerio';
import { z } from 'zod';
import { scrapeSchema, searchSchema } from './schemas';
import { Url } from 'next/dist/shared/lib/router/router';

/**
 * For more flexability could be changet to list of avalible browsers
 * with format:
 * type class Browser {
 * 	name: string,
 * 	url: string,
 * ...
 * }
 * and could be done the same for AI API as well
 */

export const scrapeTool = tool({
	description: "Read the content of a specific URL. Use this read articles, documentation, or search results.",
	parameters: scrapeSchema,
	// @ts-expect-error - ai library expects execute function signature without explicit typing
	execute: async ({ url }: z.infer<typeof scrapeSchema>) => {
		console.log(`Reading: ${url}`);
		try {
			const response = await fetch(url, {
					headers: {
						'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
				} 
			});

			if (!response.ok) {
				throw new Error(`Failed to fetch: ${ response.statusText }`);
			}

			const html = await response.text();

			const $ = cheerio.load(html);
			$('script, style, nav, footer, header, svg, noscript').remove();

			const content = $('body').text().replace(/\s+/g, ' ').trim();

			return content.substring(0, 20000);
		} catch (e) {
			console.error(`Error scraping ${url}:`, e);
			return `Error reading page: ${e instanceof Error ? e.message : String(e)}`;
		}
	},
});

export const searchTool = tool({
	description: "Search the web for information. Use this to find up-to-date facts, news, or urls to scrape.",
	parameters: searchSchema,
	// @ts-expect-error - ai library expects execute function signature without explicit typing
	execute: async ({ query }) => {
		console.log(`Tools Searching: ${query}`);
		const apiKey = process.env.BRAVE_API_KEY;

		if (!apiKey) {
			return "Error: Provide BRAVE_API_KEY in .env.local";
		}

		try {
			const response = await fetch(`https://api.search.brave.com/res/v1/web/search?q=${encodeURIComponent(query)}&count=5`, {
				headers: {
					'Accept': 'application/json',
					'Accept-Encoding': 'gzip',
					'X-Subscription-Token': apiKey
				}
			});

			if (!response.ok) {
				throw new Error(`Brave API Error:`)
			}

			const data = await response.json();

			const result = data.web?.results?.map((r: { title: string, url: Url, description: string }) =>
				`Title: ${r.title}\nURL: ${r.url}\nDescription: ${r.description}`
			).join('\n---\n');

			return result || "No results found.";
		} catch (e) {
			console.error(`Seacrch error:`, e);
			return `Failed to search: ${e instanceof Error ? e.message : String(e)}`;
		}
	}
});