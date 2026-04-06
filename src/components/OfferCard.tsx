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
      whileHover={{ y: -8, scale: 1.02 }}
      className={`card p-8 h-full relative group overflow-hidden ${featured ? 'ring-2 ring-gold shadow-2xl' : ''}`}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-teal/5 to-transparent rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
      {featured && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-gold to-coral text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg animate-pulse-glow">
          Populaire
        </div>
      )}
      <div className="mb-6 relative z-10">
        <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors font-display">{title}</h3>
        <p className="text-slate-600 font-medium">{subtitle}</p>
      </div>
      <div className="mb-6">
        <span className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-teal">{priceRange}</span>
      </div>
      <ul className="space-y-3 mb-8">
        {deliverables.slice(0, 5).map((item, index) => (
          <li key={index} className="flex items-start space-x-3 group/item">
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-teal to-gold flex items-center justify-center flex-shrink-0 mt-0.5 group-hover/item:scale-125 transition-transform">
              <Check size={14} className="text-white" />
            </div>
            <span className="text-slate-600 text-sm group-hover/item:text-slate-900 transition-colors">{item}</span>
          </li>
        ))}
      </ul>
      <Link to={link} className={featured ? 'btn-primary w-full text-center block' : 'btn-outline w-full text-center block'}>
        Demander un devis
      </Link>
    </motion.div>
  );
}
