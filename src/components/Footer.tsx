import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, ArrowRight } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const services = [
    { label: 'Architecture de systèmes', path: '/services' },
    { label: 'Intelligence des données', path: '/services' },
    { label: 'Kits Starlink & Installation', path: '/services#starlink' },
    { label: 'Maintenance préventive & curative', path: '/services#maintenance' },
    { label: 'Formations', path: '/formations' },
  ];

  const company = [
    { label: 'À propos', path: '/a-propos' },
    { label: 'Réalisations', path: '/realisations' },
    { label: 'Offres', path: '/offres' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-[#030f12] text-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-[600px] h-[400px] bg-[#0F4C5C] rounded-full filter blur-[200px] opacity-[0.12]" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#5E8FA3] rounded-full filter blur-[200px] opacity-[0.05]" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(94,143,163,0.07) 1px, transparent 0)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="container-custom relative z-10 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-14 border-b border-white/8">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 group mb-6">
              <img
                src="/ChatGPT_Image_28_janv._2026,_11_08_31 copy copy.png"
                alt="G-Stat Lab"
                className="h-12 w-auto group-hover:scale-105 transition-transform duration-300"
              />
              <div className="flex flex-col leading-none">
                <span
                  className="text-lg font-extrabold tracking-tight font-display"
                  style={{
                    background: 'linear-gradient(135deg, #ffffff, #5E8FA3)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  G-Stat Lab
                </span>
                <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#5E8FA3] mt-0.5">
                  Systèmes de Décision
                </span>
              </div>
            </Link>

            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Nous ne fournissons pas de services isolés. Nous concevons des systèmes qui génèrent des décisions stratégiques et un impact mesurable.
            </p>

            <div className="flex items-center gap-3">
              {[
                { icon: Linkedin, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Facebook, href: '#' },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-xl bg-white/6 border border-white/10 flex items-center justify-center hover:bg-[#5E8FA3]/20 hover:border-[#5E8FA3]/40 transition-all duration-300 group"
                >
                  <Icon size={16} className="text-white/50 group-hover:text-[#5E8FA3] transition-colors" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-6 flex items-center gap-2">
              <span className="w-4 h-0.5 bg-gradient-to-r from-[#5E8FA3] to-transparent" />
              Services
            </h4>
            <ul className="space-y-3">
              {services.map((item, i) => (
                <li key={i}>
                  <Link
                    to={item.path}
                    className="text-white/45 hover:text-white text-sm flex items-center gap-2 group transition-colors duration-200"
                  >
                    <ArrowRight size={12} className="text-[#5E8FA3] opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200 flex-shrink-0" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-6 flex items-center gap-2">
              <span className="w-4 h-0.5 bg-gradient-to-r from-[#C08B52] to-transparent" />
              Entreprise
            </h4>
            <ul className="space-y-3">
              {company.map((item, i) => (
                <li key={i}>
                  <Link
                    to={item.path}
                    className="text-white/45 hover:text-white text-sm flex items-center gap-2 group transition-colors duration-200"
                  >
                    <ArrowRight size={12} className="text-[#C08B52] opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200 flex-shrink-0" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-6 flex items-center gap-2">
              <span className="w-4 h-0.5 bg-gradient-to-r from-[#C98B8B] to-transparent" />
              Contact
            </h4>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-[#0F4C5C]/40 border border-[#5E8FA3]/20 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-[#5E8FA3]/15 transition-colors">
                  <MapPin size={14} className="text-[#5E8FA3]" />
                </div>
                <span className="text-white/45 text-sm pt-1">Kinshasa, RD Congo</span>
              </li>
              <li className="flex items-start gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-[#0F4C5C]/40 border border-[#5E8FA3]/20 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-[#5E8FA3]/15 transition-colors">
                  <Phone size={14} className="text-[#5E8FA3]" />
                </div>
                <a href="tel:+243991736654" className="text-white/45 hover:text-white text-sm pt-1 transition-colors">
                  +243 991 736 654
                </a>
              </li>
              <li className="flex items-start gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-[#0F4C5C]/40 border border-[#5E8FA3]/20 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-[#5E8FA3]/15 transition-colors">
                  <Mail size={14} className="text-[#5E8FA3]" />
                </div>
                <a href="mailto:contact@gstatlab.com" className="text-white/45 hover:text-white text-sm pt-1 transition-colors break-all">
                  contact@gstatlab.com
                </a>
              </li>
            </ul>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#0F4C5C] to-[#5E8FA3] hover:from-[#C08B52] hover:to-[#C98B8B] text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-all duration-300 shadow-lg hover:scale-105 tracking-wide"
            >
              Démarrer un projet
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            &copy; {currentYear} G-Stat Lab. Tous droits réservés.
          </p>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6B9E8F] animate-pulse" />
            <span className="text-white/30 text-xs font-medium">Systèmes opérationnels</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
