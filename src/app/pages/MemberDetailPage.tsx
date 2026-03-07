import { useParams, useNavigate } from 'react-router';
import { useState } from 'react';
import { useMember } from '../hooks/useMembers';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Label } from '../components/ui/label';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Star, MapPin, Languages, Calendar, Clock, ShoppingCart, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export function MemberDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { member, loading, error } = useMember(id);

  const [date, setDate] = useState('');
  const [occasion, setOccasion] = useState('');
  const [duration, setDuration] = useState('4');
  const [rentalType, setRentalType] = useState<'hourly' | 'daily'>('hourly');
  const [notes, setNotes] = useState('');

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading member details...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <Alert variant="destructive" className="mb-4">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
          <Button onClick={() => navigate('/browse')} className="w-full">Browse Members</Button>
        </div>
      </div>
    );
  }

  // Not found state
  if (!member) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl mb-2">Member Not Found</h2>
          <p className="text-gray-600 mb-4">The family member you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/browse')}>Browse Members</Button>
        </div>
      </div>
    );
  }

  const calculatePrice = () => {
    const rate = rentalType === 'hourly' ? member.hourlyRate : member.dailyRate;
    const dur = rentalType === 'hourly' ? parseInt(duration) : 1;
    return rate * dur;
  };

  const handleAddToCart = () => {
    if (!date) {
      toast.error('Please select a date');
      return;
    }
    if (!occasion) {
      toast.error('Please select an occasion');
      return;
    }

    addItem({
      memberId: member.id,
      memberName: member.name,
      memberRole: member.role,
      memberImage: member.image,
      occasion,
      date: new Date(date),
      duration: rentalType === 'hourly' ? parseInt(duration) : 1,
      rate: rentalType === 'hourly' ? member.hourlyRate : member.dailyRate,
      rentalType,
    });

    toast.success(`${member.name} added to cart!`);
    navigate('/cart');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Image and Info */}
          <div>
            <div className="aspect-[3/4] overflow-hidden rounded-lg mb-6">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover"
              />
            </div>

            <Card className="mb-6">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold mb-2">{member.name}</h2>
                <p className="text-gray-600 mb-4">{member.role} • {member.age} years old</p>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{member.rating}</span>
                  </div>
                  <span className="text-gray-500">({member.reviewCount} reviews)</span>
                </div>

                <p className="text-gray-700 mb-6">{member.description}</p>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Availability
                    </h3>
                    <p className="text-gray-600">{member.availability}</p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <Languages className="w-4 h-4" />
                      Languages
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {member.languages.map((lang) => (
                        <Badge key={lang} variant="secondary">{lang}</Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Key Traits</h3>
                    <div className="flex flex-wrap gap-2">
                      {member.traits.map((trait) => (
                        <Badge key={trait} variant="outline">{trait}</Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Perfect For</h3>
                    <div className="flex flex-wrap gap-2">
                      {member.occasions.map((occ) => (
                        <Badge key={occ} className="bg-blue-100 text-blue-800 hover:bg-blue-200">
                          {occ}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Booking Form */}
          <div>
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <div className="mb-6">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl font-semibold">${member.hourlyRate}</span>
                    <span className="text-gray-600">per hour</span>
                  </div>
                  <div className="text-gray-600">
                    or ${member.dailyRate} per day (8 hours)
                  </div>
                </div>

                <form onSubmit={(e) => { e.preventDefault(); handleAddToCart(); }} className="space-y-4">
                  <div>
                    <Label htmlFor="occasion">Occasion *</Label>
                    <Select value={occasion} onValueChange={setOccasion} required>
                      <SelectTrigger id="occasion">
                        <SelectValue placeholder="Select an occasion" />
                      </SelectTrigger>
                      <SelectContent>
                        {member.occasions.map((occ) => (
                          <SelectItem key={occ} value={occ}>{occ}</SelectItem>
                        ))}
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="date">Date *</Label>
                    <Input
                      id="date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="rentalType">Rental Type</Label>
                    <Select 
                      value={rentalType} 
                      onValueChange={(value) => {
                        setRentalType(value as 'hourly' | 'daily');
                        if (value === 'daily') setDuration('1');
                      }}
                    >
                      <SelectTrigger id="rentalType">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hourly">Hourly</SelectItem>
                        <SelectItem value="daily">Daily (8 hours)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {rentalType === 'hourly' && (
                    <div>
                      <Label htmlFor="duration">Duration (hours)</Label>
                      <Select value={duration} onValueChange={setDuration}>
                        <SelectTrigger id="duration">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {[1, 2, 3, 4, 5, 6, 7, 8].map((hours) => (
                            <SelectItem key={hours} value={hours.toString()}>
                              {hours} {hours === 1 ? 'hour' : 'hours'}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  <div>
                    <Label htmlFor="notes">Special Requests (Optional)</Label>
                    <Textarea
                      id="notes"
                      placeholder="Any special requirements or notes..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={3}
                    />
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-gray-600">Total</span>
                      <span className="text-2xl font-semibold">${calculatePrice()}</span>
                    </div>
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Add to Cart
                  </Button>

                  <p className="text-xs text-gray-500 text-center">
                    You can review and modify your booking in the cart before checkout
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
