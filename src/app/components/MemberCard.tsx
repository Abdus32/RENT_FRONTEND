import { Link } from 'react-router';
import { Star, MapPin } from 'lucide-react';
import { Member } from '../data/members';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MemberCardProps {
  member: Member;
}

export function MemberCard({ member }: MemberCardProps) {
  return (
    <Link to={`/member/${member.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full">
        <div className="aspect-[3/4] overflow-hidden bg-gray-100">
          <ImageWithFallback
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-semibold">{member.name}</h3>
              <p className="text-sm text-gray-600">{member.role} • {member.age} years</p>
            </div>
            <Badge variant="secondary">{member.availability.split(' ')[0]}</Badge>
          </div>

          <div className="flex items-center gap-1 mb-3">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{member.rating}</span>
            <span className="text-sm text-gray-500">({member.reviewCount})</span>
          </div>

          <p className="text-sm text-gray-600 line-clamp-2 mb-3">
            {member.description}
          </p>

          <div className="flex flex-wrap gap-1 mb-3">
            {member.traits.slice(0, 3).map((trait) => (
              <Badge key={trait} variant="outline" className="text-xs">
                {trait}
              </Badge>
            ))}
          </div>

          <div className="flex items-center justify-between pt-3 border-t">
            <div>
              <p className="text-xs text-gray-500">From</p>
              <p className="font-semibold">${member.hourlyRate}/hr</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">Day Rate</p>
              <p className="font-semibold">${member.dailyRate}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
