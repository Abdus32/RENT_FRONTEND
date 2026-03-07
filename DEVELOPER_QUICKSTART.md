# Developer Quick Start Guide

## Overview

This rental family member e-commerce platform is now fully backend-ready with a clean service layer architecture. Data flows through mock APIs that can be easily swapped with real backend calls.

## Architecture at a Glance

```
┌─────────────┐
│   Pages     │ (UI Components)
└──────┬──────┘
       │
       ↓
┌─────────────┐
│   Hooks     │ (useMembers, useMember, etc.)
└──────┬──────┘
       │
       ↓
┌─────────────┐
│  Services   │ (memberService, bookingService, etc.)
└──────┬──────┘
       │
       ↓
┌─────────────┐
│  Mock Data  │ (Will be Real API)
└─────────────┘
```

## Quick Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Working with the Service Layer

### Fetching Members

```typescript
import { useMembers } from '../hooks/useMembers';

function MyComponent() {
  const { members, loading, error } = useMembers({
    search: 'mother',
    role: 'Mother',
    sortBy: 'rating'
  });

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  
  return <MemberList members={members} />;
}
```

### Fetching Single Member

```typescript
import { useMember } from '../hooks/useMembers';

function MemberDetail() {
  const { id } = useParams();
  const { member, loading, error } = useMember(id);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  if (!member) return <NotFound />;
  
  return <MemberProfile member={member} />;
}
```

### Submitting Forms

```typescript
import { submitMemberApplication } from '../services/registrationService';

async function handleSubmit(data) {
  try {
    setLoading(true);
    const response = await submitMemberApplication(data);
    
    if (response.success) {
      toast.success('Application submitted!');
      navigate('/');
    }
  } catch (error) {
    toast.error('Failed to submit application');
  } finally {
    setLoading(false);
  }
}
```

## Data Storage (Current)

### Members
- Location: `/src/app/services/memberService.ts`
- Storage: In-memory mock array
- Replace with: `GET /api/members`

### Applications
- Location: `localStorage` key: `memberApplications`
- Replace with: `POST /api/applications`

### Bookings  
- Location: `localStorage` key: `bookings`
- Replace with: `POST /api/bookings`, `GET /api/bookings`

## Adding a New Service Function

1. Define the function in the appropriate service file
2. Add TypeScript types
3. Implement mock version
4. Use in components via hooks (if needed)

Example:

```typescript
// In /src/app/services/memberService.ts

export async function searchMembers(query: string): Promise<Member[]> {
  // Mock implementation
  await mockApiCall(null);
  return MOCK_MEMBERS.filter(m => 
    m.name.toLowerCase().includes(query.toLowerCase())
  );
  
  // Production implementation (comment out mock above):
  // const response = await apiFetch<Member[]>(`/members/search?q=${query}`);
  // return response.data;
}
```

## Common Patterns

### Pattern 1: List with Filters

```typescript
const [filters, setFilters] = useState({ role: 'all', sortBy: 'rating' });
const { members, loading, error } = useMembers(filters);
```

### Pattern 2: Detail View

```typescript
const { id } = useParams();
const { member, loading, error } = useMember(id);
```

### Pattern 3: Form Submission

```typescript
const [isSubmitting, setIsSubmitting] = useState(false);

const handleSubmit = async (data) => {
  setIsSubmitting(true);
  try {
    await serviceFunction(data);
    // Success handling
  } catch (err) {
    // Error handling
  } finally {
    setIsSubmitting(false);
  }
};
```

### Pattern 4: Async Action with Feedback

```typescript
async function handleAction(id: string) {
  try {
    setLoading(true);
    await actionService(id);
    toast.success('Action completed!');
    await refreshData(); // Re-fetch
  } catch (error) {
    toast.error('Action failed');
  } finally {
    setLoading(false);
  }
}
```

## Environment Variables

Create a `.env` file in the root:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3000/api

