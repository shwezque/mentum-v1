export interface Expert {
  id: string;
  firstName: string;
  lastName: string;
  jobTitle: string;
  company: string;
  region: string;
  yearsOfExperience: number;
  expertiseTags: string[];
  availability: 'available' | 'busy' | 'unavailable';
  language: string[];
  photoUrl: string;
  bio: string;
  credentials: string[];
  badges: Badge[];
  isVerified: boolean;
  rating: number;
  reviewCount: number;
}

export interface Badge {
  id: string;
  label: string;
  type: 'education' | 'experience' | 'certification';
}

export interface User {
  id: string;
  email: string;
  name: string;
  remainingReachouts: number;
  subscription: 'free' | 'unlimited' | null;
  joinedAt: Date;
}

export interface Message {
  id: string;
  expertId: string;
  userId: string;
  content: string;
  timestamp: Date;
  sender: 'user' | 'expert';
}

export interface Reachout {
  id: string;
  userId: string;
  expertId: string;
  status: 'pending' | 'accepted' | 'declined';
  createdAt: Date;
  message?: string;
}

export interface SearchQuery {
  query: string;
  filters: {
    industry?: string[];
    region?: string[];
    yearsOfExperience?: number;
    expertiseTags?: string[];
    availability?: string;
    language?: string[];
  };
}