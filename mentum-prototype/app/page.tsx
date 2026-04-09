'use client';

import React, { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import SearchBar from '@/components/SearchBar';
import Filters from '@/components/Filters';
import ExpertCard from '@/components/ExpertCard';
import AIChat from '@/components/AIChat';
import AuthModal from '@/components/AuthModal';
import { useStore } from '@/lib/store';
import { mockExperts, industries } from '@/lib/mockData';
import { useFilteredExperts } from '@/hooks/useFilteredExperts';
import { TrendingUp, Users, Shield, Sparkles } from 'lucide-react';
import ReachoutModal from '@/components/ReachoutModal';
import PaymentModal from '@/components/PaymentModal';
import ExpertProfileModal from '@/components/ExpertProfileModal';

interface FiltersState {
  industry: string[];
  region: string[];
  yearsOfExperience: number | null;
  expertiseTags: string[];
  availability: string;
  language: string[];
}

export default function HomePage() {
  const { isAuthenticated, setExperts, experts } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FiltersState>({
    industry: [],
    region: [],
    yearsOfExperience: null,
    expertiseTags: [],
    availability: '',
    language: [],
  });
  const [showAIChat, setShowAIChat] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup');
  const [authMessage, setAuthMessage] = useState<string | undefined>();
  const [showReachoutModal, setShowReachoutModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedExpert, setSelectedExpert] = useState<typeof mockExperts[0] | null>(null);
  const [showAllExperts, setShowAllExperts] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);

  useEffect(() => {
    setExperts(mockExperts);
  }, [setExperts]);

  const filteredExperts = useFilteredExperts(experts, searchQuery, filters);

  const handleReachOut = (expertId: string) => {
    const expert = experts.find(e => e.id === expertId);
    if (!expert) return;

    if (!isAuthenticated) {
      setAuthMode('signup');
      setShowAuthModal(true);
    } else {
      setSelectedExpert(expert);
      setShowReachoutModal(true);
    }
  };

  const handleProfileClick = (expertId: string) => {
    const expert = experts.find(e => e.id === expertId);
    if (!expert) return;
    
    if (!isAuthenticated) {
      setAuthMode('signup');
      setAuthMessage('Sign up to view full expert profiles and connect with advisors');
      setShowAuthModal(true);
    } else {
      setSelectedExpert(expert);
      setShowProfileModal(true);
    }
  };

  const trendingCategories = [
    { name: 'AI/ML', expertiseTag: 'AI/ML', count: 245, icon: '🤖' },
    { name: 'Crypto', expertiseTag: 'Blockchain', count: 189, icon: '💰' },
    { name: 'Product', expertiseTag: 'Product Management', count: 312, icon: '📱' },
    { name: 'Growth', expertiseTag: 'Growth', count: 156, icon: '📈' },
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      <Navigation onAuthClick={() => setShowAuthModal(true)} />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-800 to-gray-900 py-4 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl sm:text-5xl font-bold text-white mb-2 sm:mb-3">
            Connect with the Top Expert Advisors
          </h1>
          <p className="text-sm sm:text-lg text-gray-300 mb-3 sm:mb-6 max-w-2xl mx-auto">
            Discover vetted expert advisors across all domains. Get personalized advice from industry leaders.
          </p>
          
          <div className="max-w-3xl mx-auto mb-3 sm:mb-4">
            <SearchBar 
              onSearch={setSearchQuery}
              onAIChat={() => setShowAIChat(true)}
            />
          </div>
          
          <div className="flex justify-center mb-3 sm:mb-4 gap-2">
            <Filters onFiltersChange={setFilters} />
            {filters.expertiseTags.length > 0 && (
              <button
                onClick={() => setFilters(prev => ({ ...prev, expertiseTags: [] }))}
                className="px-4 py-2 text-sm bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors border border-gray-700"
              >
                Clear category filter
              </button>
            )}
          </div>

          <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-4xl mx-auto">
            {trendingCategories.map((category) => (
              <button
                key={category.name}
                onClick={() => {
                  setFilters(prev => {
                    // Toggle the filter - if it's already selected, remove it
                    const isSelected = prev.expertiseTags.includes(category.expertiseTag);
                    return {
                      ...prev,
                      expertiseTags: isSelected 
                        ? prev.expertiseTags.filter(tag => tag !== category.expertiseTag)
                        : [category.expertiseTag]
                    };
                  });
                  // Reset the "show all" state when filtering
                  setShowAllExperts(false);
                }}
                className={`p-1 sm:p-3 rounded-lg shadow-sm hover:shadow-md transition-all border ${
                  filters.expertiseTags.includes(category.expertiseTag)
                    ? 'bg-blue-600 border-blue-500 hover:bg-blue-700'
                    : 'bg-gray-800 border-gray-700 hover:bg-gray-700'
                }`}
              >
                <div className="text-sm sm:text-xl mb-0 sm:mb-1">{category.icon}</div>
                <div className="font-medium text-white text-[10px] sm:text-sm">{category.name}</div>
                <div className="text-[9px] sm:text-xs text-gray-400">{category.count} experts</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section - Desktop Only */}
      <section className="hidden sm:block py-3 bg-gray-800 border-y border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-sm">Vetted Experts</h3>
                <p className="text-gray-400 text-xs">Rigorous verification & KYC</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-sm">Direct Access</h3>
                <p className="text-gray-400 text-xs">In-platform messaging</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-sm">Flexible Pricing</h3>
                <p className="text-gray-400 text-xs">Pay-per-use or unlimited</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experts Grid */}
      <section className="py-4 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-8 gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                {searchQuery || Object.values(filters).some(f => f && (Array.isArray(f) ? f.length > 0 : true))
                  ? `Found ${filteredExperts.length} advisors`
                  : 'Popular Advisors'}
              </h2>
              {filters.expertiseTags.length > 0 && (
                <p className="text-sm text-gray-400 mt-1">
                  Filtered by: {filters.expertiseTags.join(', ')}
                </p>
              )}
            </div>
            <button
              onClick={() => setShowAIChat(true)}
              className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all text-sm sm:text-base"
            >
              <Sparkles className="w-4 h-4" />
              Ask AI for Help
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredExperts.slice(0, showAllExperts ? filteredExperts.length : 9).map((expert) => (
              <ExpertCard
                key={expert.id}
                expert={expert}
                visibilityState={isAuthenticated ? 'post-signup' : 'pre-signup'}
                onReachOut={() => handleReachOut(expert.id)}
                onProfileClick={() => handleProfileClick(expert.id)}
              />
            ))}
          </div>

          {filteredExperts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400 mb-4">No experts found matching your criteria.</p>
              <button
                onClick={() => setShowAIChat(true)}
                className="text-blue-400 hover:underline"
              >
                Ask AI for recommendations
              </button>
            </div>
          )}

          {filteredExperts.length > 9 && !showAllExperts && (
            <div className="text-center mt-8">
              <button
                onClick={() => setShowAllExperts(true)}
                className="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors border border-gray-700 font-medium"
              >
                See More ({filteredExperts.length - 9} more experts)
              </button>
            </div>
          )}

          {showAllExperts && filteredExperts.length > 9 && (
            <div className="text-center mt-8">
              <button
                onClick={() => setShowAllExperts(false)}
                className="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors border border-gray-700 font-medium"
              >
                Show Less
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Modals */}
      <AIChat
        isOpen={showAIChat}
        onClose={() => setShowAIChat(false)}
        experts={experts}
        isAuthenticated={isAuthenticated}
        onReachOut={handleReachOut}
      />

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => {
          setShowAuthModal(false);
          setAuthMessage(undefined);
        }}
        mode={authMode}
        message={authMessage}
      />

      {selectedExpert && (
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
      )}

      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        type="reachout"
      />

      {selectedExpert && (
        <ExpertProfileModal
          isOpen={showProfileModal}
          onClose={() => {
            setShowProfileModal(false);
            setSelectedExpert(null);
          }}
          expert={selectedExpert}
          onReachOut={() => {
            setShowProfileModal(false);
            setShowReachoutModal(true);
          }}
        />
      )}
    </div>
  );
}