'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '@/lib/store';
import { User, LogOut, CreditCard, Menu, X } from 'lucide-react';
import toast from 'react-hot-toast';

interface NavigationProps {
  onAuthClick: () => void;
}

export default function Navigation({ onAuthClick }: NavigationProps) {
  const { user, isAuthenticated, setUser } = useStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsUserDropdownOpen(false);
      }
    };

    if (isUserDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isUserDropdownOpen]);

  const handleLogout = () => {
    setUser(null);
    toast.success('Logged out successfully');
    setIsMobileMenuOpen(false);
    setIsUserDropdownOpen(false);
  };

  return (
    <nav className="bg-gray-900 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center -mt-1">
              <Image 
                src="/mentum-logo.png" 
                alt="Mentum" 
                width={120} 
                height={40}
                className="h-10 w-auto brightness-0 invert"
              />
            </Link>
            
            <div className="hidden md:flex items-center ml-10 space-x-8">
              <Link href="/" className="text-gray-300 hover:text-white font-medium transition-colors">
                Discover
              </Link>
              <Link href="/how-it-works" className="text-gray-300 hover:text-white font-medium transition-colors">
                How it Works
              </Link>
              <Link href="/pricing" className="text-gray-300 hover:text-white font-medium transition-colors">
                Pricing
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-800 transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-300" />
              ) : (
                <Menu className="w-6 h-6 text-gray-300" />
              )}
            </button>

            {isAuthenticated && user ? (
              <>
                <Link href="/dashboard" className="flex items-center gap-2 px-3 py-1 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors cursor-pointer">
                  <CreditCard className="w-4 h-4 text-gray-400" />
                  <span className="text-sm font-medium text-gray-300">
                    {user.subscription === 'unlimited' 
                      ? 'Unlimited' 
                      : `${user.remainingReachouts} reachouts`
                    }
                  </span>
                </Link>
                
                <div className="relative hidden md:block" ref={dropdownRef}>
                  <button 
                    onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
                  >
                    <User className="w-5 h-5 text-gray-400" />
                    <span className="text-sm font-medium text-gray-300 hidden sm:inline">{user.name}</span>
                  </button>
                  
                  <div className={`absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-lg border border-gray-700 transition-all ${
                    isUserDropdownOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                  }`}>
                    <Link
                      href="/dashboard"
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:bg-gray-700"
                    >
                      <User className="w-4 h-4" />
                      Dashboard
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 border-t border-gray-700"
                    >
                      <LogOut className="w-4 h-4" />
                      Log out
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <button
                  onClick={onAuthClick}
                  className="text-gray-300 hover:text-white font-medium transition-colors text-xs md:text-base whitespace-nowrap"
                >
                  Log in
                </button>
                <button
                  onClick={onAuthClick}
                  className="px-2 md:px-4 py-1 md:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-xs md:text-base whitespace-nowrap"
                >
                  Sign up
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${
        isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setIsMobileMenuOpen(false)} />
        
        <div className={`fixed right-0 top-0 h-full w-64 bg-gray-900 shadow-xl transform transition-transform duration-300 ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="p-4 border-b border-gray-800">
            <div className="flex items-center justify-between">
              <Image 
                src="/mentum-logo.png" 
                alt="Mentum" 
                width={100} 
                height={33}
                className="h-8 w-auto brightness-0 invert"
              />
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-lg hover:bg-gray-800 transition-colors"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>

          <div className="p-4">
            {isAuthenticated && user && (
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <User className="w-10 h-10 text-gray-400 p-2 bg-gray-800 rounded-full" />
                  <div>
                    <p className="font-medium text-white">{user.name}</p>
                    <p className="text-sm text-gray-400">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 bg-gray-800 rounded-lg mb-4">
                  <CreditCard className="w-4 h-4 text-gray-400" />
                  <span className="text-sm font-medium text-gray-300">
                    {user.subscription === 'unlimited' 
                      ? 'Unlimited' 
                      : `${user.remainingReachouts} reachouts`
                    }
                  </span>
                </div>
              </div>
            )}

            <nav className="space-y-1">
              <Link 
                href="/" 
                className="block px-4 py-3 text-gray-300 hover:bg-gray-800 rounded-lg transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Discover
              </Link>
              <Link 
                href="/how-it-works" 
                className="block px-4 py-3 text-gray-300 hover:bg-gray-800 rounded-lg transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                How it Works
              </Link>
              <Link 
                href="/pricing" 
                className="block px-4 py-3 text-gray-300 hover:bg-gray-800 rounded-lg transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Pricing
              </Link>
              
              {isAuthenticated && user && (
                <>
                  <div className="my-4 border-t border-gray-800" />
                  <Link 
                    href="/dashboard" 
                    className="block px-4 py-3 text-gray-300 hover:bg-gray-800 rounded-lg transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <span className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Dashboard
                    </span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-3 text-gray-300 hover:bg-gray-800 rounded-lg transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <LogOut className="w-4 h-4" />
                      Log out
                    </span>
                  </button>
                </>
              )}

              {!isAuthenticated && (
                <>
                  <div className="my-4 border-t border-gray-800" />
                  <button
                    onClick={() => {
                      onAuthClick();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full px-4 py-3 text-gray-300 hover:bg-gray-800 rounded-lg transition-colors text-left"
                  >
                    Log in
                  </button>
                  <button
                    onClick={() => {
                      onAuthClick();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Sign up
                  </button>
                </>
              )}
            </nav>
          </div>
        </div>
      </div>
    </nav>
  );
}