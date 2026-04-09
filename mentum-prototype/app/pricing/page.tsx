'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import AuthModal from '@/components/AuthModal';
import { Check, X, Sparkles, Zap, CreditCard, Users, Shield, MessageCircle, ChevronDown } from 'lucide-react';
import { useStore } from '@/lib/store';

export default function PricingPage() {
  const [showFaq, setShowFaq] = useState<number | null>(null);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { isAuthenticated } = useStore();

  const plans = [
    {
      name: 'Free',
      price: 0,
      description: 'Get started with 2 free reach outs',
      features: [
        { name: '2 free reach outs', included: true },
        { name: 'Basic search & filters', included: true },
        { name: 'View advisor profiles', included: true },
        { name: 'AI-powered matching', included: false },
        { name: 'Priority support', included: false },
        { name: 'Advanced analytics', included: false },
      ],
      cta: 'Get Started',
      popular: false,
      gradient: 'from-gray-600 to-gray-700',
    },
    {
      name: 'Pay As You Go',
      price: 100,
      unit: 'per reach out',
      description: 'Perfect for occasional connections',
      features: [
        { name: 'Pay only when you connect', included: true },
        { name: 'No monthly commitment', included: true },
        { name: 'Access to all advisors', included: true },
        { name: 'Basic AI matching', included: true },
        { name: 'Email support', included: true },
        { name: 'Usage tracking', included: true },
      ],
      cta: 'Start Connecting',
      popular: true,
      gradient: 'from-blue-600 to-indigo-600',
    },
    {
      name: 'Unlimited',
      price: billingCycle === 'monthly' ? 999 : 799,
      unit: billingCycle === 'monthly' ? '/month' : '/month billed annually',
      description: 'For power networkers and teams',
      features: [
        { name: 'Unlimited reach outs', included: true },
        { name: 'Advanced AI matching', included: true },
        { name: 'Priority advisor access', included: true },
        { name: 'Dedicated support', included: true },
        { name: 'Team collaboration', included: true },
        { name: 'API access', included: true },
      ],
      cta: 'Go Unlimited',
      popular: false,
      gradient: 'from-purple-600 to-pink-600',
    },
  ];

  const faqs = [
    {
      question: 'How do reach outs work?',
      answer: 'You start with 2 free reach outs to connect with any advisors. After that, you can either pay $100 per reach out or subscribe to our unlimited plan. A reach out is your initial message to an advisor - once they respond, you can continue the conversation without using additional reach outs.',
    },
    {
      question: 'Can I switch between plans?',
      answer: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, debit cards, and crypto payments in USDT or USDC on Ethereum, Solana, Arbitrum, Base, and Tron chains. Enterprise customers can also request invoice billing.',
    },
    {
      question: "What's the platform fee?",
      answer: 'Mentum takes a 10% platform fee on finalized engagements. For example, if an advisor compensation package includes 1M tokens, 10 free mints, and $10K, the platform fee would be 100K tokens, 1 free mint, and $1K. Both parties must uphold integrity and disclose the total compensation package, or risk being blacklisted from the platform.',
    },
  ];

  return (
    <div className="min-h-screen bg-black">
      <Navigation onAuthClick={() => setShowAuthModal(true)} />
      
      <div className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-blue-900/20" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-20">
          {/* Header */}
          <div className="text-center mb-6 sm:mb-16">
            <h1 className="text-2xl sm:text-6xl font-bold text-white mb-2 sm:mb-4">
              Simple, transparent pricing
            </h1>
            <p className="text-sm sm:text-xl text-gray-400 max-w-2xl mx-auto">
              Choose the plan that fits your networking needs. No hidden fees.
            </p>
            
            {/* Billing toggle */}
            <div className="mt-4 sm:mt-8 inline-flex items-center bg-gray-900 rounded-full p-1 border border-gray-800">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-3 sm:px-6 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  billingCycle === 'monthly'
                    ? 'bg-white text-black'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('annual')}
                className={`px-3 sm:px-6 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  billingCycle === 'annual'
                    ? 'bg-white text-black'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Annual
                <span className="ml-1 sm:ml-2 text-[10px] sm:text-xs text-green-400">Save 20%</span>
              </button>
            </div>
          </div>

          {/* Pricing cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8 mb-8 sm:mb-20">
            {plans.map((plan, index) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl sm:rounded-3xl p-4 sm:p-8 ${
                  plan.popular
                    ? 'bg-gradient-to-b from-gray-800 to-gray-900 border-2 border-blue-500 sm:scale-105 shadow-2xl'
                    : 'bg-gray-900 border border-gray-800'
                } hover:border-gray-700 transition-all duration-300`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 sm:-top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[10px] sm:text-sm font-bold px-3 sm:px-4 py-0.5 sm:py-1 rounded-full whitespace-nowrap">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                
                <div className="mb-4 sm:mb-8 pt-2 sm:pt-0">
                  <h3 className="text-lg sm:text-2xl font-bold text-white mb-1 sm:mb-2">{plan.name}</h3>
                  <p className="text-xs sm:text-base text-gray-400">{plan.description}</p>
                </div>
                
                <div className="mb-4 sm:mb-8">
                  <span className="text-2xl sm:text-5xl font-bold text-white">
                    ${plan.price}
                  </span>
                  {plan.unit && (
                    <span className="text-xs sm:text-base text-gray-400 ml-1 sm:ml-2">{plan.unit}</span>
                  )}
                </div>
                
                <ul className="space-y-2 sm:space-y-4 mb-4 sm:mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature.name} className="flex items-start gap-2 sm:gap-3">
                      {feature.included ? (
                        <Check className="w-4 sm:w-5 h-4 sm:h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      ) : (
                        <X className="w-4 sm:w-5 h-4 sm:h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                      )}
                      <span className={`text-xs sm:text-base ${feature.included ? 'text-gray-300' : 'text-gray-600'}`}>
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>
                
                <button
                  onClick={() => {
                    if (!isAuthenticated) {
                      setShowAuthModal(true);
                    }
                  }}
                  className={`w-full py-2 sm:py-3 px-4 sm:px-6 rounded-lg sm:rounded-xl font-bold transition-all duration-300 text-sm sm:text-base ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg hover:scale-[1.02]'
                      : 'bg-gray-800 text-white hover:bg-gray-700 border border-gray-700'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-20">
            {[
              { icon: Shield, label: 'Verified Advisors', value: '100%' },
              { icon: Users, label: 'Active Users', value: '10,000+' },
              { icon: MessageCircle, label: 'Connections Made', value: '50,000+' },
              { icon: Zap, label: 'Avg Response Time', value: '< 24h' },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <Icon className="w-6 sm:w-8 h-6 sm:h-8 text-gray-500 mx-auto mb-1 sm:mb-2" />
                  <div className="text-lg sm:text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs sm:text-sm text-gray-400">{stat.label}</div>
                </div>
              );
            })}
          </div>

          {/* FAQ Section */}
          <div className="max-w-3xl mx-auto">
            <h2 className="text-xl sm:text-3xl font-bold text-white text-center mb-6 sm:mb-12">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden"
                >
                  <button
                    onClick={() => setShowFaq(showFaq === index ? null : index)}
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 text-left flex items-center justify-between hover:bg-gray-800 transition-colors"
                  >
                    <span className="font-medium text-white text-sm sm:text-base">{faq.question}</span>
                    <ChevronDown
                      className={`w-4 sm:w-5 h-4 sm:h-5 text-gray-400 transition-transform ${
                        showFaq === index ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {showFaq === index && (
                    <div className="px-4 sm:px-6 pb-3 sm:pb-4">
                      <p className="text-gray-400 text-xs sm:text-base">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-8 sm:mt-20 text-center">
            <h2 className="text-xl sm:text-3xl font-bold text-white mb-2 sm:mb-4">
              Ready to connect with top advisors?
            </h2>
            <p className="text-sm sm:text-lg text-gray-400 mb-4 sm:mb-8">
              Start with 2 free reach outs. No credit card required.
            </p>
            <button
              onClick={() => {
                if (!isAuthenticated) {
                  setShowAuthModal(true);
                }
              }}
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg sm:rounded-xl font-bold hover:shadow-lg hover:scale-[1.02] transition-all duration-300 text-sm sm:text-base"
            >
              <Sparkles className="w-4 sm:w-5 h-4 sm:h-5" />
              Start Free Today
            </button>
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