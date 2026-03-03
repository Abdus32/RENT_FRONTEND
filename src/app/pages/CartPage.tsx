import { Link, useNavigate } from 'react-router';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Trash2, ShoppingBag } from 'lucide-react';
import { format } from 'date-fns';

export function CartPage() {
  const { items, removeItem, getTotal } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl mb-2">Your Cart is Empty</h2>
          <p className="text-gray-600 mb-6">Start browsing to add family members to your cart</p>
          <Link to="/browse">
            <Button>Browse Members</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl mb-2">Shopping Cart</h1>
        <p className="text-gray-600 mb-8">{items.length} {items.length === 1 ? 'item' : 'items'} in your cart</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <div className="w-24 h-24 flex-shrink-0 overflow-hidden rounded-lg">
                      <img
                        src={item.memberImage}
                        alt={item.memberName}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex justify-between">
                        <div>
                          <h3 className="font-semibold">{item.memberName}</h3>
                          <p className="text-sm text-gray-600">{item.memberRole}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItem(index)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>

                      <div className="mt-3 space-y-1 text-sm">
                        <p className="text-gray-600">
                          <span className="font-medium">Occasion:</span> {item.occasion}
                        </p>
                        <p className="text-gray-600">
                          <span className="font-medium">Date:</span> {format(item.date, 'MMMM d, yyyy')}
                        </p>
                        <p className="text-gray-600">
                          <span className="font-medium">Duration:</span> {item.duration}{' '}
                          {item.rentalType === 'hourly' 
                            ? item.duration === 1 ? 'hour' : 'hours'
                            : 'day'}
                        </p>
                      </div>

                      <div className="mt-3 flex justify-between items-center">
                        <p className="text-sm text-gray-600">
                          ${item.rate} × {item.duration}
                        </p>
                        <p className="font-semibold">${item.rate * item.duration}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>${getTotal()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Service Fee</span>
                    <span>${(getTotal() * 0.1).toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between items-center">
                    <span className="font-semibold">Total</span>
                    <span className="text-2xl font-semibold">
                      ${(getTotal() * 1.1).toFixed(2)}
                    </span>
                  </div>
                </div>

                <Button 
                  className="w-full mb-3" 
                  size="lg"
                  onClick={() => navigate('/checkout')}
                >
                  Proceed to Checkout
                </Button>

                <Link to="/browse">
                  <Button variant="outline" className="w-full">
                    Continue Shopping
                  </Button>
                </Link>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-blue-800">
                  <p className="font-medium mb-1">Cancellation Policy</p>
                  <p className="text-xs">Free cancellation up to 24 hours before your booking</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
