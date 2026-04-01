import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProjectCardProps {
  title: string;
  client: string;
  industry: string;
  result: string;
  metrics?: { label: string; value: string }[];
  link: string;
  imageUrl?: string;
}

export function ProjectCard({ title, client, industry, result, metrics, link, imageUrl }: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="card overflow-hidden h-full"
    >
      {imageUrl && (
        <div className="h-48 bg-gradient-to-br from-primary to-teal relative overflow-hidden">
          <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="p-8">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-semibold text-teal uppercase tracking-wide">{industry}</span>
        </div>
        <h3 className="text-2xl font-semibold mb-2">{title}</h3>
        <p className="text-slate-500 text-sm mb-4">{client}</p>
        <p className="text-slate-600 leading-relaxed mb-6">{result}</p>
        {metrics && metrics.length > 0 && (
          <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-slate-100">
            {metrics.slice(0, 3).map((metric, index) => (
              <div key={index}>
                <div className="text-2xl font-bold text-primary">{metric.value}</div>
                <div className="text-xs text-slate-500">{metric.label}</div>
              </div>
            ))}
          </div>
        )}
        <Link to={link} className="inline-flex items-center text-primary font-semibold hover:text-teal transition-colors">
          Voir le projet
          <ArrowUpRight size={20} className="ml-1" />
        </Link>
      </div>
    </motion.div>
  );
}
