import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Star, Zap, Database, FileBarChart, Smartphone, RefreshCw, Sparkles, Users } from 'lucide-react';
import { CTASection } from '../components/CTASection';
import { PageHero } from '../components/PageHero';

const heroSlides = [
  { image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920', label: 'Packages structurés' },
  { image: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1920', label: 'Solutions sur mesure' },
  { image: 'https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg?auto=compress&cs=tinysrgb&w=1920', label: 'Résultats mesurables' },
];

const offers = [
  {
    icon: FileBarChart,
    title: 'Système MEAL Digital',
    subtitle: 'IT + Bureau d\'Études',
    pillar: 'IT + Études',
    accent: '#00B4D8',
    image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
    deliverables: [
      'Plateforme de collecte personnalisée (web + mobile)',
      "Tableaux de bord de suivi d'indicateurs temps réel",
      'Génération automatique de rapports',
      'Système de validation des données terrain',
      'Formation de l\'équipe S&E',
      '6 mois de support technique',
    ],
    results: ['Reporting réduit de 80%+', 'Visibilité programme temps réel', 'Qualité données > 95%'],
    featured: true,
  },
  {
    icon: Zap,
    title: 'Tableau de Bord Décisionnel',
    subtitle: 'IT + Innovation',
    pillar: 'IT + Innovation',
    accent: '#F77F00',
    image: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=800',
    deliverables: [
      'Conception tableau de bord KPI personnalisé',
      'Pipeline de données automatisé',
      "Module d'analytique prédictive IA",
      'Interface responsive mobile',
      "Système d'alertes et notifications",
      '3 mois de support optimisation',
    ],
    results: ['Accès quotidien aux KPI critiques', 'Décisions basées sur données en direct', 'Identification de patterns stratégiques'],
    featured: false,
  },
  {
    icon: FileBarChart,
    title: "Système d'Évaluation & Qualité",
    subtitle: "Bureau d'Études",
    pillar: 'Études',
    accent: '#EF476F',
    image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
    deliverables: [
      "Méthodologie d'évaluation rigoureuse",
      'Collecte de données baseline/endline',
      'Analyse statistique complète',
      'Audit qualité des données',
      "Rapports d'évaluation détaillés",
      'Recommandations actionnables',
    ],
    results: ["Preuves quantifiables de l'impact", 'Qualité méthodologique certifiée', 'Conformité aux standards internationaux'],
    featured: false,
  },
  {
    icon: Smartphone,
    title: 'Collecte de Données Terrain',
    subtitle: 'Capture de données mobile-first',
    pillar: 'IT',
    accent: '#10b981',
    image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800',
    deliverables: [
      'Formulaires mobiles personnalisés (Android/iOS)',
      'Capacité de collecte hors-ligne',
      'Capture GPS et photo temps réel',
      'Validation des données côté serveur',
      'Tableau de bord de suivi web',
      'Formation équipe terrain',
    ],
    results: ['Zéro formulaire papier', 'Disponibilité des données jour-même', "Taux d'erreur < 2%"],
    featured: false,
  },
  {
    icon: Database,
    title: 'Modernisation de Base de Données',
    subtitle: 'Transformation système legacy',
    pillar: 'IT',
    accent: '#00B4D8',
    image: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=800',
    deliverables: [
      'Audit du système actuel',
      'Architecture de base de données moderne',
      'Migration de données avec validation',
      "Développement couche API",
      'Optimisation des performances',
      'Sessions de transfert de connaissances',
    ],
    results: ['Performance requêtes 10x plus rapide', 'Évolutif pour 5+ ans', 'Migration sans perte de données'],
    featured: false,
  },
  {
    icon: Sparkles,
    title: 'Solution Personnalisée',
    subtitle: 'Votre défi unique',
    pillar: 'Custom',
    accent: '#F77F00',
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
    deliverables: [
      'Session de diagnostic du problème',
      'Conception architecture solution',
      'Périmètre de développement personnalisé',
      'Feuille de route de déploiement',
      'Tarification adaptée au budget',
      'Packages de support continu',
    ],
    results: ['Solution conçue pour votre contexte', 'Garantie ROI mesurable', 'Propriété technique complète'],
    featured: false,
  },
];

const included = [
  { icon: CheckCircle2, title: 'Garantie de performance', desc: 'KPIs mesurables définis dès le départ. Nous les atteignons ou nous corrigeons.' },
  { icon: Users, title: "Formation de l'équipe", desc: 'Votre équipe possède le système. Nous assurons le transfert complet des connaissances.' },
  { icon: FileBarChart, title: 'Documentation de qualité', desc: 'Docs techniques, guides utilisateur et SOP en langage clair.' },
  { icon: RefreshCw, title: 'Période de support', desc: 'Support post-déploiement pour assurer des opérations fluides.' },
  { icon: Zap, title: 'Livraison par phases', desc: 'Voir la valeur rapidement avec une approche de déploiement itérative.' },
  { icon: Star, title: 'Transparence budgétaire', desc: 'Tarification claire. Pas de coûts cachés. Paiement lié aux jalons.' },
];

export function Offers() {
  return (
    <div className="pt-[72px]">
      <PageHero
        badge="Nos Offres"
        title={
          <>
            Packages structurés.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B4D8] via-[#F77F00] to-[#EF476F] animate-gradient">
              Résultats mesurables.
            </span>
          </>
        }
        subtitle="Choisissez un système conçu pour vos besoins spécifiques de prise de décision. Toutes les offres incluent formation, support de déploiement et garanties de performance."
        slides={heroSlides}
      />

      <section className="section-padding bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#F77F00]/3 rounded-full filter blur-[120px] pointer-events-none" />

        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {offers.map((offer, index) => (
              <motion.div
                key={offer.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className={`group relative rounded-3xl overflow-hidden border shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-white ${
                  offer.featured ? 'border-[#00B4D8]/40 ring-2 ring-[#00B4D8]/20' : 'border-slate-100'
                }`}
              >
                {offer.featured && (
                  <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-r from-[#00B4D8] to-[#0F4C5C] text-white text-center text-xs font-bold py-2 tracking-widest uppercase">
                    Plus populaire
                  </div>
                )}

                <div className={`relative h-40 overflow-hidden ${offer.featured ? 'mt-8' : ''}`}>
                  <img
                    src={offer.image}
                    alt={offer.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div
                    className="absolute inset-0 opacity-85"
                    style={{ background: `linear-gradient(135deg, ${offer.accent}cc, #0F4C5Ccc)` }}
                  />
                  <div className="absolute inset-0 flex items-end p-5">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/30 mr-3 flex-shrink-0"
                      style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' }}
                    >
                      <offer.icon size={20} className="text-white" />
                    </div>
                    <div>
                      <div className="text-white/70 text-[10px] font-bold uppercase tracking-widest">{offer.pillar}</div>
                      <h3 className="text-white font-extrabold text-base font-display leading-tight">{offer.title}</h3>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <p
                    className="text-xs font-bold uppercase tracking-widest mb-4"
                    style={{ color: offer.accent }}
                  >
                    {offer.subtitle}
                  </p>

                  <ul className="space-y-2.5 mb-6">
                    {offer.deliverables.map((d, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 size={15} className="flex-shrink-0 mt-0.5" style={{ color: offer.accent }} />
                        <span className="text-slate-600 text-sm leading-snug">{d}</span>
                      </li>
                    ))}
                  </ul>

                  <div
                    className="rounded-2xl p-4 mb-5 space-y-2"
                    style={{ background: `${offer.accent}08`, border: `1px solid ${offer.accent}20` }}
                  >
                    <div className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: offer.accent }}>Résultats attendus</div>
                    {offer.results.map((r, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: offer.accent }} />
                        <span className="text-slate-700 text-sm font-semibold">{r}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href="/contact"
                    className="flex items-center justify-center gap-2 w-full text-white font-bold py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-sm"
                    style={{ background: `linear-gradient(135deg, ${offer.accent}, #0F4C5C)` }}
                  >
                    Demander un devis
                    <ArrowRight size={16} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50 relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#00B4D8]/4 rounded-full filter blur-[100px] pointer-events-none" />

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#0F4C5C] font-display">
              Ce qui est inclus dans{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B4D8] to-[#F77F00]">chaque offre</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {included.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0F4C5C] to-[#00B4D8] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg">
                  <item.icon size={22} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-[#0F4C5C] mb-1 font-display">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Besoin d'une solution personnalisée ?"
        description="Chaque organisation est différente. Concevons un système qui correspond exactement à vos besoins et à votre budget."
        primaryCTA={{ text: 'Demander un devis', link: '/contact' }}
        secondaryCTA={{ text: 'Voir nos réalisations', link: '/realisations' }}
      />
    </div>
  );
}
