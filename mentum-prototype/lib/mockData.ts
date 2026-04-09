import { Expert, Badge } from '@/types';

const badges: Record<string, Badge> = {
  phd: { id: 'phd', label: 'PhD', type: 'education' },
  mba: { id: 'mba', label: 'MBA', type: 'education' },
  exGoogle: { id: 'ex-google', label: 'ex-Googler', type: 'experience' },
  exMeta: { id: 'ex-meta', label: 'ex-Meta', type: 'experience' },
  ycAlum: { id: 'yc-alum', label: 'YC Alum', type: 'experience' },
  cfa: { id: 'cfa', label: 'CFA', type: 'certification' },
  aws: { id: 'aws', label: 'AWS Certified', type: 'certification' },
};

export const industries = [
  'Technology',
  'Finance',
  'Healthcare',
  'E-commerce',
  'Education',
  'Crypto/Web3',
  'Media',
  'Manufacturing',
];

export const regions = [
  'North America',
  'Europe',
  'Asia Pacific',
  'Latin America',
  'Middle East',
  'Africa',
];

export const expertiseTags = [
  'Product Management',
  'Engineering',
  'Design',
  'Marketing',
  'Sales',
  'Finance',
  'Operations',
  'Data Science',
  'AI/ML',
  'Blockchain',
  'Growth',
  'Fundraising',
];

