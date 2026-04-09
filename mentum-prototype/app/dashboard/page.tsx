'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import Navigation from '@/components/Navigation';
import AuthModal from '@/components/AuthModal';
import ExpertCard from '@/components/ExpertCard';
import { mockExperts } from '@/lib/mockData';
import { MessageCircle, Bookmark, CreditCard, Clock, CheckCircle, XCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { cn } from '@/utils/cn';
import { redirect } from 'next/navigation';
import ExpertProfileModal from '@/components/ExpertProfileModal';
import ReachoutModal from '@/components/ReachoutModal';
import PaymentModal from '@/components/PaymentModal';
import Link from 'next/link';

export default function DashboardPage() {
  const { user, isAuthenticated, savedExperts, reachouts, messages } = useStore();
  const [activeTab, setActiveTab] = useState<'reachouts' | 'messages' | 'saved'>('reachouts');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [selectedExpert, setSelectedExpert] = useState<typeof mockExperts[0] | null>(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showReachoutModal, setShowReachoutModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  if (!isAuthenticated || !user) {
    redirect('/');
  }

  const savedExpertsList = mockExperts.filter(expert => savedExperts.includes(expert.id));
  
  const mockReachouts = [
    {
      id: '1',
      expertId: '1',
      status: 'accepted' as const,
      createdAt: new Date('2024-01-15'),
      message: "Hi! I'd love to discuss your fintech product strategy.",
    },
    {
      id: '2',
      expertId: '2',
      status: 'pending' as const,
      createdAt: new Date('2024-01-18'),
      message: "Looking for advice on tokenomics for our DeFi protocol.",
    },
  ];

  const mockMessages = [
    {
      id: '1',
      expertId: '1',
      content: "Thanks for reaching out! I'd be happy to discuss your fintech strategy.",
      timestamp: new Date('2024-01-16'),
      sender: 'expert' as const,
    },
    {
      id: '2',
      expertId: '1',
      content: "Great! Are you available for a call this week?",
      timestamp: new Date('2024-01-16'),
      sender: 'user' as const,
    },
  ];

  const getExpertById = (id: string) => mockExperts.find(e => e.id === id);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'accepted':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-400" />;
      case 'declined':
        return <XCircle className="w-5 h-5 text-red-400" />;
      default:
        return <AlertCircle className="w-5 h-5 text-gray-400" />;
    }
  };

  const handleExpertClick = (expertId: string) => {
    const expert = getExpertById(expertId);
    if (expert) {
      setSelectedExpert(expert);
      setShowProfileModal(true);
    }
  };

  const handleReachOut = (expert: typeof mockExperts[0]) => {
    setSelectedExpert(expert);
    setShowProfileModal(false);
    setShowReachoutModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Navigation onAuthClick={() => setShowAuthModal(true)} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gray-800 rounded-lg shadow-sm p-6 mb-8 border border-gray-700">
          <h1 className="text-2xl font-bold text-white mb-4">Welcome back, {user.name}!</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/pricing" className="bg-blue-900 bg-opacity-30 p-3 sm:p-4 rounded-lg border border-blue-800 hover:bg-opacity-40 transition-all cursor-pointer">
              <div className="flex items-center gap-2 sm:gap-3">
                <CreditCard className="w-6 sm:w-8 h-6 sm:h-8 text-blue-400" />
                <div>
                  <p className="text-xs sm:text-sm text-blue-300">Remaining</p>
                  <p className="text-lg sm:text-2xl font-bold text-blue-400">
                    {user.subscription === 'unlimited' ? 'Unlimited' : user.remainingReachouts}
                  </p>
                </div>
              </div>
            </Link>
            
            <div 
              onClick={() => setActiveTab('messages')}
              className="bg-green-900 bg-opacity-30 p-3 sm:p-4 rounded-lg border border-green-800 hover:bg-opacity-40 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2 sm:gap-3">
                <MessageCircle className="w-6 sm:w-8 h-6 sm:h-8 text-green-400" />
                <div>
                  <p className="text-xs sm:text-sm text-green-300">Conversations</p>
                  <p className="text-lg sm:text-2xl font-bold text-green-400">{mockReachouts.filter(r => r.status === 'accepted').length}</p>
                </div>
              </div>
            </div>
            
            <div 
              onClick={() => setActiveTab('saved')}
              className="bg-purple-900 bg-opacity-30 p-3 sm:p-4 rounded-lg border border-purple-800 hover:bg-opacity-40 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2 sm:gap-3">
                <Bookmark className="w-6 sm:w-8 h-6 sm:h-8 text-purple-400" />
                <div>
                  <p className="text-xs sm:text-sm text-purple-300">Saved</p>
                  <p className="text-lg sm:text-2xl font-bold text-purple-400">{savedExperts.length}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg shadow-sm border border-gray-700">
          <div className="border-b border-gray-700">
            <div className="flex gap-0 px-2 sm:px-6">
              <button
                onClick={() => setActiveTab('reachouts')}
                className={cn(
                  "flex-1 py-3 sm:py-4 px-2 sm:px-3 border-b-2 font-medium transition-colors text-xs sm:text-base",
                  activeTab === 'reachouts'
                    ? "border-blue-400 text-blue-400"
                    : "border-transparent text-gray-400 hover:text-gray-300"
                )}
              >
                Reachouts
              </button>
              <button
                onClick={() => setActiveTab('messages')}
                className={cn(
                  "flex-1 py-3 sm:py-4 px-2 sm:px-3 border-b-2 font-medium transition-colors text-xs sm:text-base",
                  activeTab === 'messages'
                    ? "border-blue-400 text-blue-400"
                    : "border-transparent text-gray-400 hover:text-gray-300"
                )}
              >
                Messages
              </button>
              <button
                onClick={() => setActiveTab('saved')}
                className={cn(
                  "flex-1 py-3 sm:py-4 px-2 sm:px-3 border-b-2 font-medium transition-colors text-xs sm:text-base",
                  activeTab === 'saved'
                    ? "border-blue-400 text-blue-400"
                    : "border-transparent text-gray-400 hover:text-gray-300"
                )}
              >
                <span className="hidden sm:inline">Saved Experts</span>
                <span className="sm:hidden">Saved</span>
              </button>
            </div>
          </div>

          <div className="p-3 sm:p-6">
            {activeTab === 'reachouts' && (
              <div className="space-y-4">
                {mockReachouts.map((reachout) => {
                  const expert = getExpertById(reachout.expertId);
                  if (!expert) return null;

                  return (
                    <div 
                      key={reachout.id} 
                      className="border border-gray-700 rounded-lg p-4 bg-gray-900 hover:bg-gray-800 transition-all cursor-pointer"
                      onClick={() => handleExpertClick(expert.id)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                          <img
                            src={expert.photoUrl}
                            alt={expert.firstName}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div>
                            <h3 className="font-semibold text-white">{expert.firstName} {expert.lastName}</h3>
                            <p className="text-sm text-gray-400">{expert.jobTitle} at {expert.company}</p>
                            <p className="text-sm text-gray-500 mt-1">
                              {reachout.createdAt.toLocaleDateString()}
                            </p>
                            <p className="mt-2 text-gray-300">{reachout.message}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(reachout.status)}
                          <span className="text-sm capitalize text-gray-400">{reachout.status}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
                
                {mockReachouts.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-gray-400 mb-4">No reachouts yet</p>
                    <Link 
                      href="/"
                      className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      Browse Experts <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'messages' && (
              <div className="space-y-2">
                {mockMessages.map((message) => {
                  const expert = getExpertById(message.expertId);
                  if (!expert) return null;

                  return (
                    <div key={message.id} className={cn(
                      "flex gap-1.5 sm:gap-2",
                      message.sender === 'user' && "flex-row-reverse"
                    )}>
                      {message.sender === 'expert' && (
                        <img
                          src={expert.photoUrl}
                          alt={expert.firstName}
                          className="w-7 sm:w-8 h-7 sm:h-8 rounded-full object-cover flex-shrink-0"
                        />
                      )}
                      <div className={cn(
                        "max-w-[75%] sm:max-w-[65%] rounded-2xl px-3 py-1.5 sm:px-4 sm:py-2",
                        message.sender === 'expert' 
                          ? "bg-gray-700 rounded-tl-sm"
                          : "bg-blue-600 text-white rounded-tr-sm"
                      )}>
                        {message.sender === 'expert' && (
                          <p className="text-[10px] sm:text-xs font-medium text-gray-400 mb-0.5">
                            {expert.firstName}
                          </p>
                        )}
                        <p className={cn(
                          "text-xs sm:text-sm leading-relaxed",
                          message.sender === 'expert' ? "text-gray-100" : "text-white"
                        )}>{message.content}</p>
                        <p className={cn(
                          "text-[9px] sm:text-[10px] mt-0.5 opacity-70",
                          message.sender === 'expert' ? "text-gray-400" : "text-blue-100"
                        )}>
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  );
                })}
                
                {mockMessages.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-gray-400 mb-4">No messages yet</p>
                    <Link 
                      href="/"
                      className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      Start a Conversation <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'saved' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {savedExpertsList.map((expert) => (
                  <ExpertCard
                    key={expert.id}
                    expert={expert}
                    visibilityState="post-signup"
                    onReachOut={() => handleReachOut(expert)}
                    onProfileClick={() => handleExpertClick(expert.id)}
                  />
                ))}
                
                {savedExpertsList.length === 0 && (
                  <div className="text-center py-8 col-span-2">
                    <p className="text-gray-400 mb-4">
                      No saved experts yet. Browse and save experts you're interested in!
                    </p>
                    <Link 
                      href="/"
                      className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      Discover Experts <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />

      {selectedExpert && (
        <>
          <ExpertProfileModal
            isOpen={showProfileModal}
            onClose={() => {
              setShowProfileModal(false);
              setSelectedExpert(null);
            }}
            expert={selectedExpert}
            onReachOut={() => handleReachOut(selectedExpert)}
          />

          <ReachoutModal
            isOpen={showReachoutModal}
            onClose={() => {
              setShowReachoutModal(false);
              setSelectedExpert(null);
            }}
            expert={selectedExpert}
            onPaymentNeeded={() => {
              setShowReachoutModal(false);
              setShowPaymentModal(true);
            }}
          />

          <PaymentModal
            isOpen={showPaymentModal}
            onClose={() => {
              setShowPaymentModal(false);
              setSelectedExpert(null);
            }}
            type="reachout"
          />
        </>
      )}
    </div>
  );
}