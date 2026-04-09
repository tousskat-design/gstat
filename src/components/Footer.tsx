import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <img
                src="/ChatGPT_Image_28_janv._2026,_11_08_31 copy copy.png"
                alt="G-Stat Lab"
                className="h-16 w-auto"
              />
              <div className="flex flex-col">
                <span className="text-xl font-bold leading-none">G-Stat Lab</span>
                <span className="text-xs text-gold font-medium">Systèmes de Décision</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Nous ne fournissons pas de services isolés. Nous concevons des systèmes qui génèrent des décisions.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Services</h4>
            <ul className="space-y-3">
              <li><Link to="/services" className="text-slate-400 hover:text-teal transition-colors">Architecture de systèmes</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-teal transition-colors">Intelligence de données</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-teal transition-colors">Transformation digitale</Link></li>
              <li><Link to="/formations" className="text-slate-400 hover:text-teal transition-colors">Formations</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Entreprise</h4>
            <ul className="space-y-3">
              <li><Link to="/a-propos" className="text-slate-400 hover:text-teal transition-colors">À propos</Link></li>
              <li><Link to="/realisations" className="text-slate-400 hover:text-teal transition-colors">Réalisations</Link></li>
              <li><Link to="/offres" className="text-slate-400 hover:text-teal transition-colors">Offres</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-teal transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-teal flex-shrink-0 mt-0.5" />
                <span className="text-slate-400 text-sm">Kinshasa, RD Congo</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone size={20} className="text-teal flex-shrink-0 mt-0.5" />
                <a href="tel:+243991736654" className="text-slate-400 hover:text-teal transition-colors text-sm">+243 991 736 654</a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail size={20} className="text-teal flex-shrink-0 mt-0.5" />
                <a href="mailto:contact@gstatlab.com" className="text-slate-400 hover:text-teal transition-colors text-sm">contact@gstatlab.com</a>
              </li>
            </ul>
            <div className="flex items-center space-x-4 mt-6">
              <a href="#" className="text-slate-400 hover:text-teal transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-teal transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-teal transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-400 text-sm">
          <p>&copy; {currentYear} G-Stat Lab. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
