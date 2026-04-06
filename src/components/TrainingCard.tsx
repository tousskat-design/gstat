import { Link } from 'react-router-dom';
import { Clock, Users, Award } from 'lucide-react';
import { motion } from 'framer-motion';

interface TrainingCardProps {
  title: string;
  category: string;
  duration: string;
  level: string;
  description: string;
  link: string;
  nextSession?: string;
}

export function TrainingCard({ title, category, duration, level, description, link, nextSession }: TrainingCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      className="card p-8 h-full group relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-gold/10 to-transparent rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
      <div className="flex items-center justify-between mb-4 relative z-10">
        <span className="text-xs font-bold text-teal uppercase tracking-wider bg-teal/10 px-3 py-1 rounded-full">{category}</span>
        {nextSession && (
          <span className="text-xs bg-gradient-to-r from-gold to-coral text-white px-3 py-1 rounded-full font-bold shadow-md">
            Prochaine session
          </span>
        )}
      </div>
      <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors font-display">{title}</h3>
      <p className="text-slate-600 leading-relaxed mb-6 group-hover:text-slate-700 transition-colors">{description}</p>
      <div className="flex items-center gap-6 mb-6 pb-6 border-b-2 border-slate-100 group-hover:border-teal/20 transition-colors">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-teal flex items-center justify-center">
            <Clock size={16} className="text-white" />
          </div>
          <span className="text-sm text-slate-700 font-semibold">{duration}</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold to-coral flex items-center justify-center">
            <Award size={16} className="text-white" />
          </div>
          <span className="text-sm text-slate-700 font-semibold capitalize">{level}</span>
        </div>
      </div>
      <Link to={link} className="btn-outline w-full text-center block">
        S'inscrire
      </Link>
    </motion.div>
  );
}
