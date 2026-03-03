import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Calendar, Clock, MapPin, Phone, Mail } from 'lucide-react';
import { format, addDays } from 'date-fns';

// Mock booking data
const mockBookings = [
  {
    id: '1',
    memberName: 'Sarah Johnson',
    memberRole: 'Mother',
    memberImage: 'https://images.unsplash.com/photo-1763478868195-1c61e84a6949?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJtJTIwbW90aGVyJTIwc21pbGluZ3xlbnwxfHx8fDE3NzI1MzM4MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    occasion: 'Family Gathering',
    date: addDays(new Date(), 7),
    duration: 6,
    rentalType: 'hourly' as const,
    status: 'confirmed' as const,
    total: 270,
    bookingRef: 'RF-2026-001234',
  },
  {
    id: '2',
    memberName: 'Michael Chen',
    memberRole: 'Father',
    memberImage: 'https://images.unsplash.com/photo-1503160814947-656030efef06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBmYXRoZXIlMjBidXNpbmVzc21hbnxlbnwxfHx8fDE3NzI1MzM4MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    occasion: 'Graduation',
    date: addDays(new Date(), 21),
    duration: 1,
    rentalType: 'daily' as const,
    status: 'upcoming' as const,
    total: 385,
    bookingRef: 'RF-2026-001235',
  },
];

export function BookingsPage() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <Badge className="bg-green-100 text-green-800">Confirmed</Badge>;
      case 'upcoming':
        return <Badge className="bg-blue-100 text-blue-800">Upcoming</Badge>;
      case 'completed':
        return <Badge className="bg-gray-100 text-gray-800">Completed</Badge>;
      case 'cancelled':
        return <Badge className="bg-red-100 text-red-800">Cancelled</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl mb-2">My Bookings</h1>
        <p className="text-gray-600 mb-8">View and manage your family member rentals</p>

        {mockBookings.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h2 className="text-xl mb-2">No Bookings Yet</h2>
              <p className="text-gray-600 mb-6">
                You haven't made any bookings. Start browsing to find the perfect family member!
              </p>
              <Button>Browse Members</Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {mockBookings.map((booking) => (
              <Card key={booking.id}>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-32 h-32 flex-shrink-0 overflow-hidden rounded-lg">
                      <img
                        src={booking.memberImage}
                        alt={booking.memberName}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-semibold">{booking.memberName}</h3>
                            {getStatusBadge(booking.status)}
                          </div>
                          <p className="text-gray-600">{booking.memberRole}</p>
                        </div>
                        <div className="mt-2 md:mt-0 text-right">
                          <p className="text-sm text-gray-500">Booking Ref</p>
                          <p className="font-mono text-sm">{booking.bookingRef}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="flex items-start gap-3">
                          <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium">Date</p>
                            <p className="text-sm text-gray-600">
                              {format(booking.date, 'EEEE, MMMM d, yyyy')}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Clock className="w-5 h-5 text-gray-400 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium">Duration</p>
                            <p className="text-sm text-gray-600">
                              {booking.duration}{' '}
                              {booking.rentalType === 'hourly'
                                ? booking.duration === 1
                                  ? 'hour'
                                  : 'hours'
                                : 'day'}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium">Occasion</p>
                            <p className="text-sm text-gray-600">{booking.occasion}</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="w-5 h-5 flex items-center justify-center text-gray-400">
                            $
                          </div>
                          <div>
                            <p className="text-sm font-medium">Total Paid</p>
                            <p className="text-sm font-semibold text-green-600">
                              ${booking.total}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3 pt-4 border-t">
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                        <Button variant="outline" size="sm">
                          <Mail className="w-4 h-4 mr-2" />
                          Contact Member
                        </Button>
                        {booking.status === 'confirmed' && (
                          <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                            Cancel Booking
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <div className="mt-8 p-6 bg-blue-50 rounded-lg">
          <h3 className="font-semibold mb-2">Need Help?</h3>
          <p className="text-sm text-gray-700 mb-4">
            If you have any questions about your bookings or need to make changes, our support team is here to help.
          </p>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>1-800-RENT-FAM</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>support@rentafamily.com</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
