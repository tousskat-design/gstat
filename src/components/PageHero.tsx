import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Slide {
  image: string;
  label: string;
}

interface PageHeroProps {
  badge?: string;
  title: React.ReactNode;
  subtitle?: string;
  slides: Slide[];
  height?: string;
}

export function PageHero({ badge, title, subtitle, slides, height = 'min-h-[72vh]' }: PageHeroProps) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const go = (idx: number) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  };

  const prev = () => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  };

  const next = () => {
    setDirection(1);
    setCurrent((c) => (c + 1) % slides.length);
  };

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 80 : -80, scale: 1.04 }),
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -80 : 80, scale: 0.96 }),
  };

  return (
    <section className={`relative ${height} flex items-center overflow-hidden bg-[#030f12]`}>
      <AnimatePresence initial={false} custom={direction} mode="sync">
        <motion.div
          key={current}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.75, ease: [0.32, 0.72, 0, 1] }}
          className="absolute inset-0"
        >
          <img
            src={slides[current].image}
            alt={slides[current].label}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0F4C5C]/95 via-[#030f12]/80 to-[#0F4C5C]/90" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030f12]/60 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-0 w-[500px] h-[500px] bg-[#5E8FA3] rounded-full mix-blend-multiply filter blur-[160px] opacity-12 animate-blob" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#C08B52] rounded-full mix-blend-multiply filter blur-[130px] opacity-10 animate-blob animation-delay-2000" />
        <div
          className="absolute inset-0"
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(94,143,163,0.07) 1px, transparent 0)', backgroundSize: '44px 44px' }}
        />
      </div>

      <div className="container-custom relative z-10 py-28 md:py-36">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-5xl mx-auto text-center"
        >
          {badge && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 }}
              className="inline-flex items-center gap-2 bg-white/8 backdrop-blur-md border border-[#5E8FA3]/35 rounded-full px-6 py-2.5 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-[#5E8FA3] animate-pulse" />
              <span className="text-[#5E8FA3] text-xs font-bold tracking-[0.2em] uppercase">{badge}</span>
            </motion.div>
          )}

          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold mb-6 text-white leading-[1.08] tracking-tight font-display">
            {title}
          </h1>

          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-lg md:text-xl text-white/75 leading-relaxed max-w-3xl mx-auto font-light"
            >
              {subtitle}
            </motion.p>
          )}
        </motion.div>
      </div>

      {slides.length > 1 && (
        <>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
            {slides.map((s, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === current
                    ? 'w-8 h-2 bg-[#5E8FA3]'
                    : 'w-2 h-2 bg-white/35 hover:bg-white/60'
                }`}
                aria-label={s.label}
              />
            ))}
          </div>

          <button
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-all duration-200"
            aria-label="Précédent"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-all duration-200"
            aria-label="Suivant"
          >
            <ChevronRight size={20} />
          </button>

          <div className="absolute bottom-8 right-8 z-20">
            <div className="bg-black/40 backdrop-blur-md border border-white/15 rounded-xl px-4 py-2">
              <p className="text-white/80 text-xs font-semibold tracking-wide">{slides[current].label}</p>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
