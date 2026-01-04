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
        <div className="flex flex-col items-center justify-center min-h-[50vh] text-center space-y-4 opacity-50">
          <div className="w-16 h-16 bg-gray-100 dark:bg-[#161b22] rounded-2xl flex items-center justify-center border border-gray-200 dark:border-[#30363d]">
            <span className="text-3xl">🕵️‍♂️</span>
          </div>
          <p className="text-gray-500 dark:text-gray-400 font-mono text-sm">
            Ready to research. Waiting for instructions...
          </p>
        </div>
      )}

      {messages.map((m) => (
        <div key={m.id} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
          
          <span className="text-[10px] font-mono text-gray-400 mb-2 px-1">
            {m.role === 'user' ? 'YOU' : 'AGENT'}
          </span>

          <div className={`relative max-w-[90%] rounded-2xl p-4 shadow-sm border ${
            m.role === 'user' 
              ? 'bg-blue-600 text-white border-blue-500' 
              : 'bg-white dark:bg-[#161b22] dark:text-gray-200 border-gray-200 dark:border-[#30363d]'
          }`}>
            
            {m.toolInvocations && m.toolInvocations.length > 0 && (
              <div className="mb-4 space-y-2">
                {m.toolInvocations.map((tool) => {
                  const isDone = 'result' in tool;
                  const toolName = tool.toolName === 'search' ? 'Search' : 'Scrape';
                  
                  return (
                    <div key={tool.toolCallId} className="group flex items-center gap-2 text-xs font-mono p-2 rounded-md bg-gray-50 dark:bg-[#0d1117] border border-gray-100 dark:border-[#30363d]">
                      <div className={`w-2 h-2 rounded-full ${isDone ? 'bg-green-500' : 'bg-yellow-500 animate-pulse'}`} />
                      <span className="font-bold text-gray-500 dark:text-gray-400 uppercase">{toolName}:</span>
                      <span className="truncate max-w-[180px] text-gray-600 dark:text-gray-300">
                        {JSON.stringify(tool.args)}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="prose prose-sm max-w-none text-gray-800 dark:text-gray-300 dark:prose-invert leading-relaxed">
              {m.content}
            </div>

          </div>
        </div>
      ))}
      
      {isLoading && messages.length > 0 && messages[messages.length - 1].role === 'user' && (
        <div className="flex items-center gap-2 text-gray-400 text-xs font-mono ml-2">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" />
          <span>Thinking...</span>
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  );
}