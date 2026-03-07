import { Link } from 'react-router';
import { Heart, Shield, Clock, Users, UserPlus, DollarSign, Loader2 } from 'lucide-react';
import { useFeaturedMembers } from '../hooks/useMembers';
import { MemberCard } from '../components/MemberCard';
import { Button } from '../components/ui/button';
import { Alert, AlertDescription } from '../components/ui/alert';

export function HomePage() {
  const { members: featuredMembers, loading, error } = useFeaturedMembers(4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-br from-blue-600 to-purple-600 text-white py-20 md:py-32"
        style={{
          backgroundImage: `linear-gradient(rgba(37, 99, 235, 0.9), rgba(147, 51, 234, 0.9)), url('https://images.unsplash.com/photo-1771923892021-e94fcc4895cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGZhbWlseSUyMGdhdGhlcmluZyUyMGhvbWV8ZW58MXx8fHwxNzcyNTMzODQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl mb-6">
            Rent the Perfect Family Member
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-blue-50">
            Professional family member rental service for weddings, holidays, events, and special occasions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/browse">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                Browse All Members
              </Button>
            </Link>
            <Link to="/register-member">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border-white">
                <UserPlus className="w-5 h-5 mr-2" />
                Become a Member
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Verified Professionals</h3>
              <p className="text-sm text-gray-600">All members are background-checked and verified</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
                <Heart className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Perfect Match</h3>
              <p className="text-sm text-gray-600">Find the right fit for any occasion</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <Clock className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Flexible Booking</h3>
              <p className="text-sm text-gray-600">Book by the hour or for the entire day</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
                <Users className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">Experienced</h3>
              <p className="text-sm text-gray-600">Professional actors with years of experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Members */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">Featured Family Members</h2>
            <p className="text-lg text-gray-600">Meet some of our most popular rental family members</p>
          </div>

          {loading && (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
              <span className="ml-3 text-gray-600">Loading featured members...</span>
            </div>
          )}

          {error && (
            <Alert variant="destructive" className="mb-8">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {!loading && !error && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {featuredMembers.map((member) => (
                  <MemberCard key={member.id} member={member} />
                ))}
              </div>

              <div className="text-center">
                <Link to="/browse">
                  <Button size="lg">View All Members</Button>
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Become a Member CTA */}
      <section 
        className="py-20 relative"
        style={{
          backgroundImage: `linear-gradient(rgba(16, 185, 129, 0.9), rgba(5, 150, 105, 0.9)), url('https://images.unsplash.com/photo-1605650836938-9925888f7321?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBjZWxlYnJhdGlvbiUyMGRpbm5lcnxlbnwxfHx8fDE3NzI1MzM4NDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
                  <UserPlus className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-3xl md:text-4xl mb-4">Want to Earn Extra Income?</h2>
                <p className="text-lg text-gray-600 mb-6">
                  Join our platform as a rental family member and bring joy to families while earning great money. Flexible schedule, competitive rates, and a rewarding experience.
                </p>
                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <DollarSign className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold">Earn $25-$60 per hour</p>
                      <p className="text-sm text-gray-600">Set your own competitive rates</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Clock className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold">Flexible Schedule</p>
                      <p className="text-sm text-gray-600">Choose when and how often you work</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Heart className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold">Rewarding Work</p>
                      <p className="text-sm text-gray-600">Make meaningful connections and memories</p>
                    </div>
                  </div>
                </div>
                <Link to="/register-member">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700">
                    <UserPlus className="w-5 h-5 mr-2" />
                    Apply to Become a Member
                  </Button>
                </Link>
              </div>
              <div className="hidden lg:block">
                <div className="bg-green-50 rounded-xl p-8">
                  <h3 className="text-xl font-semibold mb-4">Requirements:</h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>Must be 18 years or older</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>Pass a background check</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>Have acting or performance experience (preferred)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>Excellent communication skills</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>Professional appearance and demeanor</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>Reliable and punctual</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">How It Works</h2>
            <p className="text-lg text-gray-600">Rent a family member in three simple steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-semibold mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold mb-3">Browse & Select</h3>
              <p className="text-gray-600">
                Browse our diverse selection of professional family members and find the perfect match for your occasion.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-semibold mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold mb-3">Book & Customize</h3>
              <p className="text-gray-600">
                Select your date, duration, and specific requirements. Customize the experience to fit your needs.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-semibold mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold mb-3">Enjoy Your Event</h3>
              <p className="text-gray-600">
                Meet your rental family member and enjoy a perfect event with authentic family presence and support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-4">Ready to Find Your Perfect Match?</h2>
          <p className="text-xl mb-8 text-blue-50">
            Join thousands of satisfied customers who have found the perfect family member for their special occasions.
          </p>
          <Link to="/browse">
            <Button size="lg" variant="secondary">
              Start Browsing Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}