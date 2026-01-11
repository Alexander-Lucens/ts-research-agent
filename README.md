# 🔍 TS Research Agent

An intelligent agent for deep internet research powered by AI.

## 🚀 Features

- 💬 **Interactive chat UI** with streaming answers
- 🔎 **Automatic web search** via Brave Search API
- 📖 **Webpage reading** for detailed context
- 🤖 **AI analysis** of gathered data using Google Gemini
- 📊 **Structured reports** with cited sources
- 🎨 **Modern UI** with dark theme support

## 🛠 Technologies

- **Next.js 16** - React фреймворк
- **Vercel AI SDK** - интеграция с AI моделями
- **Google Gemini 2.5 Flash** - языковая модель
- **Brave Search API** - поиск в интернете
- **Cheerio** - парсинг веб-страниц
- **Tailwind CSS 4** - стилизация
- **TypeScript** - типизация

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/Alexander-Lucens/ts-research-agent.git
cd ts-research-agent
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` and add API keys:
```env
GOOGLE_GENERATIVE_AI_API_KEY=your_google_api_key
BRAVE_API_KEY=your_brave_api_key
```

### Getting API keys

**Google AI API Key:**
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy it into `.env.local`

**Brave Search API Key:**
1. Sign up at [Brave Search API](https://brave.com/search/api/)
2. Get a free API key (2,000 requests per month)
3. Add it to `.env.local`

## 🎯 Usage

1. Start the dev server:
```bash
npm run dev
```

2. Open [http://localhost:3000](http://localhost:3000) in your browser

3. Ask a question in chat, for example:
   - "What are the latest AI news?"
   - "Find information about Next.js 16"
   - "What's new in TypeScript 5?"

## 📝 How it works

1. **Receive query** - the user types a question in chat
2. **AI analysis** - Gemini decides whether web search is needed
3. **Search the web** - if needed, perform search via Brave API
4. **Read sources** - AI reads the content of found pages
5. **Analyze and synthesize** - AI processes data and drafts an answer
6. **Display result** - the reply is streamed with cited sources

## 🏗 Project structure

```
ts-research-agent/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts      # API endpoint for chat
│   ├── page.tsx              # Main chat page
│   ├── layout.tsx
│   └── globals.css
├── components/
│   └── ui/                   # UI components (shadcn/ui)
│       ├── button.tsx
│       └── textarea.tsx
├── lib/
│   ├── tools.ts              # AI tools (search, scrape)
│   ├── schemas.ts            # Zod validation schemas
│   └── utils.ts              # Utilities
└── package.json
```

## 🔧 Configuration

### Changing the AI model

In `app/api/chat/route.ts` you can change the model:

```typescript
// Google Gemini
model: google('gemini-2.5-flash')

// Or OpenAI
import { openai } from '@ai-sdk/openai';
model: openai('gpt-4-turbo')
```

### Adjusting the system prompt

Edit the `system` prompt in `app/api/chat/route.ts` to adjust the agent's behavior.


