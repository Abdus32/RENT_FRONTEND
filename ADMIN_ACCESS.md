# Admin Panel Access

## How to Access

1. **Login Page**: Navigate to `/admin/login` or click the "Admin" link in the footer
2. **Credentials**:
   - Username: `admin`
   - Password: `admin123`

## Features

The admin dashboard includes:

### Dashboard (`/admin/dashboard`)
- **Statistics Overview**: Total bookings, revenue, active members, and applications
- **Recent Bookings**: View all customer bookings with status tracking
- **Member Applications**: Review new member registration applications
- **Quick Stats**: Pending bookings, confirmed bookings, and pending applications

### Member Management (`/admin/members`)
- **View All Members**: Browse all rental family members in a grid layout
- **Add New Members**: Create new family members with complete profiles
- **Edit Members**: Update any member's information including:
  - Personal details (name, age, role, availability)
  - Images and descriptions
  - Pricing (hourly/daily rates)
  - Ratings and review counts
  - Occasions, traits, and languages
- **Delete Members**: Remove members from the platform
- **Search & Filter**: Find members quickly by name, role, or description
- **Real-time Updates**: All changes persist and reflect immediately on the website

## Member Data Management

All member data is stored in localStorage and persists across sessions. Changes made in the admin panel will:
- ✅ Update the browse page
- ✅ Update individual member detail pages
- ✅ Update the homepage featured members
- ✅ Persist across page refreshes

## Security

⚠️ **Important**: This is a frontend-only authentication system for demonstration purposes.

For production use, you should:
- Implement proper backend authentication
- Use secure password hashing
- Add JWT or session tokens
- Implement role-based access control
- Add API security measures
- Store data in a real database instead of localStorage

## Customization

To change the admin credentials, edit `/src/app/services/authService.ts`:

```typescript
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'admin123', // Change this
  email: 'admin@rentalfamily.com',
  id: 'admin-001',
};
```