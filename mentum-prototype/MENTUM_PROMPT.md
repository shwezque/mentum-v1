# Mentum Platform - Development Documentation

## Project Overview

Mentum is a platform that connects users with expert advisors for personalized guidance and mentorship. Currently implemented as a **frontend-only prototype** with mock data and simulated functionality.

## Current Implementation Status

### ✅ Implemented Features

#### Frontend Components
- **Navigation**: Full authentication state management, dropdown menus, reachout counter
- **Expert Discovery**: Search bar, comprehensive filters (industry, region, experience, tags, availability, language)
- **Expert Cards**: Conditional rendering based on auth state (blur effect for non-authenticated users)
- **Modals**: 
  - AuthModal (simulated login/signup)
  - PaymentModal (UI-only payment form)
  - ReachoutModal (creates mock reachouts)
  - AIChat (AI-powered expert matching)
- **Pages**:
  - Landing page with hero, search, filters, and expert grid
  - Dashboard with stats and tabs (reachouts/messages/saved)
  - Discover page for browsing
  - Pricing page
  - How It Works page
  - Advisor onboarding (page exists, no implementation)
  - Admin panel (page exists, no implementation)

#### State Management (Zustand)
- User authentication state (simulated)
- Expert list and saved experts
- Message and reachout tracking
- Subscription management
- Reachout counter logic

#### AI Features
- AI-powered expert search with keyword matching
- Filters by experience, region, company, role
- Returns top 3 matched experts

### 🚧 Mock/Placeholder Features

#### Authentication
- **Status**: Frontend UI only
- No backend authentication
- Simulated with setTimeout delays
- No password validation or secure storage
- OAuth buttons are non-functional

#### Payment System
- **Status**: UI forms only
- No payment processing integration
- Simulated with setTimeout
- No Stripe or payment gateway connection

#### Data & Backend
- **Status**: All mock data
- Using hardcoded data in `mockData.ts`
- No API endpoints
- No database
- Client-side state only (no persistence)

#### Messaging System
- **Status**: Display-only
- Shows hardcoded messages
- No real-time functionality
- Cannot send/receive actual messages

#### Expert Management
- **Status**: Static mock profiles
- No expert registration flow
- No availability management
- No verification system

## Technical Stack

### Current Stack
- **Framework**: Next.js 14.2.5 with TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand (client-side only)
- **UI Components**: Custom components with Lucide React icons
- **Notifications**: React Hot Toast
- **Data**: Mock data with TypeScript interfaces

### Missing Backend Stack
- No database (PostgreSQL/MongoDB needed)
- No API framework (Next.js API routes or separate backend needed)
- No authentication library (NextAuth.js, Auth0, etc.)
- No payment integration (Stripe, PayPal)
- No real-time messaging (Socket.io, Pusher)
- No email service (SendGrid, AWS SES)

## File Structure
```
mentum-prototype/
├── app/                    # Next.js app directory
│   ├── admin/             # Admin panel (no implementation)
│   ├── advisor/           # Advisor pages
│   │   └── onboarding/    # Onboarding page (no implementation)
│   ├── dashboard/         # User dashboard
│   ├── discover/          # Expert browsing
│   ├── how-it-works/      # Information page
│   ├── pricing/           # Pricing display
│   └── layout.tsx         # Root layout with navigation
├── components/            # React components
│   ├── AIChat.tsx         # AI expert search modal
│   ├── AuthModal.tsx      # Login/signup modal (simulated)
│   ├── ExpertCard.tsx     # Expert display cards
│   ├── Filters.tsx        # Search filters
│   ├── Navigation.tsx     # Main navigation
│   ├── PaymentModal.tsx   # Payment form (UI only)
│   ├── ReachoutModal.tsx  # Contact expert modal
│   └── SearchBar.tsx      # Search functionality
├── hooks/                 
│   └── useFilteredExperts.ts  # Filter logic
├── lib/                   
│   ├── mockData.ts        # Hardcoded expert data
│   └── store.ts           # Zustand state management
├── types/                 
│   └── index.ts           # TypeScript definitions
└── utils/                 
    └── cn.ts              # Utility functions
```

## Development Roadmap

### Phase 1: Backend Foundation (Current Priority)
- [ ] Set up database (PostgreSQL recommended)
- [ ] Create API routes for:
  - [ ] User authentication
  - [ ] Expert CRUD operations
  - [ ] Message system
  - [ ] Reachout management
- [ ] Implement real authentication (NextAuth.js)
- [ ] Connect frontend to real API

### Phase 2: Core Features
- [ ] Payment integration (Stripe)
- [ ] Real-time messaging (Socket.io/Pusher)
- [ ] Email notifications (SendGrid)
- [ ] Expert verification system
- [ ] File upload for profiles
- [ ] Admin panel functionality

### Phase 3: Enhanced Features
- [ ] Video call integration
- [ ] Calendar/scheduling system
- [ ] Review and rating system
- [ ] Advanced search algorithms
- [ ] Analytics dashboard
- [ ] Mobile app development

### Phase 4: Scale & Optimize
- [ ] Performance optimization
- [ ] Caching strategies
- [ ] CDN integration
- [ ] Monitoring and logging
- [ ] A/B testing framework
- [ ] Multi-language support

## Implementation Guidelines

### For Frontend Development
- Continue using existing component patterns
- Maintain TypeScript strict mode
- Keep responsive design with Tailwind
- Follow current file organization

### For Backend Development
- Use Next.js API routes or separate backend
- Implement proper error handling
- Add input validation and sanitization
- Set up proper logging
- Use environment variables for secrets
- Implement rate limiting

### Security Considerations
- Add CSRF protection
- Implement proper CORS policies
- Sanitize all user inputs
- Use HTTPS in production
- Implement rate limiting
- Add request validation
- Secure payment handling

### Testing Strategy
- Unit tests for utilities and hooks
- Component testing with React Testing Library
- API endpoint testing
- Integration tests for user flows
- E2E testing with Cypress/Playwright
- Performance testing

## Current Limitations

1. **No Data Persistence**: All data is lost on page refresh
2. **No Real Users**: Cannot create actual accounts
3. **No Payments**: Cannot process real transactions
4. **No Communication**: Cannot send messages or book consultations
5. **No Admin Control**: Admin panel has no functionality
6. **No Mobile Optimization**: Limited mobile testing

## Next Steps for Developers

1. **Immediate Priority**: Set up backend infrastructure
2. **Database Design**: Create schema for users, experts, messages, transactions
3. **API Development**: Build RESTful or GraphQL API
4. **Authentication**: Implement secure user authentication
5. **Payment Integration**: Connect Stripe or preferred payment provider
6. **Testing**: Add comprehensive test coverage

---

*Last Updated: January 2025*
*Status: Frontend Prototype - No Backend Implementation*