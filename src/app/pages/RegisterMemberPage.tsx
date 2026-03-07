import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Checkbox } from '../components/ui/checkbox';
import { Badge } from '../components/ui/badge';
import { UserPlus, Upload, X, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { submitMemberApplication } from '../services/registrationService';

const roleOptions = [
  'Mother', 'Father', 'Sister', 'Brother', 
  'Grandmother', 'Grandfather', 'Aunt', 'Uncle',
  'Cousin', 'Younger Brother', 'Younger Sister', 
  'Father-in-Law', 'Mother-in-Law', 'Son', 'Daughter'
];

const occasionOptions = [
  'Family Gatherings', 'Weddings', 'Graduations', 'Holidays',
  'Corporate Events', 'Birthdays', 'Casual Gatherings', 'Shopping Trips',
  'Sports Events', 'Cultural Events', 'Business Dinners', 'BBQ Events',
  'Concerts', 'Travel', 'Movie Nights', 'School Events'
];

const traitOptions = [
  'Caring', 'Patient', 'Great Cook', 'Good Listener',
  'Professional', 'Wise', 'Authoritative', 'Supportive',
  'Energetic', 'Fun', 'Creative', 'Social',
  'Athletic', 'Tech-Savvy', 'Humorous', 'Protective',
  'Traditional', 'Storyteller', 'Excellent Baker',
  'Sophisticated', 'Fashionable', 'Adventurous', 'Generous',
  'Funny', 'Handy', 'Down-to-earth', 'Relatable',
  'Trustworthy', 'Respectful', 'Eager to Learn'
];

const languageOptions = [
  'English', 'Spanish', 'Mandarin', 'French', 'German',
  'Italian', 'Japanese', 'Korean', 'Portuguese', 'Arabic',
  'Hindi', 'Russian', 'Other'
];

export function RegisterMemberPage() {
  const navigate = useNavigate();
  const [selectedTraits, setSelectedTraits] = useState<string[]>([]);
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    age: '',
    gender: '',
    role: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    height: '',
    weight: '',
    ethnicity: '',
    hairColor: '',
    eyeColor: '',
    description: '',
    experience: '',
    hourlyRate: '',
    dailyRate: '',
    availability: '',
    education: '',
    occupation: '',
    hobbies: '',
    specialSkills: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const toggleTrait = (trait: string) => {
    setSelectedTraits(prev =>
      prev.includes(trait) ? prev.filter(t => t !== trait) : [...prev, trait]
    );
  };

  const toggleOccasion = (occasion: string) => {
    setSelectedOccasions(prev =>
      prev.includes(occasion) ? prev.filter(o => o !== occasion) : [...prev, occasion]
    );
  };

  const toggleLanguage = (language: string) => {
    setSelectedLanguages(prev =>
      prev.includes(language) ? prev.filter(l => l !== language) : [...prev, language]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedTraits.length === 0) {
      toast.error('Please select at least one trait');
      return;
    }
    if (selectedOccasions.length === 0) {
      toast.error('Please select at least one occasion type');
      return;
    }
    if (selectedLanguages.length === 0) {
      toast.error('Please select at least one language');
      return;
    }

    try {
      setIsSubmitting(true);

      // Submit application through the API service
      const response = await submitMemberApplication({
        firstName: formData.firstName,
        lastName: formData.lastName,
        age: parseInt(formData.age),
        gender: formData.gender,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        zip: formData.zip,
        height: parseInt(formData.height),
        weight: parseInt(formData.weight),
        ethnicity: formData.ethnicity,
        hairColor: formData.hairColor,
        eyeColor: formData.eyeColor,
        role: formData.role,
        education: formData.education,
        occupation: formData.occupation,
        experience: formData.experience,
        description: formData.description,
        traits: selectedTraits,
        languages: selectedLanguages,
        occasions: selectedOccasions,
        hobbies: formData.hobbies,
        specialSkills: formData.specialSkills,
        availability: formData.availability,
        hourlyRate: parseInt(formData.hourlyRate),
        dailyRate: parseInt(formData.dailyRate),
      });

      if (response.success) {
        toast.success('Application submitted successfully! We will review your profile and contact you within 3-5 business days.');
        navigate('/');
      }
    } catch (error) {
      toast.error('Failed to submit application. Please try again.');
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-600 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <UserPlus className="w-16 h-16 mx-auto mb-4" />
          <h1 className="text-3xl md:text-4xl mb-3">Become a Rental Family Member</h1>
          <p className="text-xl text-blue-50">
            Join our platform and earn money by bringing joy to families and events
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Personal Information */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-6">Personal Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="age">Age *</Label>
                  <Input
                    id="age"
                    name="age"
                    type="number"
                    min="16"
                    max="99"
                    value={formData.age}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="gender">Gender *</Label>
                  <Select value={formData.gender} onValueChange={(value) => handleSelectChange('gender', value)} required>
                    <SelectTrigger id="gender">
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="non-binary">Non-Binary</SelectItem>
                      <SelectItem value="prefer-not-to-say">Prefer Not to Say</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Address */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-6">Address</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="address">Street Address *</Label>
                  <Input
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">State *</Label>
                    <Input
                      id="state"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="zip">ZIP Code *</Label>
                    <Input
                      id="zip"
                      name="zip"
                      value={formData.zip}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Physical Attributes */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-6">Physical Attributes</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="height">Height (in cm) *</Label>
                  <Input
                    id="height"
                    name="height"
                    type="number"
                    placeholder="e.g., 175"
                    value={formData.height}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="weight">Weight (in kg) *</Label>
                  <Input
                    id="weight"
                    name="weight"
                    type="number"
                    placeholder="e.g., 70"
                    value={formData.weight}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="ethnicity">Ethnicity</Label>
                  <Input
                    id="ethnicity"
                    name="ethnicity"
                    placeholder="e.g., Caucasian, Asian, Hispanic"
                    value={formData.ethnicity}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <Label htmlFor="hairColor">Hair Color</Label>
                  <Input
                    id="hairColor"
                    name="hairColor"
                    placeholder="e.g., Brown, Black, Blonde"
                    value={formData.hairColor}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <Label htmlFor="eyeColor">Eye Color</Label>
                  <Input
                    id="eyeColor"
                    name="eyeColor"
                    placeholder="e.g., Blue, Brown, Green"
                    value={formData.eyeColor}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Professional Details */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-6">Professional Details</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="role">Preferred Role *</Label>
                  <Select value={formData.role} onValueChange={(value) => handleSelectChange('role', value)} required>
                    <SelectTrigger id="role">
                      <SelectValue placeholder="Select role you want to offer" />
                    </SelectTrigger>
                    <SelectContent>
                      {roleOptions.map(role => (
                        <SelectItem key={role} value={role}>{role}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="education">Education Level</Label>
                  <Input
                    id="education"
                    name="education"
                    placeholder="e.g., Bachelor's Degree in Psychology"
                    value={formData.education}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <Label htmlFor="occupation">Current Occupation</Label>
                  <Input
                    id="occupation"
                    name="occupation"
                    placeholder="e.g., Teacher, Actor, Consultant"
                    value={formData.occupation}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <Label htmlFor="experience">Acting/Performance Experience *</Label>
                  <Textarea
                    id="experience"
                    name="experience"
                    placeholder="Describe your acting experience, previous roles, or relevant experience..."
                    value={formData.experience}
                    onChange={handleChange}
                    rows={4}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="description">About You *</Label>
                  <Textarea
                    id="description"
                    name="description"
                    placeholder="Write a compelling description that will appear on your profile..."
                    value={formData.description}
                    onChange={handleChange}
                    rows={5}
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Skills & Traits */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Skills & Personality Traits *</h2>
              <p className="text-sm text-gray-600 mb-4">Select all that apply (minimum 3)</p>
              <div className="flex flex-wrap gap-2">
                {traitOptions.map(trait => (
                  <Badge
                    key={trait}
                    variant={selectedTraits.includes(trait) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => toggleTrait(trait)}
                  >
                    {trait}
                    {selectedTraits.includes(trait) && (
                      <X className="w-3 h-3 ml-1" />
                    )}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Languages */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Languages *</h2>
              <p className="text-sm text-gray-600 mb-4">Select all languages you speak fluently</p>
              <div className="flex flex-wrap gap-2">
                {languageOptions.map(language => (
                  <Badge
                    key={language}
                    variant={selectedLanguages.includes(language) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => toggleLanguage(language)}
                  >
                    {language}
                    {selectedLanguages.includes(language) && (
                      <X className="w-3 h-3 ml-1" />
                    )}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Occasion Types */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Occasion Types *</h2>
              <p className="text-sm text-gray-600 mb-4">Select the types of events you're comfortable attending</p>
              <div className="flex flex-wrap gap-2">
                {occasionOptions.map(occasion => (
                  <Badge
                    key={occasion}
                    variant={selectedOccasions.includes(occasion) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => toggleOccasion(occasion)}
                  >
                    {occasion}
                    {selectedOccasions.includes(occasion) && (
                      <X className="w-3 h-3 ml-1" />
                    )}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Additional Details */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-6">Additional Details</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="hobbies">Hobbies & Interests</Label>
                  <Textarea
                    id="hobbies"
                    name="hobbies"
                    placeholder="e.g., Cooking, gardening, playing guitar, photography..."
                    value={formData.hobbies}
                    onChange={handleChange}
                    rows={3}
                  />
                </div>
                <div>
                  <Label htmlFor="specialSkills">Special Skills</Label>
                  <Textarea
                    id="specialSkills"
                    name="specialSkills"
                    placeholder="e.g., Professional chef, fluent in sign language, expert storyteller..."
                    value={formData.specialSkills}
                    onChange={handleChange}
                    rows={3}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Availability & Pricing */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-6">Availability & Pricing</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="availability">Availability *</Label>
                  <Select value={formData.availability} onValueChange={(value) => handleSelectChange('availability', value)} required>
                    <SelectTrigger id="availability">
                      <SelectValue placeholder="Select your availability" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Weekdays">Weekdays Only</SelectItem>
                      <SelectItem value="Weekends">Weekends Only</SelectItem>
                      <SelectItem value="Weekends & Evenings">Weekends & Evenings</SelectItem>
                      <SelectItem value="Evenings">Evenings Only</SelectItem>
                      <SelectItem value="Flexible Schedule">Flexible Schedule</SelectItem>
                      <SelectItem value="Full Time">Full Time Available</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="hourlyRate">Expected Hourly Rate (USD) *</Label>
                    <Input
                      id="hourlyRate"
                      name="hourlyRate"
                      type="number"
                      min="20"
                      max="200"
                      placeholder="e.g., 45"
                      value={formData.hourlyRate}
                      onChange={handleChange}
                      required
                    />
                    <p className="text-xs text-gray-500 mt-1">Typically $25-$60 per hour</p>
                  </div>
                  <div>
                    <Label htmlFor="dailyRate">Expected Daily Rate (USD) *</Label>
                    <Input
                      id="dailyRate"
                      name="dailyRate"
                      type="number"
                      min="150"
                      max="1000"
                      placeholder="e.g., 320"
                      value={formData.dailyRate}
                      onChange={handleChange}
                      required
                    />
                    <p className="text-xs text-gray-500 mt-1">Typically $200-$400 per day</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Photo Upload */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Photos *</h2>
              <p className="text-sm text-gray-600 mb-4">
                Upload professional photos that will appear on your profile
              </p>
              <div className="border-2 border-dashed rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-sm text-gray-600 mb-2">
                  Drag and drop your photos here, or click to browse
                </p>
                <p className="text-xs text-gray-500">
                  Upload at least 3 high-quality photos (JPG, PNG - Max 5MB each)
                </p>
                <Button type="button" variant="outline" className="mt-4">
                  Choose Files
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <Checkbox id="terms" required />
                <div>
                  <Label htmlFor="terms" className="cursor-pointer">
                    I agree to the Terms of Service and Privacy Policy *
                  </Label>
                  <p className="text-xs text-gray-500 mt-1">
                    By submitting this application, you confirm that all information provided is accurate and you consent to a background check.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex gap-4">
            <Button type="submit" size="lg" className="flex-1" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit Application'
              )}
            </Button>
            <Button type="button" variant="outline" size="lg" onClick={() => navigate('/')} disabled={isSubmitting}>
              Cancel
            </Button>
          </div>

          <div className="text-center text-sm text-gray-600">
            <p>All applications are reviewed within 3-5 business days.</p>
            <p>We conduct thorough background checks on all applicants.</p>
          </div>
        </form>
      </div>
    </div>
  );
}
