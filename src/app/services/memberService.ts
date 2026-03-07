import { mockApiCall, ApiResponse } from './api';
import { Member } from '../types/member';

// Mock data - this would be replaced with actual API calls
const MOCK_MEMBERS: Member[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    age: 52,
    role: "Mother",
    image: "https://images.unsplash.com/photo-1763478868195-1c61e84a6949?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJtJTIwbW90aGVyJTIwc21pbGluZ3xlbnwxfHx8fDE3NzI1MzM4MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Warm and caring mother figure with 25 years of parenting experience. Perfect for family gatherings, graduations, or any event where you need a supportive maternal presence.",
    hourlyRate: 45,
    dailyRate: 320,
    rating: 4.9,
    reviewCount: 127,
    occasions: ["Family Gatherings", "Graduations", "Weddings", "Holidays"],
    traits: ["Caring", "Patient", "Great Cook", "Good Listener"],
    languages: ["English", "Spanish"],
    availability: "Weekends & Evenings"
  },
  {
    id: "2",
    name: "Michael Chen",
    age: 58,
    role: "Father",
    image: "https://images.unsplash.com/photo-1503160814947-656030efef06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBmYXRoZXIlMjBidXNpbmVzc21hbnxlbnwxfHx8fDE3NzI1MzM4MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Distinguished father figure with a background in business. Excellent for corporate events, family reunions, or occasions requiring a strong paternal presence.",
    hourlyRate: 50,
    dailyRate: 350,
    rating: 4.8,
    reviewCount: 98,
    occasions: ["Corporate Events", "Family Reunions", "Graduations", "Business Dinners"],
    traits: ["Professional", "Wise", "Authoritative", "Supportive"],
    languages: ["English", "Mandarin"],
    availability: "Flexible Schedule"
  },
  {
    id: "3",
    name: "Emma Williams",
    age: 24,
    role: "Sister",
    image: "https://images.unsplash.com/photo-1604672840443-4f625b139ec5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwc2lzdGVyJTIwc21pbGluZ3xlbnwxfHx8fDE3NzI1MzM4MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Fun and energetic sister figure who brings joy to any occasion. Great with kids and perfect for casual family events or celebrations.",
    hourlyRate: 35,
    dailyRate: 240,
    rating: 5.0,
    reviewCount: 156,
    occasions: ["Birthdays", "Casual Gatherings", "Shopping Trips", "Concerts"],
    traits: ["Energetic", "Fun", "Creative", "Social"],
    languages: ["English"],
    availability: "Evenings & Weekends"
  },
  {
    id: "4",
    name: "James Anderson",
    age: 28,
    role: "Brother",
    image: "https://images.unsplash.com/photo-1762830445441-bf72461f4799?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGF0aGxldGljJTIwbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NzI1MzM4NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Cool and laid-back brother figure. Athletic and tech-savvy, perfect for sports events, gaming sessions, or any activity requiring a supportive sibling presence.",
    hourlyRate: 35,
    dailyRate: 240,
    rating: 4.7,
    reviewCount: 89,
    occasions: ["Sports Events", "Gaming", "Outdoor Activities", "Casual Hangouts"],
    traits: ["Athletic", "Tech-Savvy", "Humorous", "Protective"],
    languages: ["English"],
    availability: "Weekends"
  },
  {
    id: "5",
    name: "Margaret Thompson",
    age: 71,
    role: "Grandmother",
    image: "https://images.unsplash.com/photo-1612691997195-c11c53dc6aa0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGRlcmx5JTIwZ3JhbmRtb3RoZXIlMjBraW5kfGVufDF8fHx8MTc3MjUzMzgzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Sweet and wise grandmother figure with traditional values. Brings warmth and authenticity to family gatherings with her storytelling and baking skills.",
    hourlyRate: 40,
    dailyRate: 280,
    rating: 4.9,
    reviewCount: 142,
    occasions: ["Holidays", "Family Dinners", "Cultural Events", "Birthdays"],
    traits: ["Wise", "Traditional", "Storyteller", "Excellent Baker"],
    languages: ["English", "French"],
    availability: "Afternoons & Holidays"
  },
  {
    id: "6",
    name: "Robert Martinez",
    age: 68,
    role: "Grandfather",
    image: "https://images.unsplash.com/photo-1758691030553-2581897f6823?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGRlcmx5JTIwZ3JhbmRmYXRoZXIlMjB3aXNlfGVufDF8fHx8MTc3MjUzMzgzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Experienced grandfather figure with a lifetime of wisdom to share. Former military veteran who brings dignity and respect to any family occasion.",
    hourlyRate: 40,
    dailyRate: 280,
    rating: 4.8,
    reviewCount: 104,
    occasions: ["Military Events", "Family Reunions", "Memorials", "Holidays"],
    traits: ["Wise", "Disciplined", "Respectful", "Great Storyteller"],
    languages: ["English", "Spanish"],
    availability: "Flexible Schedule"
  },
  {
    id: "7",
    name: "Lisa Park",
    age: 45,
    role: "Aunt",
    image: "https://images.unsplash.com/photo-1625761595359-fc2fad031dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGF1bnQlMjBzbWlsaW5nfGVufDF8fHx8MTc3MjUzMzgzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Sophisticated and fun aunt figure who's always up for an adventure. Perfect for shopping trips, cultural events, or being that cool relative everyone loves.",
    hourlyRate: 38,
    dailyRate: 260,
    rating: 4.9,
    reviewCount: 119,
    occasions: ["Shopping", "Cultural Events", "Brunch", "Art Galleries"],
    traits: ["Sophisticated", "Fashionable", "Adventurous", "Generous"],
    languages: ["English", "Korean"],
    availability: "Weekends"
  },
  {
    id: "8",
    name: "David Brooks",
    age: 42,
    role: "Uncle",
    image: "https://images.unsplash.com/photo-1582648921941-8621fa41ff05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllbmRseSUyMG1hbiUyMHVuY2xlJTIwY2FzdWFsfGVufDF8fHx8MTc3MjUzMzgzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "The fun uncle everyone wishes they had. Great with jokes, BBQ master, and always ready to lend a helping hand or share life advice.",
    hourlyRate: 38,
    dailyRate: 260,
    rating: 4.7,
    reviewCount: 91,
    occasions: ["BBQ Events", "Sports Games", "Car Shows", "Casual Gatherings"],
    traits: ["Funny", "Handy", "BBQ Master", "Down-to-earth"],
    languages: ["English"],
    availability: "Weekends & Evenings"
  },
  {
    id: "9",
    name: "Jennifer Taylor",
    age: 35,
    role: "Cousin",
    image: "https://images.unsplash.com/photo-1590905775253-a4f0f3c426ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNvdXNpbiUyMGZyaWVuZGx5JTIwc21pbGluZ3xlbnwxfHx8fDE3NzI1MzM4Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Relatable and supportive cousin figure who's like a best friend. Perfect for events where you need someone who understands you and has your back.",
    hourlyRate: 32,
    dailyRate: 220,
    rating: 5.0,
    reviewCount: 167,
    occasions: ["Weddings", "Parties", "Travel", "Concerts"],
    traits: ["Supportive", "Relatable", "Trustworthy", "Fun"],
    languages: ["English", "Italian"],
    availability: "Flexible Schedule"
  },
  {
    id: "10",
    name: "Daniel Kim",
    age: 19,
    role: "Younger Brother",
    image: "https://images.unsplash.com/photo-1592599457576-0c8b9c49fa2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWVuYWdlJTIwYm95JTIwYnJvdGhlciUyMHNtaWxpbmd8ZW58MXx8fHwxNzcyNTMzODM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Enthusiastic younger brother figure who looks up to you. Great for gaming events, studying sessions, or teaching responsibility through mentorship.",
    hourlyRate: 25,
    dailyRate: 180,
    rating: 4.8,
    reviewCount: 73,
    occasions: ["Gaming", "Study Sessions", "Sports", "Movie Nights"],
    traits: ["Enthusiastic", "Respectful", "Eager to Learn", "Gaming Pro"],
    languages: ["English", "Korean"],
    availability: "After School & Weekends"
  },
  {
    id: "11",
    name: "Sophia Rodriguez",
    age: 16,
    role: "Younger Sister",
    image: "https://images.unsplash.com/photo-1738681047600-5f7243d4f070?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWVuYWdlJTIwZ2lybCUyMHNpc3RlciUyMGNoZWVyZnVsfGVufDF8fHx8MTc3MjUzMzgzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Sweet and creative younger sister who brings youthful energy. Perfect for family photos, shopping trips, or events where a younger sibling presence is needed.",
    hourlyRate: 25,
    dailyRate: 180,
    rating: 4.9,
    reviewCount: 88,
    occasions: ["Family Photos", "Shopping", "Art Events", "School Events"],
    traits: ["Creative", "Sweet", "Artistic", "Social Media Savvy"],
    languages: ["English", "Spanish"],
    availability: "Weekends"
  },
  {
    id: "12",
    name: "Thomas Wright",
    age: 55,
    role: "Father-in-Law",
    image: "https://images.unsplash.com/photo-1697929505667-63ba3843d4b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXN0aW5ndWlzaGVkJTIwb2xkZXIlMjBtYW4lMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzcyNTMzODM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Refined father-in-law figure with business acumen and social grace. Ideal for formal events, business dinners, or meeting important contacts.",
    hourlyRate: 48,
    dailyRate: 330,
    rating: 4.7,
    reviewCount: 64,
    occasions: ["Business Dinners", "Formal Events", "Golf", "Wine Tastings"],
    traits: ["Refined", "Well-Connected", "Business-Minded", "Diplomatic"],
    languages: ["English"],
    availability: "Weekdays & Evenings"
  }
];

