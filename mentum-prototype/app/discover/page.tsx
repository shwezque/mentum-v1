'use client';

import React from 'react';
import Link from 'next/link';

export default function DiscoverPage() {
  return (
    <div className="min-h-screen bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-white mb-8">Discover Experts</h1>
        <p className="text-gray-300 mb-8">
          Browse our curated selection of expert advisors across various industries and specialties.
        </p>
        <Link href="/" className="text-blue-400 hover:underline">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}