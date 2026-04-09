import { useMemo } from 'react';
import { Expert } from '@/types';

interface Filters {
  industry: string[];
  region: string[];
  yearsOfExperience: number | null;
  expertiseTags: string[];
  availability: string;
  language: string[];
}

export function useFilteredExperts(
  experts: Expert[],
  searchQuery: string,
  filters: Filters
) {
  return useMemo(() => {
    let filtered = [...experts];

    // Search query filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(expert => 
        expert.firstName.toLowerCase().includes(query) ||
        expert.lastName.toLowerCase().includes(query) ||
        expert.jobTitle.toLowerCase().includes(query) ||
        expert.company.toLowerCase().includes(query) ||
        expert.expertiseTags.some(tag => tag.toLowerCase().includes(query)) ||
        expert.bio.toLowerCase().includes(query)
      );
    }

    // Region filter
    if (filters.region.length > 0) {
      filtered = filtered.filter(expert => {
        // Check if expert's region contains any of the selected regions
        return filters.region.some(region => 
          expert.region.toLowerCase().includes(region.toLowerCase())
        );
      });
    }

    // Years of experience filter
    if (filters.yearsOfExperience) {
      filtered = filtered.filter(expert => 
        expert.yearsOfExperience >= filters.yearsOfExperience!
      );
    }

    // Expertise tags filter
    if (filters.expertiseTags.length > 0) {
      filtered = filtered.filter(expert => 
        filters.expertiseTags.some(tag => 
          expert.expertiseTags.includes(tag)
        )
      );
    }

    // Availability filter
    if (filters.availability && filters.availability !== 'any') {
      filtered = filtered.filter(expert => 
        expert.availability === filters.availability
      );
    }

    // Language filter
    if (filters.language.length > 0) {
      filtered = filtered.filter(expert => 
        filters.language.some(lang => 
          expert.language.includes(lang)
        )
      );
    }

    return filtered;
  }, [experts, searchQuery, filters]);
}