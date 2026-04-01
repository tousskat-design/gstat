import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface CTASectionProps {
  title: string;
  description: string;
  primaryCTA: {
    text: string;
    link: string;
  };
  secondaryCTA?: {
    text: string;
    link: string;
  };
}

export function CTASection({ title, description, primaryCTA, secondaryCTA }: CTASectionProps) {
  return (
    <section className="section-padding bg-gradient-to-br from-primary via-primary-600 to-teal">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {title}
          </h2>
          <p className="text-xl text-white/90 mb-10 leading-relaxed">
            {description}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to={primaryCTA.link}
              className="bg-white text-primary hover:bg-slate-50 font-semibold px-10 py-5 rounded-lg transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5 inline-flex items-center"
            >
              {primaryCTA.text}
              <ArrowRight size={20} className="ml-2" />
            </Link>
            {secondaryCTA && (
              <Link
                to={secondaryCTA.link}
                className="border-2 border-white text-white hover:bg-white/10 font-semibold px-10 py-5 rounded-lg transition-all duration-300 inline-flex items-center"
              >
                {secondaryCTA.text}
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
