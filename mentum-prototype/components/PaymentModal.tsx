'use client';

import React, { useState, useRef, useEffect } from 'react';
import { X, CreditCard, Check } from 'lucide-react';
import { cn } from '@/utils/cn';
import { useStore } from '@/lib/store';
import toast from 'react-hot-toast';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'reachout' | 'subscription';
}

export default function PaymentModal({ isOpen, onClose, type }: PaymentModalProps) {
  const isMountedRef = useRef(true);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const { user, setSubscription, decrementReachouts } = useStore();
  const [selectedPlan, setSelectedPlan] = useState<'single' | 'bulk' | 'unlimited'>('single');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    return () => {
      isMountedRef.current = false;
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const plans = {
    single: {
      name: 'Single Reachout',
      price: '$100',
      description: '1 expert reachout',
      credits: 1,
    },
    bulk: {
      name: 'Bulk Credits',
      price: '$450',
      description: '5 expert reachouts',
      credits: 5,
      savings: 'Save $50',
    },
    unlimited: {
      name: 'Unlimited Access',
      price: '$300/mo',
      description: 'Unlimited reachouts',
      credits: -1,
      popular: true,
    },
  };

  const handlePayment = async () => {
    setIsProcessing(true);

    // Simulate payment processing
    timeoutRef.current = setTimeout(() => {
      if (!isMountedRef.current) return;
      
      if (selectedPlan === 'unlimited') {
        setSubscription('unlimited');
        toast.success('Welcome to Unlimited! You now have unlimited reachouts.');
      } else {
        // Add credits logic here
        toast.success(`Successfully purchased ${plans[selectedPlan].credits} reachout${plans[selectedPlan].credits > 1 ? 's' : ''}!`);
      }
      
      if (isMountedRef.current) {
        setIsProcessing(false);
        onClose();
      }
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end sm:items-center justify-center sm:p-4">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] sm:max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-semibold">
            {type === 'subscription' ? 'Choose Your Plan' : 'Purchase Reachouts'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            {Object.entries(plans).map(([key, plan]) => (
              <div
                key={key}
                onClick={() => setSelectedPlan(key as any)}
                className={cn(
                  "relative border-2 rounded-lg p-4 cursor-pointer transition-all",
                  selectedPlan === key
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                )}
              >
                {'popular' in plan && plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center">
                  <h3 className="font-semibold text-lg mb-2">{plan.name}</h3>
                  <p className="text-3xl font-bold text-gray-900 mb-2">{plan.price}</p>
                  <p className="text-sm text-gray-600 mb-2">{plan.description}</p>
                  {'savings' in plan && plan.savings && (
                    <p className="text-sm text-green-600 font-medium">{plan.savings}</p>
                  )}
                </div>
                
                {selectedPlan === key && (
                  <div className="absolute top-2 right-2">
                    <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="font-medium text-gray-900 mb-3">What's included:</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600" />
                Direct messaging with experts
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600" />
                Full expert profile access
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600" />
                Message history tracking
              </li>
              {selectedPlan === 'unlimited' && (
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-600" />
                  Priority support
                </li>
              )}
            </ul>
          </div>

          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Card Number
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px]"
                />
                <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Expiry Date
                </label>
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CVV
                </label>
                <input
                  type="text"
                  placeholder="123"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px]"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handlePayment}
              disabled={isProcessing}
              className={cn(
                "w-full py-3 rounded-lg font-medium transition-colors min-h-[48px]",
                isProcessing
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-blue-600 text-white hover:bg-blue-700"
              )}
            >
              {isProcessing ? 'Processing...' : `Pay ${plans[selectedPlan].price}`}
            </button>
          </form>

          <p className="text-xs text-gray-500 text-center mt-4">
            Your payment is secure and encrypted. By purchasing, you agree to our terms of service.
          </p>
        </div>
      </div>
    </div>
  );
}