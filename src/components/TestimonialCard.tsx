import { Star } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  role: string;
  organization: string;
  content: string;
  rating: number;
  imageUrl?: string;
}

export function TestimonialCard({ name, role, organization, content, rating, imageUrl }: TestimonialCardProps) {
  return (
    <div className="card p-8">
      <div className="flex items-center mb-4">
        {[...Array(5)].map((_, index) => (
          <Star
            key={index}
            size={18}
            className={index < rating ? 'text-gold fill-gold' : 'text-slate-300'}
          />
        ))}
      </div>
      <p className="text-slate-600 leading-relaxed mb-6 italic">"{content}"</p>
      <div className="flex items-center space-x-4">
        {imageUrl ? (
          <img src={imageUrl} alt={name} className="w-12 h-12 rounded-full object-cover" />
        ) : (
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-teal flex items-center justify-center text-white font-semibold">
            {name.charAt(0)}
          </div>
        )}
        <div>
          <div className="font-semibold text-slate-900">{name}</div>
          <div className="text-sm text-slate-500">{role}, {organization}</div>
        </div>
      </div>
    </div>
  );
}