export interface MemberFilters {
  search?: string;
  role?: string;
  minRate?: number;
  maxRate?: number;
  occasions?: string[];
  sortBy?: 'rating' | 'price-low' | 'price-high' | 'reviews';
}

/**
 * Fetch all members with optional filters
 * In production, this would call: GET /api/members?filters=...
 */
export async function getMembers(filters?: MemberFilters): Promise<Member[]> {
  // Simulate API call
  await mockApiCall(null);

  let filtered = [...MOCK_MEMBERS];

  if (filters) {
    // Apply search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(
        (m) =>
          m.name.toLowerCase().includes(searchLower) ||
          m.description.toLowerCase().includes(searchLower) ||
          m.role.toLowerCase().includes(searchLower)
      );
    }

    // Apply role filter
    if (filters.role && filters.role !== 'all') {
      filtered = filtered.filter((m) => m.role === filters.role);
    }

    // Apply price range filter
    if (filters.minRate !== undefined) {
      filtered = filtered.filter((m) => m.hourlyRate >= filters.minRate!);
    }
    if (filters.maxRate !== undefined) {
      filtered = filtered.filter((m) => m.hourlyRate <= filters.maxRate!);
    }

    // Apply occasions filter
    if (filters.occasions && filters.occasions.length > 0) {
      filtered = filtered.filter((m) =>
        m.occasions.some((occ) => filters.occasions!.includes(occ))
      );
    }

    // Apply sorting
    if (filters.sortBy) {
      switch (filters.sortBy) {
        case 'rating':
          filtered.sort((a, b) => b.rating - a.rating);
          break;
        case 'price-low':
          filtered.sort((a, b) => a.hourlyRate - b.hourlyRate);
          break;
        case 'price-high':
          filtered.sort((a, b) => b.hourlyRate - a.hourlyRate);
          break;
        case 'reviews':
          filtered.sort((a, b) => b.reviewCount - a.reviewCount);
          break;
      }
    }
  }

  return filtered;
}

