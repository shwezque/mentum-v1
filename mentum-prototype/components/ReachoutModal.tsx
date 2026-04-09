'use client';

import React, { useState, useRef, useEffect } from 'react';
import { X, Send } from 'lucide-react';
import { cn } from '@/utils/cn';
import { useStore } from '@/lib/store';
import { Expert } from '@/types';
import toast from 'react-hot-toast';

interface ReachoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  expert: Expert;
  onPaymentNeeded: () => void;
}

export default function ReachoutModal({ isOpen, onClose, expert, onPaymentNeeded }: ReachoutModalProps) {
  const isMountedRef = useRef(true);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const { user, decrementReachouts, addReachout } = useStore();
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    return () => {
      isMountedRef.current = false;
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!message.trim()) {
      toast.error('Please write a message');
      return;
    }

    if (user && user.remainingReachouts === 0 && user.subscription !== 'unlimited') {
      onPaymentNeeded();
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    timeoutRef.current = setTimeout(() => {
      if (!isMountedRef.current) return;
      
      if (user?.subscription !== 'unlimited') {
        decrementReachouts();
      }

      addReachout({
        id: Date.now().toString(),
        userId: user?.id || '',
        expertId: expert.id,
        status: 'pending',
        createdAt: new Date(),
        message,
      });

      toast.success(`Reachout sent to ${expert.firstName}!`);
      
      if (isMountedRef.current) {
        setIsSubmitting(false);
        onClose();
      }
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-end sm:items-center justify-center sm:p-4">
      <div ref={modalRef} className="bg-gray-800 rounded-t-2xl sm:rounded-2xl shadow-2xl w-full max-w-lg border border-gray-700 max-h-[90vh] sm:max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h2 className="text-2xl font-semibold text-white">Reach out to {expert.firstName}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <img
              src={expert.photoUrl}
              alt={expert.firstName}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div>
              <h3 className="font-semibold text-white">{expert.firstName} {expert.lastName}</h3>
              <p className="text-sm text-gray-400">{expert.jobTitle} at {expert.company}</p>
              <div className="flex items-center gap-2 mt-1">
                {expert.badges.slice(0, 2).map((badge) => (
                  <span
                    key={badge.id}
                    className="px-2 py-0.5 text-xs font-medium bg-blue-900 text-blue-300 rounded-full"
                  >
                    {badge.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Your message
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                placeholder={`Introduce yourself and explain what you'd like to discuss with ${expert.firstName}...`}
                className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-gray-700 text-white placeholder-gray-400"
              />
            </div>

            <div className="bg-blue-900 bg-opacity-30 p-4 rounded-lg mb-6 border border-blue-800">
              <p className="text-sm text-blue-300">
                {user?.subscription === 'unlimited' ? (
                  "You have unlimited reachouts! Send as many as you'd like."
                ) : (
                  <>
                    You have <span className="font-semibold">{user?.remainingReachouts || 0}</span> reachout{(user?.remainingReachouts || 0) !== 1 ? 's' : ''} remaining.
                    {user?.remainingReachouts === 0 && ' You\'ll need to purchase more to send this message.'}
                  </>
                )}
              </p>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                "w-full py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2",
                isSubmitting
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-blue-600 text-white hover:bg-blue-700"
              )}
            >
              <Send className="w-4 h-4" />
              {isSubmitting ? 'Sending...' : 'Send Reachout'}
            </button>
          </form>

          <p className="text-xs text-gray-400 text-center mt-4">
            Experts typically respond within 24-48 hours. You'll be notified when they reply.
          </p>
        </div>
      </div>
    </div>
  );
}