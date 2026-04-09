'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, X, Sparkles, User } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Expert } from '@/types';
import ExpertCard from './ExpertCard';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
  experts?: Expert[];
}

interface AIChatProps {
  isOpen: boolean;
  onClose: () => void;
  experts: Expert[];
  isAuthenticated: boolean;
  onReachOut?: (expertId: string) => void;
}

export default function AIChat({ isOpen, onClose, experts, isAuthenticated, onReachOut }: AIChatProps) {
  const isMountedRef = useRef(true);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: "Hi! I'm MentumBot. I can help you find the perfect expert advisor. Try asking me something like:\n\n• \"I need a crypto economist with 7+ years experience\"\n• \"Show me product managers who worked at FAANG\"\n• \"Find me startup advisors in Southeast Asia\"\n\nWhat kind of expert are you looking for?",
      sender: 'assistant',
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    return () => {
      isMountedRef.current = false;
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const processQuery = (query: string): Expert[] => {
    const queryLower = query.toLowerCase();
    let filtered = [...experts];

    // Keywords for crypto/blockchain
    if (queryLower.includes('crypto') || queryLower.includes('blockchain') || queryLower.includes('defi')) {
      filtered = filtered.filter(e => 
        e.expertiseTags.some(tag => 
          tag.toLowerCase().includes('crypto') || 
          tag.toLowerCase().includes('blockchain') ||
          tag.toLowerCase().includes('defi')
        )
      );
    }

    // Years of experience
    const yearsMatch = query.match(/(\d+)\+?\s*years?/i);
    if (yearsMatch) {
      const years = parseInt(yearsMatch[1]);
      filtered = filtered.filter(e => e.yearsOfExperience >= years);
    }

    // Region matching
    if (queryLower.includes('southeast asia') || queryLower.includes('asia')) {
      filtered = filtered.filter(e => 
        e.region.toLowerCase().includes('singapore') ||
        e.region.toLowerCase().includes('asia')
      );
    }

    // Company matching
    if (queryLower.includes('faang') || queryLower.includes('google') || queryLower.includes('meta')) {
      filtered = filtered.filter(e => 
        e.company.toLowerCase().includes('google') ||
        e.company.toLowerCase().includes('meta') ||
        e.company.toLowerCase().includes('stripe') ||
        e.badges.some(b => b.label.toLowerCase().includes('google') || b.label.toLowerCase().includes('meta'))
      );
    }

    // Role matching
    if (queryLower.includes('product manager') || queryLower.includes('pm')) {
      filtered = filtered.filter(e => 
        e.jobTitle.toLowerCase().includes('product')
      );
    }

    if (queryLower.includes('engineer') || queryLower.includes('developer')) {
      filtered = filtered.filter(e => 
        e.jobTitle.toLowerCase().includes('engineer') ||
        e.expertiseTags.some(tag => tag.toLowerCase().includes('engineering'))
      );
    }

    if (queryLower.includes('startup') || queryLower.includes('founder')) {
      filtered = filtered.filter(e => 
        e.jobTitle.toLowerCase().includes('founder') ||
        e.jobTitle.toLowerCase().includes('ceo') ||
        e.expertiseTags.some(tag => tag.toLowerCase().includes('startup'))
      );
    }

    return filtered.slice(0, 3); // Return top 3 matches
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI processing
    timeoutRef.current = setTimeout(() => {
      if (!isMountedRef.current) return;
      const matchedExperts = processQuery(input);
      
      let responseContent = '';
      if (matchedExperts.length > 0) {
        responseContent = `I found ${matchedExperts.length} expert${matchedExperts.length > 1 ? 's' : ''} that match your criteria. Here ${matchedExperts.length > 1 ? 'are' : 'is'} the best match${matchedExperts.length > 1 ? 'es' : ''}:`;
      } else {
        responseContent = "I couldn't find any experts matching your exact criteria. Try adjusting your search terms or let me know if you'd like to broaden the search.";
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: responseContent,
        sender: 'assistant',
        timestamp: new Date(),
        experts: matchedExperts,
      };

      if (isMountedRef.current) {
        setMessages(prev => [...prev, assistantMessage]);
        setIsTyping(false);
      }
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-end sm:items-center justify-center sm:p-4">
      <div className="bg-gray-800 rounded-t-2xl sm:rounded-2xl shadow-2xl w-full max-w-2xl h-[100dvh] sm:h-[80vh] flex flex-col border border-gray-700">
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">MentumBot</h2>
              <p className="text-sm text-gray-400">AI-powered expert discovery</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {messages.map((message) => (
            <div key={message.id}>
              <div className={cn(
                "flex gap-2",
                message.sender === 'user' && "flex-row-reverse"
              )}>
                <div className={cn(
                  "w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0",
                  message.sender === 'assistant' 
                    ? "bg-gradient-to-r from-purple-600 to-blue-600"
                    : "bg-gray-700"
                )}>
                  {message.sender === 'assistant' ? (
                    <Sparkles className="w-3.5 h-3.5 text-white" />
                  ) : (
                    <User className="w-3.5 h-3.5 text-gray-300" />
                  )}
                </div>
                <div className={cn(
                  "max-w-[75%] rounded-2xl px-3 py-2",
                  message.sender === 'assistant' 
                    ? "bg-gray-700 text-gray-100 rounded-tl-sm"
                    : "bg-blue-600 text-white rounded-tr-sm"
                )}>
                  <p className="whitespace-pre-line text-sm leading-relaxed">{message.content}</p>
                </div>
              </div>
              
              {message.experts && message.experts.length > 0 && (
                <div className="mt-3 space-y-3 ml-9">
                  {message.experts.map((expert) => (
                    <ExpertCard
                      key={expert.id}
                      expert={expert}
                      visibilityState={isAuthenticated ? 'post-signup' : 'pre-signup'}
                      onReachOut={() => onReachOut?.(expert.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
          
          {isTyping && (
            <div className="flex gap-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="bg-gray-700 rounded-2xl rounded-tl-sm px-3 py-2">
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t border-gray-700">
          <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about experts..."
              className="flex-1 px-3 py-2 border border-gray-600 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-700 text-white placeholder-gray-400 text-sm"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className={cn(
                "px-4 py-2 rounded-full font-medium transition-colors flex items-center gap-1.5 text-sm",
                input.trim() && !isTyping
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-gray-600 text-gray-400 cursor-not-allowed"
              )}
            >
              <Send className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}