/**
 * Fetch a single member by ID
 * In production, this would call: GET /api/members/:id
 */
export async function getMemberById(id: string): Promise<Member | null> {
  await mockApiCall(null);
  return MOCK_MEMBERS.find((m) => m.id === id) || null;
}

/**
 * Fetch featured members (for homepage)
 * In production, this would call: GET /api/members/featured
 */
export async function getFeaturedMembers(limit = 4): Promise<Member[]> {
  await mockApiCall(null);
  return MOCK_MEMBERS.slice(0, limit);
}

/**
 * Get unique roles for filtering
 * In production, this would call: GET /api/members/roles
 */
export async function getMemberRoles(): Promise<string[]> {
  await mockApiCall(null);
  return Array.from(new Set(MOCK_MEMBERS.map((m) => m.role)));
}

/**
 * Update a member (Admin function)
 * In production, this would call: PUT /api/members/:id
 */
export async function updateMember(
  id: string,
  updates: Partial<Member>
): Promise<ApiResponse<{ member: Member }>> {
  await mockApiCall(null, 500);

  const index = MOCK_MEMBERS.findIndex((m) => m.id === id);
  if (index === -1) {
    return {
      success: false,
      data: { member: null as any },
      error: 'Member not found',
    };
  }

  // Update the member
  MOCK_MEMBERS[index] = { ...MOCK_MEMBERS[index], ...updates };

  // Sync with localStorage for persistence
  localStorage.setItem('rental_members', JSON.stringify(MOCK_MEMBERS));

  return {
    success: true,
    data: { member: MOCK_MEMBERS[index] },
    message: 'Member updated successfully',
  };
}

/**
 * Delete a member (Admin function)
 * In production, this would call: DELETE /api/members/:id
 */
export async function deleteMember(
  id: string
): Promise<ApiResponse<{ deleted: boolean }>> {
  await mockApiCall(null, 500);

  const index = MOCK_MEMBERS.findIndex((m) => m.id === id);
  if (index === -1) {
    return {
      success: false,
      data: { deleted: false },
      error: 'Member not found',
    };
  }

  // Remove the member
  MOCK_MEMBERS.splice(index, 1);

  // Sync with localStorage for persistence
  localStorage.setItem('rental_members', JSON.stringify(MOCK_MEMBERS));

  return {
    success: true,
    data: { deleted: true },
    message: 'Member deleted successfully',
  };
}

/**
 * Create a new member (Admin function)
 * In production, this would call: POST /api/members
 */
export async function createMember(
  memberData: Omit<Member, 'id'>
): Promise<ApiResponse<{ member: Member }>> {
  await mockApiCall(null, 500);

  // Generate unique ID
  const id = `member_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  const newMember: Member = {
    id,
    ...memberData,
  };

  // Add to members array
  MOCK_MEMBERS.push(newMember);

  // Sync with localStorage for persistence
  localStorage.setItem('rental_members', JSON.stringify(MOCK_MEMBERS));

  return {
    success: true,
    data: { member: newMember },
    message: 'Member created successfully',
  };
}

/**
 * Initialize members from localStorage on app start
 */
export function initializeMembersFromStorage(): void {
  const stored = localStorage.getItem('rental_members');
  if (stored) {
    try {
      const parsedMembers = JSON.parse(stored);
      // Replace MOCK_MEMBERS with stored data
      MOCK_MEMBERS.length = 0;
      MOCK_MEMBERS.push(...parsedMembers);
    } catch (error) {
      console.error('Failed to load members from storage:', error);
    }
  }
}