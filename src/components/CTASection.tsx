import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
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
    <section className="relative overflow-hidden section-padding bg-[#030f12]">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#5E8FA3] rounded-full filter blur-[160px] opacity-[0.07] animate-blob" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#C08B52] rounded-full filter blur-[140px] opacity-[0.06] animate-blob animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#C98B8B] rounded-full filter blur-[180px] opacity-[0.04]" />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(94,143,163,0.08) 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 bg-white/6 border border-white/12 rounded-full px-5 py-2 mb-8">
            <Sparkles size={14} className="text-[#C08B52]" />
            <span className="text-white/65 text-xs font-bold tracking-widest uppercase">Prêt à démarrer ?</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white font-display leading-tight mb-6">
            {title}
          </h2>

          <p className="text-lg md:text-xl text-white/60 mb-12 leading-relaxed max-w-2xl mx-auto">
            {description}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to={primaryCTA.link}
              className="group inline-flex items-center gap-3 bg-gradient-to-r from-[#5E8FA3] to-[#0F4C5C] hover:from-[#C08B52] hover:to-[#C98B8B] text-white font-bold px-9 py-4 rounded-2xl transition-all duration-400 shadow-xl shadow-[#5E8FA3]/20 hover:shadow-[#C08B52]/25 hover:scale-105 text-base tracking-wide"
            >
              {primaryCTA.text}
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>

            {secondaryCTA && (
              <Link
                to={secondaryCTA.link}
                className="inline-flex items-center gap-3 border-2 border-white/20 text-white/80 hover:border-[#5E8FA3]/60 hover:text-white hover:bg-white/5 font-semibold px-9 py-4 rounded-2xl transition-all duration-300 text-base tracking-wide"
              >
                {secondaryCTA.text}
                <ArrowRight size={18} />
              </Link>
            )}
          </div>

          <div className="mt-14 pt-10 border-t border-white/8 grid grid-cols-3 gap-6 max-w-lg mx-auto">
            {[
              { value: '50+', label: 'Systèmes déployés' },
              { value: '15+', label: 'Pays couverts' },
              { value: '95%', label: 'Taux de réussite' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#5E8FA3] to-[#C08B52]">{stat.value}</div>
                <div className="text-white/45 text-xs font-medium mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
