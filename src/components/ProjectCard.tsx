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
      whileHover={{ y: -8, scale: 1.02 }}
      className="card overflow-hidden h-full group"
    >
      {imageUrl && (
        <div className="h-48 bg-gradient-to-br from-primary to-teal relative overflow-hidden">
          <img src={imageUrl} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent"></div>
        </div>
      )}
      <div className="p-8">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold text-teal uppercase tracking-wider bg-teal/10 px-3 py-1 rounded-full">{industry}</span>
        </div>
        <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors font-display">{title}</h3>
        <p className="text-slate-500 text-sm mb-4 font-semibold">{client}</p>
        <p className="text-slate-600 leading-relaxed mb-6 group-hover:text-slate-700 transition-colors">{result}</p>
        {metrics && metrics.length > 0 && (
          <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b-2 border-slate-100 group-hover:border-teal/20 transition-colors">
            {metrics.slice(0, 3).map((metric, index) => (
              <div key={index}>
                <div className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-teal">{metric.value}</div>
                <div className="text-xs text-slate-500 font-medium">{metric.label}</div>
              </div>
            ))}
          </div>
        )}
        <Link to={link} className="inline-flex items-center text-primary font-bold hover:text-teal transition-colors group/link">
          Voir le projet
          <ArrowUpRight size={20} className="ml-1 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}
