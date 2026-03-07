import { mockApiCall, ApiResponse } from './api';
import { CartItem } from '../context/CartContext';

export interface Booking {
  id: string;
  memberId: string;
  memberName: string;
  memberRole: string;
  memberImage: string;
  occasion: string;
  date: Date;
  duration: number;
  rate: number;
  rentalType: 'hourly' | 'daily';
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  bookingDate: Date;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
}

export interface CheckoutData {
  items: CartItem[];
  customerInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address?: string;
    city?: string;
    state?: string;
    zip?: string;
  };
  paymentMethod: string;
  specialRequests?: string;
}

/**
 * Create bookings from cart items
 * In production, this would call: POST /api/bookings
 */
export async function createBookings(
  checkoutData: CheckoutData
): Promise<ApiResponse<{ bookingIds: string[]; totalAmount: number }>> {
  // Simulate API call
  await mockApiCall(null, 800);

  const bookingIds: string[] = [];
  let totalAmount = 0;

  // Create bookings from cart items
  const bookings: Booking[] = checkoutData.items.map((item) => {
    const bookingId = `booking_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    bookingIds.push(bookingId);
    
    const totalPrice = item.rate * item.duration;
    totalAmount += totalPrice;

    return {
      id: bookingId,
      memberId: item.memberId,
      memberName: item.memberName,
      memberRole: item.memberRole,
      memberImage: item.memberImage,
      occasion: item.occasion,
      date: item.date,
      duration: item.duration,
      rate: item.rate,
      rentalType: item.rentalType,
      totalPrice,
      status: 'confirmed',
      bookingDate: new Date(),
      customerName: `${checkoutData.customerInfo.firstName} ${checkoutData.customerInfo.lastName}`,
      customerEmail: checkoutData.customerInfo.email,
      customerPhone: checkoutData.customerInfo.phone,
    };
  });

  // Store in localStorage for demo
  const existingBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
  existingBookings.push(...bookings);
  localStorage.setItem('bookings', JSON.stringify(existingBookings));

  return {
    success: true,
    data: { bookingIds, totalAmount },
    message: 'Bookings created successfully',
  };
}

/**
 * Get all bookings for the current user
 * In production, this would call: GET /api/bookings
 */
export async function getBookings(): Promise<Booking[]> {
  await mockApiCall(null);

  const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
  
  // Convert date strings back to Date objects
  return bookings.map((booking: any) => ({
    ...booking,
    date: new Date(booking.date),
    bookingDate: new Date(booking.bookingDate),
  }));
}

/**
 * Get a single booking by ID
 * In production, this would call: GET /api/bookings/:id
 */
export async function getBookingById(id: string): Promise<Booking | null> {
  await mockApiCall(null);

  const bookings = await getBookings();
  return bookings.find((b) => b.id === id) || null;
}

/**
 * Cancel a booking
 * In production, this would call: PATCH /api/bookings/:id/cancel
 */
export async function cancelBooking(
  id: string
): Promise<ApiResponse<{ booking: Booking }>> {
  await mockApiCall(null, 500);

  const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
  const index = bookings.findIndex((b: Booking) => b.id === id);

  if (index === -1) {
    throw new Error('Booking not found');
  }

  bookings[index].status = 'cancelled';
  localStorage.setItem('bookings', JSON.stringify(bookings));

  return {
    success: true,
    data: { booking: bookings[index] },
    message: 'Booking cancelled successfully',
  };
}

/**
 * Process payment
 * In production, this would integrate with payment gateway
 * Example: Stripe, PayPal, etc.
 */
export async function processPayment(
  amount: number,
  paymentMethod: string,
  paymentDetails: any
): Promise<ApiResponse<{ transactionId: string }>> {
  // Simulate payment processing
  await mockApiCall(null, 1500);

  // In production, this would call payment gateway API
  const transactionId = `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  return {
    success: true,
    data: { transactionId },
    message: 'Payment processed successfully',
  };
}
