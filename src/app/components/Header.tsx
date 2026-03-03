import { Link } from 'react-router';
import { ShoppingCart, Users, Calendar, UserPlus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from './ui/button';

export function Header() {
  const { items } = useCart();

  return (
    <header className="border-b sticky top-0 bg-white z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <Users className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-semibold">RentAFamily</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="hover:text-blue-600 transition-colors">
              Home
            </Link>
            <Link to="/browse" className="hover:text-blue-600 transition-colors">
              Browse Members
            </Link>
            <Link to="/register-member" className="hover:text-blue-600 transition-colors">
              Become a Member
            </Link>
            <Link to="/bookings" className="hover:text-blue-600 transition-colors">
              My Bookings
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link to="/bookings">
              <Button variant="ghost" size="sm">
                <Calendar className="w-5 h-5 mr-2" />
                <span className="hidden sm:inline">Bookings</span>
              </Button>
            </Link>
            <Link to="/cart" className="relative">
              <Button variant="ghost" size="sm">
                <ShoppingCart className="w-5 h-5" />
                {items.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {items.length}
                  </span>
                )}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}