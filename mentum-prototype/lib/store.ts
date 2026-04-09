import { create } from 'zustand';
import { User, Expert, Message, Reachout } from '@/types';

interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  experts: Expert[];
  messages: Message[];
  reachouts: Reachout[];
  savedExperts: string[];
  
  setUser: (user: User | null) => void;
  setExperts: (experts: Expert[]) => void;
  addMessage: (message: Message) => void;
  addReachout: (reachout: Reachout) => void;
  toggleSavedExpert: (expertId: string) => void;
  decrementReachouts: () => void;
  setSubscription: (type: 'unlimited' | null) => void;
}

export const useStore = create<AppState>((set) => ({
  user: null,
  isAuthenticated: false,
  experts: [],
  messages: [],
  reachouts: [],
  savedExperts: [],
  
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  
  setExperts: (experts) => set({ experts }),
  
  addMessage: (message) => set((state) => ({
    messages: [...state.messages, message]
  })),
  
  addReachout: (reachout) => set((state) => ({
    reachouts: [...state.reachouts, reachout]
  })),
  
  toggleSavedExpert: (expertId) => set((state) => ({
    savedExperts: state.savedExperts.includes(expertId)
      ? state.savedExperts.filter(id => id !== expertId)
      : [...state.savedExperts, expertId]
  })),
  
  decrementReachouts: () => set((state) => ({
    user: state.user ? {
      ...state.user,
      remainingReachouts: Math.max(0, state.user.remainingReachouts - 1)
    } : null
  })),
  
  setSubscription: (type) => set((state) => ({
    user: state.user ? {
      ...state.user,
      subscription: type
    } : null
  })),
}))