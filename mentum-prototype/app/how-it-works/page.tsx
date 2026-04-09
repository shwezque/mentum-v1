'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import AuthModal from '@/components/AuthModal';
import { UserPlus, Search, MessageSquare, CreditCard, Handshake, ArrowRight, Shield, Users, TrendingUp, CheckCircle, Sparkles, Globe, Clock, Star } from 'lucide-react';
import { useStore } from '@/lib/store';

export default function HowItWorksPage() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { isAuthenticated } = useStore();

  const steps = [
    {
      number: '01',
      title: 'Sign Up for Free',
      description: 'Create your account in seconds and complete your profile to get personalized recommendations',
      icon: UserPlus,
      color: 'from-cyan-500 to-blue-500',
      details: ['Quick email verification', 'Professional profile setup', 'Interest preferences']
    },
    {
      number: '02',
      title: 'Discover Experts',
      description: 'Browse through vetted advisors or let our AI match you with the perfect expert',
      icon: Search,
      color: 'from-violet-500 to-purple-500',
      details: ['100+ verified experts', 'AI-powered matching', 'Advanced filters']
    },
    {
      number: '03',
      title: 'Connect & Chat',
      description: 'Start with 2 free reachouts to any expert advisor of your choice',
      icon: MessageSquare,
      color: 'from-emerald-500 to-green-500',
      highlight: true,
      details: ['Direct messaging', 'Schedule calls', 'Share documents']
    },
    {
      number: '04',
      title: 'Flexible Pricing',
      description: 'Choose pay-per-reachout or unlock unlimited access with our subscription',
      icon: CreditCard,
      color: 'from-amber-500 to-orange-500',
      details: ['$100 per reachout', '$999/mo unlimited', 'Cancel anytime']
    },
    {
      number: '05',
      title: 'Grow Together',
      description: 'When you close a deal, a small platform fee applies to support the community',
      icon: Handshake,
      color: 'from-rose-500 to-pink-500',
      details: ['10% platform fee', 'Secure payments', 'Success-based pricing']
    },
  ];

  return (
    <div className="min-h-screen bg-black">
      <Navigation onAuthClick={() => setShowAuthModal(true)} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-16">
        {/* Hero Section */}
        <div className="text-center mb-6 sm:mb-20">
          <div className="inline-flex items-center gap-2 bg-blue-900 bg-opacity-20 text-blue-400 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-6">
            <Sparkles className="w-3 sm:w-4 h-3 sm:h-4" />
            Get Started in Minutes
          </div>
          <h1 className="text-2xl sm:text-6xl font-bold text-white mb-2 sm:mb-4">
            Your Journey to Expert Advice
          </h1>
          <p className="text-sm sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Connect with industry leaders, get personalized guidance, and accelerate your growth with Mentum's verified expert network
          </p>
        </div>

        {/* Process Steps */}
        <div className="mb-8 sm:mb-20 bg-gray-900 bg-opacity-50 rounded-2xl p-4 sm:p-8 border border-gray-800">
          <h2 className="text-lg sm:text-2xl font-bold text-white mb-4 sm:mb-8 text-center">How It Works</h2>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="relative">
                  <div className="bg-gray-800 rounded-xl p-4 sm:p-6 border border-gray-700 hover:border-gray-600 transition-all duration-300 hover:scale-105 h-full">
                    <div className="flex items-start gap-3 mb-3 sm:mb-4">
                      <div className={`w-12 sm:w-16 h-12 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-xl flex-shrink-0`}>
                        <Icon className="w-6 sm:w-8 h-6 sm:h-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <span className="text-xs sm:text-sm font-mono text-gray-500">{step.number}</span>
                        <h3 className="text-base sm:text-xl font-bold text-white">{step.title}</h3>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-xs sm:text-base text-gray-400 mb-3 sm:mb-4">{step.description}</p>
                      
                      <ul className="space-y-1 sm:space-y-2">
                        {step.details.map((detail, idx) => (
                          <li key={idx} className="flex items-start gap-1.5 sm:gap-2 text-[10px] sm:text-sm text-gray-500">
                            <CheckCircle className="w-3 sm:w-4 h-3 sm:h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                      
                      {step.highlight && (
                        <div className="mt-3 sm:mt-4 inline-flex items-center text-[10px] sm:text-sm font-medium text-emerald-400 bg-emerald-900 bg-opacity-20 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">
                          <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-emerald-400 rounded-full mr-1.5 sm:mr-2 animate-pulse"></span>
                          2 FREE REACHOUTS
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-24 -right-4 transform">
                      <ArrowRight className="w-8 h-8 text-gray-700" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-8 sm:mb-20">
          <h2 className="text-lg sm:text-2xl font-bold text-white mb-4 sm:mb-8 text-center">Why Choose Mentum</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
            <div className="bg-gray-900 rounded-xl sm:rounded-2xl p-4 sm:p-8 border border-gray-800">
              <div className="flex items-center gap-3 mb-2 sm:mb-3">
                <div className="w-10 sm:w-14 h-10 sm:h-14 bg-blue-900 rounded-lg sm:rounded-xl flex items-center justify-center">
                  <Shield className="w-5 sm:w-7 h-5 sm:h-7 text-blue-400" />
                </div>
                <h3 className="text-base sm:text-xl font-bold text-white">Verified Experts</h3>
              </div>
              <p className="text-xs sm:text-base text-gray-400">Every advisor goes through rigorous verification including KYC, background checks, and expertise validation.</p>
            </div>
            
            <div className="bg-gray-900 rounded-xl sm:rounded-2xl p-4 sm:p-8 border border-gray-800">
              <div className="flex items-center gap-3 mb-2 sm:mb-3">
                <div className="w-10 sm:w-14 h-10 sm:h-14 bg-purple-900 rounded-lg sm:rounded-xl flex items-center justify-center">
                  <Globe className="w-5 sm:w-7 h-5 sm:h-7 text-purple-400" />
                </div>
                <h3 className="text-base sm:text-xl font-bold text-white">Global Network</h3>
              </div>
              <p className="text-xs sm:text-base text-gray-400">Connect with experts from Silicon Valley to Singapore, covering all major industries and time zones.</p>
            </div>
            
            <div className="bg-gray-900 rounded-xl sm:rounded-2xl p-4 sm:p-8 border border-gray-800">
              <div className="flex items-center gap-3 mb-2 sm:mb-3">
                <div className="w-10 sm:w-14 h-10 sm:h-14 bg-green-900 rounded-lg sm:rounded-xl flex items-center justify-center">
                  <Clock className="w-5 sm:w-7 h-5 sm:h-7 text-green-400" />
                </div>
                <h3 className="text-base sm:text-xl font-bold text-white">Quick Response</h3>
              </div>
              <p className="text-xs sm:text-base text-gray-400">Most experts respond within 24 hours. Schedule calls or get advice through our secure messaging platform.</p>
            </div>
          </div>
        </div>

        {/* Testimonial */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl sm:rounded-3xl p-4 sm:p-12 mb-8 sm:mb-20 border border-gray-700">
          <h2 className="text-lg sm:text-2xl font-bold text-white mb-4 sm:mb-8 text-center">Success Story</h2>
          <div className="flex items-start gap-3 sm:gap-4">
            <Star className="w-6 sm:w-8 h-6 sm:h-8 text-yellow-500 flex-shrink-0" />
            <div>
              <p className="text-sm sm:text-xl text-gray-300 mb-3 sm:mb-4 italic">
                "Mentum connected me with an incredible advisor who transformed Pingoo's trajectory. Their experience in scaling startups and network connections opened doors I didn't even know existed. We went from struggling to find product-market fit to closing our Series A in just 5 months."
              </p>
              <div className="flex items-center gap-3">
                <img 
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=lena&backgroundColor=b6e3f4&hair=long&hairColor=2c1b18&accessories=prescription02&mouth=smile&skin=ffdbb4&clothing=blazerAndShirt&clothingColor=5199e4" 
                  alt="Lena Young" 
                  className="w-10 sm:w-12 h-10 sm:h-12 rounded-full object-cover bg-gray-200"
                />
                <div>
                  <p className="text-white font-semibold text-sm sm:text-base">Lena Young</p>
                  <p className="text-gray-400 text-xs sm:text-sm">Founder of Pingoo</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 sm:mt-20 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl sm:rounded-3xl p-6 sm:p-12 text-center transform hover:scale-[1.02] transition-transform duration-300">
          <h2 className="text-xl sm:text-3xl font-bold text-white mb-2 sm:mb-4">Ready to Connect?</h2>
          <p className="text-sm sm:text-lg text-indigo-100 mb-4 sm:mb-8">
            Join professionals finding expert advisors on Mentum
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link
              href="/"
              className="px-4 sm:px-8 py-2 sm:py-4 bg-white text-indigo-600 rounded-lg sm:rounded-xl font-bold hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2 shadow-xl text-sm sm:text-base"
            >
              Start Free <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
            </Link>
            <Link
              href="/pricing"
              className="px-4 sm:px-8 py-2 sm:py-4 bg-indigo-700 bg-opacity-50 text-white rounded-lg sm:rounded-xl font-bold hover:bg-opacity-70 transition-colors backdrop-blur text-sm sm:text-base"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </div>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        mode="signup"
      />
    </div>
  );
}