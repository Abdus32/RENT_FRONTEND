# API Integration Guide

This document explains how the application is structured for easy backend integration.

## Architecture Overview

The application now uses a **service layer architecture** that abstracts all data operations. This makes it simple to swap mock data with real API calls.

## Directory Structure

```
src/app/
├── services/           # API service layer
│   ├── api.ts         # Base API configuration and utilities
│   ├── memberService.ts        # Member-related API calls
│   └── registrationService.ts  # Registration API calls
├── hooks/             # React hooks for data fetching
│   └── useMembers.ts  # Custom hooks for member data
├── types/             # TypeScript interfaces
│   └── member.ts      # Member and application types
└── pages/             # Updated to use services
```

## Service Layer

### 1. Base API (`/src/app/services/api.ts`)

Contains:
- API base URL configuration
- Generic fetch wrapper
- Error handling utilities
- Mock API call simulator

**Key Functions:**
- `apiFetch<T>()` - Generic API request function
- `mockApiCall<T>()` - Simulates network delay for development

### 2. Member Service (`/src/app/services/memberService.ts`)

Handles all member-related operations:

**Functions:**
- `getMembers(filters?)` → `Member[]`
- `getMemberById(id)` → `Member | null`
- `getFeaturedMembers(limit)` → `Member[]`
- `getMemberRoles()` → `string[]`

**Current Implementation:** Uses mock data
**Production:** Will call REST API endpoints

Example production endpoint mapping:
```typescript
getMembers(filters) 
  → GET /api/members?search=...&role=...&sortBy=...

getMemberById(id)
  → GET /api/members/:id
```

### 3. Registration Service (`/src/app/services/registrationService.ts`)

Handles member registration:

**Functions:**
- `submitMemberApplication(data)` → `ApiResponse<{applicationId: string}>`
- `getApplications()` → `MemberApplication[]`
- `uploadMemberPhotos(files)` → `ApiResponse<{urls: string[]}>`

**Current Implementation:** Stores in localStorage
**Production:** Will POST to backend API

## Custom Hooks

### `useMembers(filters?)`

Fetches members with optional filtering:
```typescript
const { members, loading, error } = useMembers({
  search: 'John',
  role: 'Father',
  sortBy: 'rating'
});
```

### `useMember(id)`

Fetches a single member by ID:
```typescript
const { member, loading, error } = useMember('123');
```

### `useFeaturedMembers(limit)`

Fetches featured members:
```typescript
const { members, loading, error } = useFeaturedMembers(4);
```

## How to Integrate a Real Backend

### Step 1: Update Environment Variables

Create a `.env` file:
```
VITE_API_BASE_URL=https://your-api.com/api
```

### Step 2: Replace Mock Implementations

In `/src/app/services/memberService.ts`, replace:

```typescript
// FROM (Mock):
export async function getMembers(filters?: MemberFilters): Promise<Member[]> {
  await mockApiCall(null);
  // ... filtering logic on MOCK_MEMBERS
  return filtered;
}

// TO (Real API):
export async function getMembers(filters?: MemberFilters): Promise<Member[]> {
  const response = await apiFetch<Member[]>('/members', {
    method: 'GET',
    // Add query parameters from filters
  });
  return response.data;
}
```

### Step 3: Backend API Endpoints Required

#### Members API

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/members` | GET | Get all members with filters |
| `/api/members/:id` | GET | Get single member |
| `/api/members/featured` | GET | Get featured members |
| `/api/members/roles` | GET | Get unique roles |

**Query Parameters for `/api/members`:**
- `search` - Search query string
- `role` - Filter by role
- `minRate`, `maxRate` - Price range
- `sortBy` - Sort option (rating, price-low, price-high, reviews)

#### Applications API

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/applications` | POST | Submit member application |
| `/api/applications` | GET | Get all applications (admin) |
| `/api/upload` | POST | Upload member photos |

### Step 4: Authentication (If Needed)

Add authentication tokens to requests:

```typescript
export async function apiFetch<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  const token = localStorage.getItem('authToken');
  
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : '',
      ...options?.headers,
    },
  });
  // ... rest of implementation
}
```

## TypeScript Interfaces

All data types are defined in `/src/app/types/member.ts`:

```typescript
interface Member {
  id: string;
  name: string;
  age: number;
  role: string;
  image: string;
  description: string;
  hourlyRate: number;
  dailyRate: number;
  rating: number;
  reviewCount: number;
  occasions: string[];
  traits: string[];
  languages: string[];
  availability: string;
}

interface MemberApplication {
  // All registration form fields
  status?: 'pending' | 'approved' | 'rejected';
  submittedAt?: Date;
}
```

## Loading & Error States

All pages handle three states:

1. **Loading:** Shows spinner with message
2. **Error:** Shows error alert with retry option
3. **Success:** Renders data

Example:
```typescript
const { members, loading, error } = useMembers();

if (loading) return <LoadingSpinner />;
if (error) return <ErrorMessage error={error} />;
return <MembersList members={members} />;
```

## Local Development

Currently, the app works fully offline using:
- Mock data in service files
- localStorage for registration applications
- Simulated API delays (300ms)

## Data Persistence Options

### Current (Mock):
- Static member data in code
- Registration applications in localStorage

### Production Options:

1. **REST API + Database**
   - Backend: Node.js/Express, Django, Rails, etc.
   - Database: PostgreSQL, MongoDB, etc.

2. **Firebase/Supabase**
   - Real-time database
   - Built-in authentication
   - File storage for images

3. **GraphQL API**
   - More flexible querying
   - Reduced over-fetching

## Testing Backend Integration

1. Start with one endpoint (e.g., `getMembers`)
2. Replace mock implementation
3. Test loading, success, and error states
4. Verify filtering and sorting work correctly
5. Move to next endpoint

## Notes

- All mock data is in service files, not in components
- Components only use hooks, never import services directly
- Error handling is consistent across all API calls
- Loading states prevent UI flashing
- TypeScript ensures type safety end-to-end
