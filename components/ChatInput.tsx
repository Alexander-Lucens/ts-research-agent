import { ChangeEvent, FormEvent } from 'react';

interface ChatInputProps {
  input: string;
  handleInputChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: FormEvent) => void;
  isLoading: boolean;
}

export function ChatInput({ input, handleInputChange, handleSubmit, isLoading }: ChatInputProps) {
  return (
    <div className="fixed bottom-0 left-0 w-full z-50 px-4 pb-6 pt-10 bg-gradient-to-t from-white via-white to-transparent dark:from-[#0d1117] dark:via-[#0d1117]">
      <div className="max-w-3xl mx-auto">
        
        <form onSubmit={handleSubmit} className="relative group">
          
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-500 -z-10" />
          
          <input
            className="w-full bg-white dark:bg-[#161b22] text-gray-900 dark:text-gray-100 
                       placeholder-gray-400 dark:placeholder-gray-600 
                       border border-gray-200 dark:border-[#30363d] 
                       rounded-xl pl-4 pr-12 py-4 
                       shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            // ПРИВЯЗКА:
            value={input} 
            onChange={handleInputChange}
            
            placeholder="Ask anything..."
            disabled={isLoading}
            autoFocus
          />
          
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="absolute right-2 top-2 bottom-2 aspect-square flex items-center justify-center 
                       bg-blue-600 hover:bg-blue-700 text-white rounded-lg 
                       disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            )}
          </button>
        </form>
        
        <div className="text-center mt-2 text-[10px] text-gray-400 dark:text-gray-600 font-mono">
          Powered by Gemini & Brave
        </div>
      </div>
    </div>
  );
}