# Data Flow Architecture

## Overview

This document illustrates how data flows through the application from user interaction to data storage.

## Complete Data Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERACTION                         │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│                      PAGE COMPONENTS                             │
│  • HomePage                • BrowsePage                          │
│  • MemberDetailPage        • CartPage                            │
│  • CheckoutPage            • BookingsPage                        │
│  • RegisterMemberPage                                            │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│                      CUSTOM HOOKS                                │
│  • useMembers(filters)     → Fetch all members                  │
│  • useMember(id)           → Fetch single member                │
│  • useFeaturedMembers()    → Fetch featured members             │
│                                                                  │
│  Returns: { data, loading, error }                              │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│                         SERVICES                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  memberService.ts                                         │  │
│  │  • getMembers(filters)                                    │  │
│  │  • getMemberById(id)                                      │  │
│  │  • getFeaturedMembers(limit)                              │  │
│  │  • getMemberRoles()                                       │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  registrationService.ts                                   │  │
│  │  • submitMemberApplication(data)                          │  │
│  │  • getApplications()                                      │  │
│  │  • uploadMemberPhotos(files)                              │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  bookingService.ts                                        │  │
│  │  • createBookings(data)                                   │  │
│  │  • getBookings()                                          │  │
│  │  • getBookingById(id)                                     │  │
│  │  • cancelBooking(id)                                      │  │
│  │  • processPayment(amount, method)                         │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│                         API LAYER                                │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  api.ts                                                   │  │
│  │  • apiFetch<T>(endpoint, options)                         │  │
│  │  • mockApiCall<T>(data, delay)                            │  │
│  │  • ApiError handling                                      │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────────┬────────────────────────────────────┘
                             │
                    ┌────────┴────────┐
                    │                 │
            ┌───────▼──────┐   ┌─────▼──────┐
            │   CURRENT    │   │   FUTURE   │
            │  (Mock Data) │   │ (Real API) │
            └───────┬──────┘   └─────┬──────┘
                    │                 │
         ┌──────────▼──────┐   ┌─────▼──────────┐
         │  In-Memory      │   │  REST API      │
         │  MOCK_MEMBERS   │   │  GET /members  │
         │                 │   │  POST /bookings│
         │  localStorage   │   │  etc.          │
         │  - applications │   │                │
         │  - bookings     │   │  Database      │
         └─────────────────┘   │  - PostgreSQL  │
                               │  - MongoDB     │
                               │  - Supabase    │
                               └────────────────┘
```

## Detailed Flow Examples

### Example 1: Browsing Members

```
User opens /browse
        ↓
BrowsePage.tsx renders
        ↓
Calls useMembers({ role: 'Mother', sortBy: 'rating' })
        ↓
Hook sets loading = true
        ↓
Hook calls getMembers(filters) from memberService
        ↓
Service calls mockApiCall() to simulate delay
        ↓
Service filters MOCK_MEMBERS array
        ↓
Returns filtered array
        ↓
Hook sets members = data, loading = false
        ↓
Page re-renders with member cards
        ↓
User sees results
```

### Example 2: Viewing Member Detail

```
User clicks on member card
        ↓
Navigate to /member/123
        ↓
MemberDetailPage.tsx renders
        ↓
Calls useMember('123')
        ↓
Hook sets loading = true → Shows spinner
        ↓
Hook calls getMemberById('123') from memberService
        ↓
Service simulates API delay (300ms)
        ↓
Service finds member in MOCK_MEMBERS
        ↓
Returns member object
        ↓
Hook sets member = data, loading = false
        ↓
Page renders member profile
        ↓
User can book the member
```

### Example 3: Submitting Registration

```
User fills registration form
        ↓
Clicks "Submit Application"
        ↓
RegisterMemberPage.tsx handleSubmit()
        ↓
Sets isSubmitting = true → Button shows spinner
        ↓
Calls submitMemberApplication(formData)
        ↓
