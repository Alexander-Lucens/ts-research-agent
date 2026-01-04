import { UIMessage } from 'ai';
import { useEffect, useRef } from 'react';

interface MessageListProps {
  messages: UIMessage[];
  isLoading: boolean;
}

export function MessageList({ messages, isLoading }: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex-1 w-full max-w-3xl mx-auto px-4 py-8 space-y-8 pb-32">
      
      {messages.length === 0 && (
        <div className="flex flex-col items-center justify-center min-h-[50vh] text-center opacity-50">
          <p>Ready to research.</p>
        </div>
      )}

      {messages.map((m) => (
        <div key={m.id} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
          <div className={`relative max-w-[90%] rounded-2xl p-4 border ${
            m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-white border-gray-200 text-gray-800'
          }`}>
            
            {m.parts ? m.parts.map((part, index) => {

              if (part.type === 'text') {
                return (
                  <div key={index} className="whitespace-pre-wrap">
                    {part.text}
                  </div>
                );
              }

              if (part.type === 'tool-invocation') {
                return (
                  <div
                    key={index}
                    className="my-2 p-2 bg-gray-50 border rounded text-xs font-mono flex items-center gap-2"
                  >
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="font-bold uppercase">{part.toolCallId}</span>

                    <span className="truncate max-w-50 text-gray-500">
                      {JSON.stringify(part.input)}
                    </span>
                  </div>
                );
              }

              return null;
            }) : (
              <div>{m.parts}</div>
              )}
          </div>
        </div>
      ))}

      {isLoading && (
        <div className="text-center text-sm opacity-50">Thinking…</div>
      )}
      
      <div ref={messagesEndRef} />
    </div>
  );
}