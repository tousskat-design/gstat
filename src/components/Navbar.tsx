import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { path: '/', label: 'Accueil' },
    { path: '/a-propos', label: 'À propos' },
    { path: '/services', label: 'Services' },
    { path: '/offres', label: 'Offres' },
    { path: '/realisations', label: 'Réalisations' },
    { path: '/formations', label: 'Formations' },
    { path: '/contact', label: 'Contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? 'bg-white/98 backdrop-blur-xl shadow-lg shadow-[#0F4C5C]/8 border-b border-slate-100'
          : 'bg-white/95 backdrop-blur-lg border-b border-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-[72px]">
          <Link to="/" className="flex items-center gap-3 group flex-shrink-0">
            <div className="relative">
              <img
                src="/ChatGPT_Image_28_janv._2026,_11_08_31 copy copy.png"
                alt="G-Stat Lab"
                className="h-11 w-auto group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="text-[17px] font-extrabold tracking-tight leading-none font-display"
                style={{ background: 'linear-gradient(135deg, #0F4C5C, #00B4D8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
              >
                G-Stat Lab
              </span>
              <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#00B4D8] mt-0.5">Systèmes de Décision</span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-3.5 py-2 text-[13.5px] font-semibold rounded-lg transition-all duration-200 tracking-wide group/nav ${
                  isActive(link.path)
                    ? 'text-[#0F4C5C]'
                    : 'text-slate-600 hover:text-[#0F4C5C] hover:bg-[#0F4C5C]/4'
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2.5px] rounded-full bg-gradient-to-r from-[#00B4D8] to-[#0F4C5C] transition-all duration-300 ${
                    isActive(link.path) ? 'w-5' : 'w-0 group-hover/nav:w-5'
                  }`}
                />
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#0F4C5C] to-[#00B4D8] hover:from-[#0c3d4a] hover:to-[#0090AD] text-white text-[13px] font-bold px-5 py-2.5 rounded-xl transition-all duration-300 shadow-lg hover:shadow-[#00B4D8]/30 hover:scale-105 tracking-wide"
            >
              Démarrer un projet
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 transition-colors"
            aria-label="Menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={isOpen ? 'close' : 'open'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                {isOpen ? <X size={22} className="text-slate-700" /> : <Menu size={22} className="text-slate-700" />}
              </motion.div>
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden border-t border-slate-100 bg-white"
          >
            <div className="container-custom py-5 space-y-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    to={link.path}
                    className={`flex items-center gap-3 py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-200 ${
                      isActive(link.path)
                        ? 'bg-gradient-to-r from-[#0F4C5C] to-[#00B4D8] text-white shadow-md'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-[#0F4C5C]'
                    }`}
                  >
                    {isActive(link.path) && (
                      <span className="w-1.5 h-1.5 rounded-full bg-white flex-shrink-0" />
                    )}
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="pt-3">
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-[#F77F00] to-[#EF476F] text-white font-bold py-3.5 rounded-xl shadow-lg text-sm tracking-wide"
                >
                  Démarrer un projet
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
