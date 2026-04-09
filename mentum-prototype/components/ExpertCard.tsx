'use client';

import React from 'react';
import Image from 'next/image';
import { Expert } from '@/types';
import { MapPin, Clock, Star, Lock, BookmarkIcon } from 'lucide-react';
import { useStore } from '@/lib/store';
import { clsx } from 'clsx';
import toast from 'react-hot-toast';

interface ExpertCardProps {
  expert: Expert;
  visibilityState: 'pre-signup' | 'post-signup' | 'post-engagement';
  onReachOut?: () => void;
  onProfileClick?: () => void;
}

export default function ExpertCard({ expert, visibilityState, onReachOut, onProfileClick }: ExpertCardProps) {
  const { user, toggleSavedExpert, savedExperts } = useStore();
  const isSaved = savedExperts.includes(expert.id);

  const getDisplayName = () => {
    if (visibilityState === 'post-engagement') {
      return `${expert.firstName} ${expert.lastName}`;
    }
    return `${expert.firstName} ${expert.lastName.charAt(0)}.`;
  };

  const handleSaveToggle = () => {
    if (!user) {
      toast.error('Please sign in to save experts');
      return;
    }
    toggleSavedExpert(expert.id);
    toast.success(isSaved ? 'Removed from saved' : 'Saved to your list');
  };

  const availabilityColor = {
    available: 'text-green-600 bg-green-50',
    busy: 'text-yellow-600 bg-yellow-50',
    unavailable: 'text-red-600 bg-red-50',
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-sm border border-gray-700 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-3">
        <div 
          className="relative cursor-pointer"
          onClick={() => onProfileClick?.()}
        >
          <div className="relative w-16 h-16">
            <Image
              src={expert.photoUrl}
              alt={getDisplayName()}
              fill
              className={clsx(
                "rounded-full object-cover",
                visibilityState === 'pre-signup' && "blur-sm",
                visibilityState !== 'pre-signup' && "hover:opacity-90 transition-opacity"
              )}
            />
            {expert.isVerified && (
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </div>
        </div>

        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div 
              className="cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => onProfileClick?.()}
            >
              <h3 className={clsx(
                "text-base font-semibold",
                visibilityState === 'pre-signup' ? "text-gray-400" : "text-white"
              )}>
                {visibilityState === 'pre-signup' ? '••••• •.' : getDisplayName()}
              </h3>
              <p className="text-sm text-gray-300">
                {expert.jobTitle} • {expert.company}
              </p>
            </div>
            <button
              onClick={handleSaveToggle}
              className={clsx(
                "p-1.5 rounded-full transition-colors",
                isSaved ? "bg-blue-900 text-blue-400" : "bg-gray-700 text-gray-400 hover:text-gray-300"
              )}
            >
              <BookmarkIcon className="w-4 h-4" fill={isSaved ? "currentColor" : "none"} />
            </button>
          </div>

          <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              <span>{expert.region}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{expert.yearsOfExperience}y</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-yellow-500" fill="currentColor" />
              <span>{expert.rating}</span>
            </div>
          </div>

          {visibilityState !== 'pre-signup' && (
            <>
              <p className="mt-2 text-sm text-gray-300 line-clamp-1">{expert.bio}</p>

              <div className="flex flex-wrap gap-1.5 mt-2">
                {expert.badges.slice(0, 2).map((badge) => (
                  <span
                    key={badge.id}
                    className={clsx(
                      "px-2 py-0.5 text-xs font-medium rounded-full",
                      badge.type === 'education' && "bg-purple-900 text-purple-300",
                      badge.type === 'experience' && "bg-blue-900 text-blue-300",
                      badge.type === 'certification' && "bg-green-900 text-green-300"
                    )}
                  >
                    {badge.label}
                  </span>
                ))}
              </div>
            </>
          )}

          <div className="flex flex-wrap gap-1.5 mt-2">
            {expert.expertiseTags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 text-xs font-medium bg-gray-700 text-gray-300 rounded-full"
              >
                {tag}
              </span>
            ))}
            {expert.expertiseTags.length > 2 && (
              <span className="px-2 py-0.5 text-xs font-medium bg-gray-700 text-gray-300 rounded-full">
                +{expert.expertiseTags.length - 2}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between mt-3">
            <span className={clsx(
              "px-2 py-0.5 text-xs font-medium rounded-full",
              expert.availability === 'available' && 'text-green-400 bg-green-900',
              expert.availability === 'busy' && 'text-yellow-400 bg-yellow-900',
              expert.availability === 'unavailable' && 'text-red-400 bg-red-900'
            )}>
              {expert.availability === 'available' && '● Available'}
              {expert.availability === 'busy' && '● Busy'}
              {expert.availability === 'unavailable' && '● Unavailable'}
            </span>

            {visibilityState === 'pre-signup' ? (
              <button
                onClick={onReachOut}
                className="px-3 py-1.5 text-xs font-medium text-gray-400 bg-gray-700 rounded-md flex items-center gap-1.5"
              >
                <Lock className="w-3 h-3" />
                Sign up
              </button>
            ) : visibilityState === 'post-engagement' ? (
              <button
                onClick={onReachOut}
                className="px-3 py-1.5 text-xs font-medium bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
              >
                Continue
              </button>
            ) : (
              <button
                onClick={onReachOut}
                disabled={expert.availability === 'unavailable'}
                className={clsx(
                  "px-3 py-1.5 text-xs font-medium rounded-md transition-colors",
                  expert.availability === 'unavailable'
                    ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                )}
              >
                Reach Out
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}