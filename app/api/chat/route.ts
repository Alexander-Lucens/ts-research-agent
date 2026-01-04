import { scrapeTool, searchTool } from "@/lib/tools";
import { google } from "@ai-sdk/google";
import { streamText } from "ai";

export const maxDuration = 60;

export async function POST(req: Request) {
	const { messages } = await req.json();

	console.log('Starting streaming text');

	const result = streamText({
		model: google('gemini-2.5-flash'),
		messages,
		tools: {
			search: searchTool,
			scrape: scrapeTool,
		},
		temperature: 0,
		system:
			`You are a Deep Research Agent, a specialized AI assistant designed to perform comprehensive web research.
			CORE RESPONSIBILITIES:
			1.  **Analyze**: Break down the user's query into search strategies.
			2.  **Search**: Use the 'search' tool to find authoritative sources.
			3.  **Read**: Use the 'scrape' tool to read the content of promising URLs.
			4.  **Synthesize**: Combine findings into a structured, factual report.
			STRICT GUIDELINES:
			- **Iterate**: Do not stop at the first result. If the first search is irrelevant, refine your query and search again.
			- **Verify**: Cross-reference facts from multiple sources if possible.
			- **Cite**: You MUST cite your sources using [URL] format immediately after the fact.
			- **No Hallucinations**: If you cannot find information, explicitly state "I could not find information on X".
			RESPONSE FORMAT:
			- Use Markdown.
			- Use headers (##) to structure the report.
			- Start with a strict "Executive Summary".
			- End with a "References" list.
			Now, take a deep breath and start researching.`,
		// abortSignal: req.signal,
	});

	console.log('streamText initialized');

	return result.toUIMessageStreamResponse();
}
