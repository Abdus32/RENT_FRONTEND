import { Users } from 'lucide-react';
import { Link } from 'react-router';

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-6 h-6 text-blue-600" />
              <span className="font-semibold">RentAFamily</span>
            </div>
            <p className="text-sm text-gray-600">
              Professional family member rental service for all your special occasions.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/browse" className="hover:text-blue-600">Browse Members</Link></li>
              <li><Link to="/browse" className="hover:text-blue-600">Parents</Link></li>
              <li><Link to="/browse" className="hover:text-blue-600">Siblings</Link></li>
              <li><Link to="/browse" className="hover:text-blue-600">Grandparents</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-blue-600">How It Works</a></li>
              <li><a href="#" className="hover:text-blue-600">FAQ</a></li>
              <li><a href="#" className="hover:text-blue-600">Contact Us</a></li>
              <li><a href="#" className="hover:text-blue-600">Safety Guidelines</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-blue-600">Terms of Service</a></li>
              <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-600">Cancellation Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-gray-600">
          <p>&copy; 2026 RentAFamily. All rights reserved.</p>
          <Link to="/admin/login" className="text-xs text-gray-400 hover:text-gray-600 mt-2 inline-block">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}