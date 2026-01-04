'use client';

import { useChat } from '@ai-sdk/react';
import { useState } from 'react';
import { Header } from '@/components/Header';
import { MessageList } from '@/components/MessageList';
import { ChatInput } from '@/components/ChatInput';

export default function Page() {
  const [inputValue, setInputValue] = useState('');

  const {
    messages,
    sendMessage,
    status,
  } = useChat();

  const isLoading = status === 'streaming';

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!inputValue.trim()) return;

    const userMessage = inputValue;

    await sendMessage({
      role: 'user',
      content: userMessage,
    });

    setInputValue('');
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-[#0d1117] transition-colors duration-300">
      <Header />

      <main className="flex-1 flex flex-col">
        <MessageList 
          messages={messages || []}
          isLoading={isLoading}
        />
      </main>

      <ChatInput
        input={inputValue}
        handleInputChange={setInputValue}
        handleSubmit={handleSendMessage}
        isLoading={isLoading}
      />
    </div>
  );
}