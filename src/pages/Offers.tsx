import { motion } from 'framer-motion';
import { OfferCard } from '../components/OfferCard';
import { CTASection } from '../components/CTASection';

export function Offers() {
  const offers = [
    {
      title: 'Système MEAL Digital',
      subtitle: 'IT + Bureau d\'Études',
      pillar: 'IT + Études',
      deliverables: [
        'Plateforme de collecte de données personnalisée (web + mobile)',
        'Tableaux de bord de suivi d\'indicateurs temps réel',
        'Génération automatique de rapports',
        'Système de validation des données terrain',
        'Contrôle d\'accès utilisateurs multi-niveaux',
        'Formation de l\'équipe S&E',
        '6 mois de support technique',
      ],
      targetAudience: 'ONGs, agences ONU, programmes de développement',
      expectedResults: [
        'Temps de reporting réduit de 80%+',
        'Visibilité programme temps réel',
        'Score qualité données supérieur à 95%',
        'Équipe autonome en 3 mois',
      ],
      priceRange: 'Sur mesure',
      featured: true,
    },
    {
      title: 'Système Tableau de Bord Décisionnel',
      subtitle: 'IT + Innovation',
      pillar: 'IT + Innovation',
      deliverables: [
        'Conception tableau de bord KPI personnalisé',
        'Intégration pipeline de données automatisé',
        'Module d\'analytique prédictive IA',
        'Interface responsive mobile',
        'Système d\'alertes et notifications',
        'Session de formation exécutive',
        '3 mois de support optimisation',
      ],
      targetAudience: 'CEOs, Directeurs, Chefs de département',
      expectedResults: [
        'Accès quotidien aux KPI critiques',
        'Décisions basées sur données en direct',
        'Identification de patterns stratégiques',
        'Dépendance réduite aux rapports ad-hoc',
      ],
      priceRange: 'Sur mesure',
      featured: false,
    },
    {
      title: 'Système d\'Évaluation & Qualité',
      subtitle: 'Bureau d\'Études',
      pillar: 'Études',
      deliverables: [
        'Méthodologie d\'évaluation rigoureuse',
        'Collecte de données baseline/endline',
        'Analyse statistique complète',
        'Audit qualité des données',
        'Rapports d\'évaluation détaillés',
        'Recommandations actionnables',
        'Présentation des résultats',
      ],
      targetAudience: 'Programmes, projets nécessitant évaluation',
      expectedResults: [
        'Preuves quantifiables de l\'impact',
        'Qualité méthodologique certifiée',
        'Insights stratégiques clairs',
        'Conformité aux standards internationaux',
      ],
      priceRange: 'Sur mesure',
      featured: false,
    },
    {
      title: 'Collecte de Données Terrain',
      subtitle: 'Capture de données mobile-first',
      deliverables: [
        'Formulaires mobiles personnalisés (Android/iOS)',
        'Capacité de collecte hors-ligne',
        'Capture GPS et photo temps réel',
        'Validation des données côté serveur',
        'Tableau de bord de suivi web',
        'Formation équipe terrain',
        'Support de déploiement',
      ],
      targetAudience: 'Opérations terrain, équipes d\'enquête',
      expectedResults: [
        'Zéro formulaire papier',
        'Disponibilité des données jour-même',
        'Données géolocalisées vérifiées',
        'Taux d\'erreur inférieur à 2%',
      ],
      priceRange: 'Sur mesure',
      featured: false,
    },
    {
      title: 'Modernisation de Base de Données',
      subtitle: 'Transformation système legacy',
      deliverables: [
        'Audit du système actuel',
        'Architecture de base de données moderne',
        'Migration de données avec validation',
        'Développement couche API',
        'Optimisation des performances',
        'Package de documentation',
        'Sessions de transfert de connaissances',
      ],
      targetAudience: 'Départements IT, équipes opérations',
      expectedResults: [
        'Performance requêtes 10x plus rapide',
        'Évolutif pour 5+ ans',
        'Migration sans perte de données',
        'Équipe formée sur nouveau système',
      ],
      priceRange: 'Sur mesure',
      featured: false,
    },
    {
      title: 'Solution Personnalisée',
      subtitle: 'Votre défi unique',
      deliverables: [
        'Session de diagnostic du problème',
        'Conception architecture solution',
        'Périmètre de développement personnalisé',
        'Feuille de route de déploiement',
        'Tarification adaptée au budget',
        'Options de livraison par phases',
        'Packages de support continu',
      ],
      targetAudience: 'Organisations avec besoins spécifiques',
      expectedResults: [
        'Solution conçue pour votre contexte',
        'Aucune fonctionnalité superflue',
        'Garantie ROI mesurable',
        'Propriété technique complète',
      ],
      priceRange: 'Nous contacter',
      featured: false,
    },
  ];

  return (
    <div className="pt-20">
      <section className="section-padding bg-gradient-to-br from-primary via-coral to-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Business planning"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-slate-900/90"></div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-8">
              Packages structurés. <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-teal">Résultats mesurables.</span>
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Choisissez un système conçu pour vos besoins spécifiques de prise de décision. Toutes les offres incluent formation, support de déploiement et garanties de performance.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {offers.map((offer, index) => (
              <motion.div
                key={offer.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <OfferCard
                  title={offer.title}
                  subtitle={offer.subtitle}
                  deliverables={offer.deliverables}
                  priceRange={offer.priceRange}
                  link="/contact"
                  featured={offer.featured}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
              Ce qui est inclus dans chaque offre
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: 'Garantie de performance',
                  description: 'KPIs mesurables définis dès le départ. Nous les atteignons ou nous corrigeons.',
                },
                {
                  title: 'Formation de l\'équipe',
                  description: 'Votre équipe possède le système. Nous assurons le transfert complet des connaissances.',
                },
                {
                  title: 'Documentation de qualité',
                  description: 'Docs techniques, guides utilisateur et SOP en langage clair.',
                },
                {
                  title: 'Période de support',
                  description: 'Support post-déploiement pour assurer des opérations fluides.',
                },
                {
                  title: 'Livraison par phases',
                  description: 'Voir la valeur rapidement avec une approche de déploiement itérative.',
                },
                {
                  title: 'Transparence budgétaire',
                  description: 'Tarification claire. Pas de coûts cachés. Paiement lié aux jalons.',
                },
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary to-teal rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold">✓</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-slate-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Besoin d'une solution personnalisée ?"
        description="Chaque organisation est différente. Concevons un système qui correspond exactement à vos besoins et à votre budget."
        primaryCTA={{
          text: 'Demander un devis',
          link: '/contact',
        }}
        secondaryCTA={{
          text: 'Voir nos réalisations',
          link: '/realisations',
        }}
      />
    </div>
  );
}
