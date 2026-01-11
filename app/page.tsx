"use client";

import { useChat } from "ai/react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, SendIcon } from "lucide-react";
import { useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import AuthForm from "@/components/AuthForm";

export default function Home() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: "/api/chat",
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex min-h-screen flex-col bg-linear-to-br from-zinc-50 to-zinc-100 dark:from-zinc-950 dark:to-black">
      
      <Header title="Research Agent">
        <AuthForm />
      </Header>
      {/* Chat Messages */}
      <div className="container mx-auto flex flex-1 flex-col overflow-hidden px-4">
        <div className="flex-1 overflow-y-auto py-8">
          {messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <div>
                <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
                  Welcome in Research Agent
                </h2>
                <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                  Ask me anything, and I will research the web for you!
                </p>
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={
                    message.role === "user"
                      ? "flex justify-end"
                      : "flex justify-start"
                  }
                >
                  <div
                    className={
                      message.role === "user"
                        ? "max-w-[80%] rounded-2xl bg-blue-600 px-4 py-3 text-white"
                        : "max-w-[90%] rounded-2xl bg-white px-4 py-3 shadow-sm dark:bg-zinc-800 dark:text-zinc-50"
                    }
                  >
                    {message.role === "user" ? (
                      <p className="whitespace-pre-wrap">{message.content}</p>
                    ) : (
                      <div className="prose prose-zinc dark:prose-invert max-w-none prose-headings:font-semibold prose-p:leading-relaxed prose-pre:bg-zinc-900 prose-pre:text-zinc-50">
                        <ReactMarkdown>{message.content}</ReactMarkdown>
                      </div>
                    )}
                    
                    {message.toolInvocations && message.toolInvocations.length > 0 && (
                      <div className="mt-3 space-y-2 border-t border-zinc-200 pt-3 dark:border-zinc-700">
                        {message.toolInvocations.map((tool, idx) => (
                          <div key={idx} className="text-xs text-zinc-600 dark:text-zinc-400">
                            {tool.toolName === "search" && (
                              <div className="flex items-center gap-2">
                                <Loader2 className="h-3 w-3 animate-spin" />
                                <span>Searching: {tool.args.query}</span>
                              </div>
                            )}
                            {tool.toolName === "scrape" && (
                              <div className="flex items-center gap-2">
                                <Loader2 className="h-3 w-3 animate-spin" />
                                <span>Reading: {tool.args.url}</span>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl bg-white px-4 py-3 shadow-sm dark:bg-zinc-800">
                    <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
        
        <ChatInput
          input={input}
          handleInputChange={handleInputChange}
          handleSubmit={handleSubmit}
          isLoading={isLoading}
        />
        
      </div>
    </div>
  );
}


function Header({ title, children}: { title: string, children?: React.ReactNode }) {
  return (
      <header className="border-b border-zinc-200 bg-white/80 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/80">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
              {title}
            </h1>
          </div>
          {children}
        </div>
      </header>
  );
}

function ChatInput({input, handleInputChange, handleSubmit, isLoading}: {
  input: string;
  handleInputChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  isLoading: boolean;
}) {
  return (
    <div className="border-t border-zinc-200 bg-white/80 py-4 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/80">
      <form onSubmit={handleSubmit} className="mx-auto flex max-w-3xl gap-2 px-4">
        <Textarea
          value={input}
          onChange={handleInputChange}
          placeholder="Ask a question..."
          className="min-h-15 flex-1 resize-none"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              const formEvent = new Event('submit', { bubbles: true, cancelable: true });
              handleSubmit(formEvent as unknown as React.FormEvent<HTMLFormElement>);
            }
          }}
          disabled={isLoading}
        />
        <Button
          type="submit"
          size="icon"
          disabled={isLoading || !input.trim()}
          className="h-10 w-10 rounded-full m-auto"
        >
          {isLoading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <SendIcon className="h-5 w-5" />
          )}
        </Button>
      </form>
    </div>
  );
}