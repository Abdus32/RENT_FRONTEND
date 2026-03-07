export interface Member {
  id: string;
  name: string;
  age: number;
  role: string;
  image: string;
  description: string;
  hourlyRate: number;
  dailyRate: number;
  rating: number;
  reviewCount: number;
  occasions: string[];
  traits: string[];
  languages: string[];
  availability: string;
}

export interface MemberApplication {
  // Personal Information
  firstName: string;
  lastName: string;
  age: number;
  gender: string;
  email: string;
  phone: string;

  // Address
  address: string;
  city: string;
  state: string;
  zip: string;

  // Physical Attributes
  height: number;
  weight: number;
  ethnicity?: string;
  hairColor?: string;
  eyeColor?: string;

  // Professional Details
  role: string;
  education?: string;
  occupation?: string;
  experience: string;
  description: string;

  // Skills & Attributes
  traits: string[];
  languages: string[];
  occasions: string[];
  hobbies?: string;
  specialSkills?: string;

  // Availability & Pricing
  availability: string;
  hourlyRate: number;
  dailyRate: number;

  // Photos (would be file upload URLs)
  photos?: string[];

  // Application metadata
  status?: 'pending' | 'approved' | 'rejected';
  submittedAt?: Date;
}
