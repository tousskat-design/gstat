import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

interface OfferCardProps {
  title: string;
  subtitle: string;
  deliverables: string[];
  priceRange: string;
  link: string;
  featured?: boolean;
}

export function OfferCard({ title, subtitle, deliverables, priceRange, link, featured = false }: OfferCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className={`card p-8 h-full relative ${featured ? 'ring-2 ring-gold' : ''}`}
    >
      {featured && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold text-white px-6 py-1 rounded-full text-sm font-semibold">
          Populaire
        </div>
      )}
      <div className="mb-6">
        <h3 className="text-2xl font-semibold mb-2">{title}</h3>
        <p className="text-slate-600">{subtitle}</p>
      </div>
      <div className="mb-6">
        <span className="text-3xl font-bold text-primary">{priceRange}</span>
      </div>
      <ul className="space-y-3 mb-8">
        {deliverables.slice(0, 5).map((item, index) => (
          <li key={index} className="flex items-start space-x-3">
            <Check size={20} className="text-teal flex-shrink-0 mt-0.5" />
            <span className="text-slate-600 text-sm">{item}</span>
          </li>
        ))}
      </ul>
      <Link to={link} className={featured ? 'btn-primary w-full text-center block' : 'btn-outline w-full text-center block'}>
        Demander un devis
      </Link>
    </motion.div>
  );
}
