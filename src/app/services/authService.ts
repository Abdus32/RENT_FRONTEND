import { mockApiCall, ApiResponse } from './api';

export interface AdminUser {
  id: string;
  username: string;
  email: string;
}

// Mock admin credentials (in production, this would be handled by backend)
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'admin123', // Change this to your desired password
  email: 'admin@rentalfamily.com',
  id: 'admin-001',
};

const AUTH_STORAGE_KEY = 'admin_auth_token';
const USER_STORAGE_KEY = 'admin_user';

/**
 * Authenticate admin user
 */
export async function loginAdmin(
  username: string,
  password: string
): Promise<ApiResponse<{ user: AdminUser; token: string }>> {
  await mockApiCall(null, 500);

  // Validate credentials
  if (
    username === ADMIN_CREDENTIALS.username &&
    password === ADMIN_CREDENTIALS.password
  ) {
    const user: AdminUser = {
      id: ADMIN_CREDENTIALS.id,
      username: ADMIN_CREDENTIALS.username,
      email: ADMIN_CREDENTIALS.email,
    };

    // Generate mock token
    const token = btoa(`${username}:${Date.now()}`);

    // Store in localStorage
    localStorage.setItem(AUTH_STORAGE_KEY, token);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));

    return {
      success: true,
      data: { user, token },
      message: 'Login successful',
    };
  }

  return {
    success: false,
    data: { user: null as any, token: '' },
    error: 'Invalid username or password',
  };
}

/**
 * Logout admin user
 */
export async function logoutAdmin(): Promise<void> {
  await mockApiCall(null, 200);
  localStorage.removeItem(AUTH_STORAGE_KEY);
  localStorage.removeItem(USER_STORAGE_KEY);
}

/**
 * Check if admin is authenticated
 */
export function isAuthenticated(): boolean {
  return !!localStorage.getItem(AUTH_STORAGE_KEY);
}

/**
 * Get current admin user
 */
export function getCurrentUser(): AdminUser | null {
  const userStr = localStorage.getItem(USER_STORAGE_KEY);
  if (!userStr) return null;

  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
}

/**
 * Verify admin session (for future backend integration)
 */
export async function verifySession(): Promise<
  ApiResponse<{ valid: boolean; user?: AdminUser }>
> {
  await mockApiCall(null, 300);

  const token = localStorage.getItem(AUTH_STORAGE_KEY);
  const user = getCurrentUser();

  if (token && user) {
    return {
      success: true,
      data: { valid: true, user },
    };
  }

  return {
    success: false,
    data: { valid: false },
    error: 'Session expired',
  };
}
