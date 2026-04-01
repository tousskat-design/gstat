import { Link } from 'react-router-dom';
import { Video as LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  link: string;
}

export function ServiceCard({ title, description, icon: Icon, link }: ServiceCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="card p-8 h-full"
    >
      <div className="w-14 h-14 bg-gradient-to-br from-primary to-teal rounded-xl flex items-center justify-center mb-6">
        <Icon size={28} className="text-white" />
      </div>
      <h3 className="text-2xl font-semibold mb-4">{title}</h3>
      <p className="text-slate-600 leading-relaxed mb-6">{description}</p>
      <Link
        to={link}
        className="inline-flex items-center text-primary font-semibold hover:text-teal transition-colors"
      >
        En savoir plus
        <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </Link>
    </motion.div>
  );
}