Service simulates API delay (500ms)
        ↓
Service generates applicationId
        ↓
Service saves to localStorage
        ↓
Returns { success: true, data: { applicationId } }
        ↓
Page shows success toast
        ↓
Navigates to home page
```

### Example 4: Creating Booking

```
User completes checkout form
        ↓
CheckoutPage.tsx handleSubmit()
        ↓
Sets isProcessing = true
        ↓
Step 1: Call processPayment(amount, method)
        ↓
Service simulates payment processing (1500ms)
        ↓
Returns { success: true, data: { transactionId } }
        ↓
Step 2: Call createBookings(checkoutData)
        ↓
Service creates booking objects
        ↓
Service saves to localStorage
        ↓
Returns { success: true, data: { bookingIds, totalAmount } }
        ↓
Page clears cart
        ↓
Shows success toast
        ↓
Navigates to /bookings
```

## State Management Flow

### Cart Context (Global State)

```
┌─────────────────────────────────────────────┐
│          CartContext.tsx                    │
│  State:                                     │
│    • items: CartItem[]                      │
│                                             │
│  Actions:                                   │
│    • addItem(item)                          │
│    • removeItem(index)                      │
│    • clearCart()                            │
│    • getTotal()                             │
└───────────────┬─────────────────────────────┘
                │
    ┌───────────┼───────────┐
    ↓           ↓           ↓
MemberDetail  CartPage  CheckoutPage
   (add)      (view)    (checkout)
```

### Loading States

Every data fetch follows this pattern:

```typescript
const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  async function fetchData() {
    try {
      setLoading(true);
      const result = await serviceFunction();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
  fetchData();
}, [dependencies]);
```

## Production Data Flow (Future)

When connected to real backend:

```
┌─────────────┐
│  Frontend   │
│   (React)   │
└──────┬──────┘
       │
       │ HTTPS
       ↓
┌─────────────┐
│   API       │
│  Gateway    │
│  (Express/  │
│   FastAPI)  │
└──────┬──────┘
       │
   ┌───┴───┐
   │       │
   ↓       ↓
┌──────┐ ┌──────┐
│ Auth │ │Cache │
│      │ │Redis │
└──┬───┘ └──────┘
   │
   ↓
┌──────────────┐
│  Database    │
│  PostgreSQL/ │
│  MongoDB     │
└──────────────┘
```

### Backend Request Flow

```
Frontend Request (GET /api/members?role=Mother)
        ↓
API Gateway receives request
        ↓
Authentication middleware checks token
        ↓
Authorization middleware checks permissions
        ↓
Validation middleware validates query params
        ↓
Controller calls service layer
        ↓
Service queries database
        ↓
Database returns results
        ↓
Service transforms data
        ↓
Controller sends response
        ↓
Frontend receives data
        ↓
Hook updates state
        ↓
Component re-renders
```

## Error Flow

```
Service throws error
        ↓
Hook catches error
        ↓
Sets error state
        ↓
Component renders error UI
        ↓
Shows user-friendly message
        ↓
Optionally shows retry button
```

## Type Safety Flow

```
TypeScript Interface (member.ts)
        ↓
Service uses type for return value
        ↓
Hook infers type from service
        ↓
Component gets typed data
        ↓
TypeScript prevents type errors
        ↓
Runtime safety guaranteed
```

## Summary

**Current Architecture Benefits:**

1. ✅ **Separation of Concerns** - Each layer has single responsibility
2. ✅ **Type Safety** - TypeScript throughout the stack
3. ✅ **Testability** - Each layer can be tested independently
4. ✅ **Maintainability** - Changes isolated to specific files
5. ✅ **Scalability** - Easy to swap implementations
6. ✅ **Developer Experience** - Clear patterns to follow

**Migration Path:**

```
Mock Data → REST API → GraphQL → Microservices
  (Now)      (Easy)    (Medium)   (Advanced)
```

The architecture supports any of these backend approaches without UI changes!
