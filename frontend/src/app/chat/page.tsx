"use client"
import { useState } from "react";

import { Button } from "@/components/ui/button";

export default function ChatPage() {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<{role: string, content: string}[]>([
    {role: "assistant", content: "Hello! I am DocuMind AI. Ask me anything about your uploaded documents."}
  ]);

  const handleSend = () => {
    if (!query.trim()) return;
    setMessages([...messages, {role: "user", content: query}]);
    setQuery("");
    // TODO: Call backend API
  };

  return (
    <div className="flex h-screen bg-gray-950 text-white">
      {/* Sidebar */}
      <div className="w-64 border-r border-gray-800 p-4 flex flex-col">
        <h2 className="text-lg font-bold mb-6">DocuMind Chat</h2>
        <div className="flex-1">
          {/* Chat history list */}
        </div>
        <div className="mt-auto flex items-center justify-between border-t border-gray-800 pt-4">
        </div>
      </div>
      
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        <div className="flex-1 p-8 overflow-y-auto space-y-6">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-2xl p-4 rounded-xl ${m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-100'}`}>
                {m.content}
              </div>
            </div>
          ))}
        </div>
        
        {/* Input Area */}
        <div className="p-4 border-t border-gray-800 bg-gray-900">
          <div className="max-w-4xl mx-auto flex gap-2">
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask a question about your documents..." 
              className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Button onClick={handleSend} className="bg-blue-600 hover:bg-blue-700">
              Send
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
