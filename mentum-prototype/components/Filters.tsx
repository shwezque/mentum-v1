'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Filter, X } from 'lucide-react';
import { cn } from '@/utils/cn';
import { industries, regions, expertiseTags } from '@/lib/mockData';

interface FiltersState {
  industry: string[];
  region: string[];
  yearsOfExperience: number | null;
  expertiseTags: string[];
  availability: string;
  language: string[];
}

interface FiltersProps {
  onFiltersChange: (filters: FiltersState) => void;
}

export default function Filters({ onFiltersChange }: FiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<FiltersState>({
    industry: [],
    region: [],
    yearsOfExperience: null,
    expertiseTags: [],
    availability: '',
    language: [],
  });
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleFilterChange = (category: string, value: string | number | null) => {
    const newFilters = { ...activeFilters };
    
    if (category === 'yearsOfExperience' && category in newFilters) {
      (newFilters as any)[category] = value as number | null;
    } else if (category === 'availability' && category in newFilters) {
      (newFilters as any)[category] = value as string;
    } else if (category in newFilters) {
      const filterArray = (newFilters as any)[category] as string[];
      if (filterArray.includes(value as string)) {
        (newFilters as any)[category] = filterArray.filter(item => item !== value);
      } else {
        (newFilters as any)[category] = [...filterArray, value as string];
      }
    }
    
    setActiveFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters = {
      industry: [],
      region: [],
      yearsOfExperience: null,
      expertiseTags: [],
      availability: '',
      language: [],
    };
    setActiveFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const activeFilterCount = 
    activeFilters.industry.length +
    activeFilters.region.length +
    activeFilters.expertiseTags.length +
    activeFilters.language.length +
    (activeFilters.yearsOfExperience ? 1 : 0) +
    (activeFilters.availability ? 1 : 0);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 border rounded-lg transition-colors text-sm sm:text-base",
          isOpen ? "border-blue-500 text-blue-400 bg-gray-800" : "border-gray-700 text-gray-300 hover:border-gray-600 bg-gray-800"
        )}
      >
        <Filter className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
        <span>Filters</span>
        {activeFilterCount > 0 && (
          <span className="px-2 py-0.5 text-xs bg-blue-900 text-blue-400 rounded-full">
            {activeFilterCount}
          </span>
        )}
        <ChevronDown className={cn("w-4 h-4 transition-transform", isOpen && "rotate-180")} />
      </button>

      {isOpen && (
        <>
          {/* Mobile Backdrop */}
          <div className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden" onClick={() => setIsOpen(false)} />
          
          <div className="fixed md:absolute inset-x-0 bottom-0 md:inset-auto md:top-full md:mt-2 md:left-0 w-full md:w-96 bg-gray-800 rounded-t-2xl md:rounded-lg shadow-xl border border-gray-700 p-6 z-50 max-h-[80vh] md:max-h-[600px] overflow-y-auto">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Filters</h3>
            {activeFilterCount > 0 && (
              <button
                onClick={clearFilters}
                className="text-sm text-blue-400 hover:text-blue-300"
              >
                Clear all
              </button>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-medium text-gray-300 mb-2">Industry</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {industries.map((industry) => (
                  <label key={industry} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={activeFilters.industry.includes(industry)}
                      onChange={() => handleFilterChange('industry', industry)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-300">{industry}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-300 mb-2">Region</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {regions.map((region) => (
                  <label key={region} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={activeFilters.region.includes(region)}
                      onChange={() => handleFilterChange('region', region)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-300">{region}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-300 mb-2">Years of Experience</h4>
              <select
                value={activeFilters.yearsOfExperience || ''}
                onChange={(e) => handleFilterChange('yearsOfExperience', e.target.value ? parseInt(e.target.value) : null)}
                className="w-full px-3 py-2 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-700 text-white appearance-none cursor-pointer min-h-[44px]"
                style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%239ca3af' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: 'right 0.5rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.5em 1.5em', paddingRight: '2.5rem' }}
              >
                <option value="">Any</option>
                <option value="3">3+ years</option>
                <option value="5">5+ years</option>
                <option value="7">7+ years</option>
                <option value="10">10+ years</option>
                <option value="15">15+ years</option>
              </select>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-300 mb-2">Availability</h4>
              <div className="flex flex-wrap gap-2">
                {['available', 'busy', 'any'].map((status) => (
                  <button
                    key={status}
                    onClick={() => handleFilterChange('availability', status === 'any' ? '' : status)}
                    className={cn(
                      "px-3 py-1 text-sm rounded-full capitalize transition-colors",
                      (activeFilters.availability === status || (status === 'any' && !activeFilters.availability))
                        ? "bg-blue-900 text-blue-400"
                        : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                    )}
                  >
                    {status === 'any' ? 'Any' : status}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-300 mb-2">Expertise</h4>
              <div className="flex flex-wrap gap-2">
                {expertiseTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => handleFilterChange('expertiseTags', tag)}
                    className={cn(
                      "px-3 py-1 text-sm rounded-full transition-colors",
                      activeFilters.expertiseTags.includes(tag)
                        ? "bg-blue-900 text-blue-400"
                        : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                    )}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col-reverse sm:flex-row gap-3 sm:justify-end">
            <button
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 border border-gray-600 text-gray-300 rounded-md hover:bg-gray-700 transition-colors md:hidden"
            >
              Cancel
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Apply Filters
            </button>
          </div>
        </div>
        </>
      )}
    </div>
  );
}