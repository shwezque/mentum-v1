'use client';

import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import { X, MapPin, Clock, Star, Globe, Calendar, Award, Briefcase, GraduationCap, Languages, Shield, CheckCircle } from 'lucide-react';
import { Expert } from '@/types';
import { cn } from '@/utils/cn';

interface ExpertProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  expert: Expert;
  onReachOut: () => void;
}

export default function ExpertProfileModal({ isOpen, onClose, expert, onReachOut }: ExpertProfileModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-start sm:items-center justify-center sm:p-4 overflow-y-auto">
      <div ref={modalRef} className="bg-gray-800 sm:rounded-2xl shadow-2xl w-full max-w-4xl min-h-screen sm:min-h-0 sm:my-8 border border-gray-700">
        {/* Header */}
        <div className="relative h-32 sm:h-48 bg-gradient-to-br from-blue-600 to-purple-600 sm:rounded-t-2xl">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-all text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Profile Content */}
        <div className="px-4 sm:px-8 pb-8">
          {/* Profile Image and Basic Info */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 -mt-12 sm:-mt-16 mb-6">
            <div className="relative">
              <Image
                src={expert.photoUrl}
                alt={`${expert.firstName} ${expert.lastName}`}
                width={128}
                height={128}
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl border-4 border-gray-800 shadow-xl"
              />
              {expert.isVerified && (
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
              )}
            </div>
            
            <div className="flex-1 text-center sm:text-left sm:mt-20">
              <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">
                    {expert.firstName} {expert.lastName}
                  </h1>
                  <p className="text-base sm:text-lg text-gray-300">
                    {expert.jobTitle} at {expert.company}
                  </p>
                  <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4 mt-2 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{expert.region}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{expert.yearsOfExperience} years experience</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500" fill="currentColor" />
                      <span>{expert.rating} ({expert.reviewCount} reviews)</span>
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={onReachOut}
                  disabled={expert.availability === 'unavailable'}
                  className={cn(
                    "px-6 py-3 rounded-xl font-semibold transition-all",
                    expert.availability === 'unavailable'
                      ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                      : "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg"
                  )}
                >
                  Reach Out
                </button>
              </div>
            </div>
          </div>

          {/* Badges */}
          {expert.badges.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {expert.badges.map((badge) => (
                <span
                  key={badge.id}
                  className={cn(
                    "px-3 py-1.5 text-sm font-medium rounded-full flex items-center gap-1.5",
                    badge.type === 'education' && "bg-purple-900 text-purple-300",
                    badge.type === 'experience' && "bg-blue-900 text-blue-300",
                    badge.type === 'certification' && "bg-green-900 text-green-300"
                  )}
                >
                  <Award className="w-4 h-4" />
                  {badge.label}
                </span>
              ))}
            </div>
          )}

          {/* Bio */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-white mb-3">About</h2>
            <p className="text-gray-300 leading-relaxed">{expert.bio}</p>
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Expertise */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-gray-400" />
                Areas of Expertise
              </h3>
              <div className="flex flex-wrap gap-2">
                {expert.expertiseTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 text-sm font-medium bg-gray-700 text-gray-300 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Languages className="w-5 h-5 text-gray-400" />
                Languages
              </h3>
              <div className="flex flex-wrap gap-2">
                {expert.language.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1.5 text-sm font-medium bg-gray-700 text-gray-300 rounded-full"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Credentials */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-gray-400" />
              Credentials & Achievements
            </h3>
            <div className="bg-gray-900 rounded-xl p-6 border border-gray-700">
              <ul className="space-y-3">
                {expert.credentials.map((credential, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{credential}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Availability Status */}
          <div className="mt-8 p-4 bg-gray-900 rounded-xl border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-white mb-1">Current Availability</h4>
                <p className="text-sm text-gray-400">
                  {expert.availability === 'available' && 'Ready to connect and help with your questions'}
                  {expert.availability === 'busy' && 'Currently busy but accepting select inquiries'}
                  {expert.availability === 'unavailable' && 'Not accepting new connections at this time'}
                </p>
              </div>
              <span className={cn(
                "px-3 py-1.5 text-sm font-medium rounded-full",
                expert.availability === 'available' && 'text-green-400 bg-green-900',
                expert.availability === 'busy' && 'text-yellow-400 bg-yellow-900',
                expert.availability === 'unavailable' && 'text-red-400 bg-red-900'
              )}>
                {expert.availability === 'available' && '● Available'}
                {expert.availability === 'busy' && '● Busy'}
                {expert.availability === 'unavailable' && '● Unavailable'}
              </span>
            </div>
          </div>

          {/* Mock Experience Timeline */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-gray-400" />
              Career Highlights
            </h3>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="text-white font-medium">{expert.jobTitle} at {expert.company}</p>
                  <p className="text-sm text-gray-400">Current Position • Leading product innovation</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-2 h-2 bg-gray-500 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="text-white font-medium">Senior {expert.expertiseTags[0]} Specialist</p>
                  <p className="text-sm text-gray-400">Previous Role • 3+ years of impact</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}