// Generate additional dummy data
const firstNames = ['James', 'Emma', 'Oliver', 'Sophia', 'William', 'Isabella', 'Benjamin', 'Mia', 'Lucas', 'Charlotte', 'Henry', 'Amelia', 'Alexander', 'Evelyn', 'Michael', 'Abigail', 'Ethan', 'Harper', 'Daniel', 'Emily', 'Matthew', 'Elizabeth', 'Jackson', 'Sofia', 'Sebastian', 'Avery', 'Jack', 'Ella', 'Owen', 'Madison', 'Theodore', 'Scarlett', 'Aiden', 'Victoria', 'Samuel', 'Aria', 'Joseph', 'Grace', 'John', 'Chloe', 'David', 'Camila', 'Wyatt', 'Penelope', 'Carter', 'Riley'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores', 'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Carter', 'Roberts'];
const jobTitles = ['Senior Engineer', 'Product Manager', 'Data Scientist', 'VP of Engineering', 'CTO', 'CEO', 'COO', 'CFO', 'Head of Growth', 'Principal Designer', 'Marketing Director', 'Sales Director', 'DevOps Lead', 'ML Engineer', 'Blockchain Developer', 'Strategy Consultant', 'Investment Analyst', 'Venture Partner', 'Growth Hacker', 'UX Researcher'];
const companies = ['Google', 'Meta', 'Apple', 'Amazon', 'Microsoft', 'Netflix', 'Uber', 'Airbnb', 'Spotify', 'Tesla', 'Twitter', 'LinkedIn', 'Salesforce', 'Oracle', 'IBM', 'Intel', 'Adobe', 'Shopify', 'Square', 'Stripe', 'Coinbase', 'Robinhood', 'Palantir', 'Databricks', 'Snowflake', 'Zoom', 'Slack', 'Dropbox', 'Pinterest', 'Snap'];
const cities = ['San Francisco, CA', 'New York, NY', 'Los Angeles, CA', 'Chicago, IL', 'Boston, MA', 'Seattle, WA', 'Austin, TX', 'Denver, CO', 'Miami, FL', 'London, UK', 'Paris, France', 'Berlin, Germany', 'Tokyo, Japan', 'Singapore', 'Hong Kong', 'Sydney, Australia', 'Toronto, Canada', 'Dubai, UAE', 'Tel Aviv, Israel', 'Stockholm, Sweden'];
const languages = ['English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese', 'Russian', 'Chinese', 'Japanese', 'Korean', 'Arabic', 'Hindi', 'Dutch', 'Swedish', 'Polish'];
const universities = ['Stanford', 'MIT', 'Harvard', 'Yale', 'Princeton', 'Columbia', 'Berkeley', 'Oxford', 'Cambridge', 'INSEAD', 'Wharton', 'Carnegie Mellon', 'Georgia Tech', 'CalTech', 'Cornell', 'Duke', 'Northwestern'];

function getRandomItems<T>(array: T[], count: number): T[] {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function getRandomItem<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function generateExpert(id: string): Expert {
  const firstName = getRandomItem(firstNames);
  const lastName = getRandomItem(lastNames);
  const jobTitle = getRandomItem(jobTitles);
  const company = getRandomItem(companies);
  const city = getRandomItem(cities);
  const yearsOfExperience = Math.floor(Math.random() * 15) + 3;
  const tags = getRandomItems(expertiseTags, Math.floor(Math.random() * 4) + 2);
  const langs = getRandomItems(languages, Math.floor(Math.random() * 3) + 1);
  const availabilityOptions: ('available' | 'busy' | 'unavailable')[] = ['available', 'busy', 'unavailable'];
  const availability = getRandomItem(availabilityOptions);
  const rating = Math.round((4.5 + Math.random() * 0.5) * 10) / 10;
  const reviewCount = Math.floor(Math.random() * 80) + 5;
  const university = getRandomItem(universities);
  
  // Random badges
  const allBadges = Object.values(badges);
  const expertBadges = getRandomItems(allBadges, Math.floor(Math.random() * 3));
  
  // Generate appropriate photo URL based on gender (simplified assumption based on first name)
  const femaleNames = ['Emma', 'Sophia', 'Isabella', 'Mia', 'Charlotte', 'Amelia', 'Evelyn', 'Abigail', 'Harper', 'Emily', 'Elizabeth', 'Sofia', 'Avery', 'Ella', 'Madison', 'Scarlett', 'Victoria', 'Aria', 'Grace', 'Chloe', 'Camila', 'Penelope', 'Riley'];
  const gender = femaleNames.includes(firstName) ? 'women' : 'men';
  const photoIndex = Math.floor(Math.random() * 70) + 1;
  const photoUrl = `https://randomuser.me/api/portraits/${gender}/${photoIndex}.jpg`;
  
  return {
    id,
    firstName,
    lastName,
    jobTitle,
    company,
    region: city,
    yearsOfExperience,
    expertiseTags: tags,
    availability,
    language: langs,
    photoUrl,
    bio: `${jobTitle} at ${company} with ${yearsOfExperience} years of experience. Specializing in ${tags.slice(0, 2).join(' and ')}.`,
    credentials: [`${university} Graduate`, `${yearsOfExperience} years in ${tags[0]}`],
    badges: expertBadges,
    isVerified: Math.random() > 0.2,
    rating,
    reviewCount,
  };
}

// Keep the original 6 experts and generate 94 more
const originalExperts: Expert[] = [
  {
    id: '1',
    firstName: 'Sarah',
    lastName: 'Chen',
    jobTitle: 'Product Lead',
    company: 'Stripe',
    region: 'San Francisco, CA',
    yearsOfExperience: 8,
    expertiseTags: ['Product Management', 'Fintech', 'B2B SaaS', 'Growth'],
    availability: 'available',
    language: ['English', 'Mandarin'],
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
    bio: 'Led product teams at Stripe and Square. Expertise in payment infrastructure and B2B growth.',
    credentials: ['Stanford MBA', '8 years in Fintech'],
    badges: [badges.mba, badges.exGoogle],
    isVerified: true,
    rating: 4.9,
    reviewCount: 47,
  },
  {
    id: '2',
    firstName: 'Marcus',
    lastName: 'Johnson',
    jobTitle: 'Chief Economist',
    company: 'Coinbase',
    region: 'New York, NY',
    yearsOfExperience: 12,
    expertiseTags: ['Crypto Economics', 'DeFi', 'Tokenomics', 'Blockchain'],
    availability: 'busy',
    language: ['English'],
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    bio: 'Crypto economist with deep expertise in DeFi protocols and tokenomics design.',
    credentials: ['MIT PhD Economics', 'Former Goldman Sachs'],
    badges: [badges.phd, badges.cfa],
    isVerified: true,
    rating: 4.8,
    reviewCount: 31,
  },
  {
    id: '3',
    firstName: 'Priya',
    lastName: 'Patel',
    jobTitle: 'Engineering Director',
    company: 'Meta',
    region: 'Singapore',
    yearsOfExperience: 10,
    expertiseTags: ['Engineering Leadership', 'AI/ML', 'Southeast Asia', 'Scale'],
    availability: 'available',
    language: ['English', 'Hindi', 'Tamil'],
    photoUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400',
    bio: 'Engineering leader with experience scaling teams from 10 to 200+ across APAC.',
    credentials: ['IIT Delhi', 'Stanford MS CS'],
    badges: [badges.exMeta, badges.aws],
    isVerified: true,
    rating: 5.0,
    reviewCount: 23,
  },
  {
    id: '4',
    firstName: 'David',
    lastName: 'Williams',
    jobTitle: 'Founder & CEO',
    company: 'TechStart (YC W22)',
    region: 'London, UK',
    yearsOfExperience: 6,
    expertiseTags: ['Startups', 'Fundraising', 'B2C', 'Europe Market'],
    availability: 'available',
    language: ['English', 'French'],
    photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
    bio: 'Founded and scaled a B2C startup to $10M ARR. YC alum with fundraising expertise.',
    credentials: ['Y Combinator W22', 'Oxford MBA'],
    badges: [badges.ycAlum, badges.mba],
    isVerified: true,
    rating: 4.7,
    reviewCount: 19,
  },
  {
    id: '5',
    firstName: 'Lisa',
    lastName: 'Zhang',
    jobTitle: 'VP of Design',
    company: 'Figma',
    region: 'San Francisco, CA',
    yearsOfExperience: 9,
    expertiseTags: ['Product Design', 'Design Systems', 'UX Leadership', 'B2B'],
    availability: 'unavailable',
    language: ['English', 'Mandarin'],
    photoUrl: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400',
    bio: 'Design leader at Figma, previously led design teams at Airbnb and Pinterest.',
    credentials: ['RISD MFA', 'Design Leadership'],
    badges: [badges.exGoogle],
    isVerified: true,
    rating: 4.9,
    reviewCount: 28,
  },
  {
    id: '6',
    firstName: 'Ahmed',
    lastName: 'Hassan',
    jobTitle: 'Principal Engineer',
    company: 'AWS',
    region: 'Dubai, UAE',
    yearsOfExperience: 11,
    expertiseTags: ['Cloud Architecture', 'DevOps', 'Middle East', 'Infrastructure'],
    availability: 'available',
    language: ['English', 'Arabic'],
    photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
    bio: 'Cloud architect with expertise in building scalable infrastructure for enterprises.',
    credentials: ['AWS Solutions Architect', '15+ certifications'],
    badges: [badges.aws],
    isVerified: true,
    rating: 4.8,
    reviewCount: 42,
  },
];

// Generate additional experts
function generateAdditionalExperts(): Expert[] {
  return Array.from({ length: 94 }, (_, i) => generateExpert((i + 7).toString()));
}

export const mockExperts: Expert[] = [...originalExperts, ...generateAdditionalExperts()];