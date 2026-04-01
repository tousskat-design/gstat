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
      whileHover={{ y: -8 }}
      className="card p-8 h-full"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-semibold text-teal uppercase tracking-wide">{category}</span>
        {nextSession && (
          <span className="text-xs bg-gold/10 text-gold px-3 py-1 rounded-full font-medium">
            Prochaine session
          </span>
        )}
      </div>
      <h3 className="text-2xl font-semibold mb-4">{title}</h3>
      <p className="text-slate-600 leading-relaxed mb-6">{description}</p>
      <div className="flex items-center gap-6 mb-6 pb-6 border-b border-slate-100">
        <div className="flex items-center space-x-2">
          <Clock size={18} className="text-primary" />
          <span className="text-sm text-slate-600">{duration}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Award size={18} className="text-primary" />
          <span className="text-sm text-slate-600 capitalize">{level}</span>
        </div>
      </div>
      <Link to={link} className="btn-outline w-full text-center block">
        S'inscrire
      </Link>
    </motion.div>
  );
}