# Optional: Feature Flags
VITE_ENABLE_ANALYTICS=false
VITE_ENABLE_PAYMENTS=true
```

Access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_BASE_URL;
```

## TypeScript Types

All types are in `/src/app/types/member.ts`:

```typescript
import { Member, MemberApplication } from '../types/member';

function myFunction(member: Member): void {
  // TypeScript will enforce the Member interface
}
```

## Testing Strategy

### Unit Tests (Services)
```typescript
import { getMembers } from '../services/memberService';

test('getMembers filters by role', async () => {
  const members = await getMembers({ role: 'Mother' });
  expect(members.every(m => m.role === 'Mother')).toBe(true);
});
```

### Integration Tests (Hooks)
```typescript
import { renderHook, waitFor } from '@testing-library/react';
import { useMembers } from '../hooks/useMembers';

test('useMembers loads data', async () => {
  const { result } = renderHook(() => useMembers());
  
  await waitFor(() => {
    expect(result.current.loading).toBe(false);
  });
  
  expect(result.current.members.length).toBeGreaterThan(0);
});
```

## Debugging Tips

### Check Network Calls
All service functions simulate 300-1500ms delay. Look for:
```typescript
await mockApiCall(null, 300); // This simulates API call
```

### Check localStorage
```javascript
// View applications
console.log(localStorage.getItem('memberApplications'));

// View bookings
console.log(localStorage.getItem('bookings'));

// Clear all data
localStorage.clear();
```

### Enable Verbose Logging
Add to any service:
```typescript
console.log('[Service] Fetching members with filters:', filters);
console.log('[Service] Response:', data);
```

## File Organization

```
src/app/
├── services/       # API calls (replace mock with real)
├── hooks/          # React hooks for data fetching
├── types/          # TypeScript interfaces
├── pages/          # Page components
├── components/     # Reusable components
└── context/        # React context (Cart, Auth, etc.)
```

## Common Tasks

### Add a New Filter Option

1. Update `MemberFilters` type in `/src/app/services/memberService.ts`
2. Update `getMembers()` to handle the new filter
3. Add UI controls in `BrowsePage.tsx`

### Add a New Member Field

1. Update `Member` interface in `/src/app/types/member.ts`
2. Update mock data in `/src/app/services/memberService.ts`
3. Update UI in `MemberCard.tsx` and `MemberDetailPage.tsx`

### Add a New Page

1. Create page in `/src/app/pages/MyNewPage.tsx`
2. Use hooks to fetch data
3. Add route in `/src/app/routes.ts`
4. Add navigation links

## Performance Considerations

### Memoization
```typescript
const filteredMembers = useMemo(() => {
  return members.filter(/* expensive operation */);
}, [members, filterDependencies]);
```

### Debounced Search
```typescript
const [searchQuery, setSearchQuery] = useState('');
const debouncedQuery = useDebounce(searchQuery, 300);
const { members } = useMembers({ search: debouncedQuery });
```

## Ready for Production?

Before deploying:

1. ✅ Replace all mock services with real API calls
2. ✅ Set up environment variables for production
3. ✅ Add authentication/authorization
4. ✅ Set up error tracking (Sentry, etc.)
5. ✅ Add analytics
6. ✅ Test all error states
7. ✅ Optimize bundle size
8. ✅ Add proper SEO meta tags

## Getting Help

- **API Integration**: See `/API_INTEGRATION_GUIDE.md`
- **Architecture Overview**: See `/BACKEND_READY_SUMMARY.md`
- **Component Library**: Check `/src/app/components/ui/` (shadcn)

## Key Principles

1. **Never import data directly in pages** - Always use hooks
2. **Always handle loading and error states** - Better UX
3. **Keep services pure** - No UI logic in services
4. **Type everything** - TypeScript prevents bugs
5. **Mock realistically** - Include delays, simulate errors occasionally

---

Happy coding! 🚀
