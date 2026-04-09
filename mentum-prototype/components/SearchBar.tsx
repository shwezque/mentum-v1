'use client';

import React, { useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import { cn } from '@/utils/cn';

interface SearchBarProps {
  onSearch: (query: string) => void;
  onAIChat?: () => void;
  placeholder?: string;
}

export default function SearchBar({ onSearch, onAIChat, placeholder = "Search experts by name, skill, or company..." }: SearchBarProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = e.target.value;
    setQuery(newQuery);
    onSearch(newQuery);
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      <div className="relative">
        <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 sm:w-5 h-4 sm:h-5" />
        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder={placeholder}
          className="w-full pl-10 sm:pl-12 pr-24 sm:pr-32 py-2.5 sm:py-4 text-sm sm:text-lg border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-800 text-white placeholder-gray-400"
        />
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
          {onAIChat && (
            <button
              type="button"
              onClick={onAIChat}
              className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg flex items-center gap-1 sm:gap-2 hover:shadow-lg transition-all text-xs sm:text-sm font-medium"
            >
              <Sparkles className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
              <span className="hidden sm:inline">AI Chat</span>
              <span className="sm:hidden">AI</span>
            </button>
          )}
        </div>
      </div>
    </form>
  );
}