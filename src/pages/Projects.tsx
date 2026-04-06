import { useState } from 'react';
import { motion } from 'framer-motion';
import { ProjectCard } from '../components/ProjectCard';
import { CTASection } from '../components/CTASection';

export function Projects() {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      title: 'Tableau de Bord Sanitaire National',
      client: 'Ministère de la Santé',
      industry: 'Santé',
      problem: 'Indicateurs sanitaires dispersés dans 300+ structures avec 3 semaines de délai de reporting',
      intervention: 'Conception d\'un tableau de bord temps réel intégrant DHIS2, bases de données des structures et collecte mobile',
      result: 'Direction du ministère dispose désormais d\'une visibilité jour-même sur les métriques sanitaires critiques dans toutes les provinces',
      metrics: [
        { label: 'Temps de reporting', value: '24h' },
        { label: 'Structures', value: '300+' },
        { label: 'Utilisateurs', value: '500+' },
      ],
      technologies: ['DHIS2', 'Power BI', 'PostgreSQL', 'Python'],
      featured: true,
    },
    {
      title: 'Intelligence Chaîne Logistique',
      client: 'LogisPro International',
      industry: 'Logistique',
      problem: 'Ruptures de stock coûtant 2M$ annuellement par manque de visibilité',
      intervention: 'Construction d\'un système d\'inventaire prédictif avec déclencheurs automatiques de réapprovisionnement et intégration fournisseurs',
      result: 'Ruptures réduites de 85%, coûts d\'inventaire baissés de 30%, taux de commande parfaite à 96%',
      metrics: [
        { label: 'Économies', value: '1.7M$' },
        { label: 'Ruptures', value: '-85%' },
        { label: 'Précision', value: '96%' },
      ],
      technologies: ['SQL Server', 'Tableau', 'Intégration API', 'Modèles ML'],
      featured: true,
    },
    {
      title: 'Plateforme Analytique Éducation',
      client: 'Conseil National d\'Éducation',
      industry: 'Éducation',
      problem: 'Taux d\'abandon de 35% sans système d\'alerte précoce',
      intervention: 'Développement d\'un système de prédiction basé sur ML identifiant les élèves à risque 2 trimestres à l\'avance',
      result: 'Programmes d\'intervention ciblent désormais les élèves à haut risque, taux d\'abandon réduit à 22%',
      metrics: [
        { label: 'Réduction abandon', value: '-37%' },
        { label: 'Écoles', value: '500' },
        { label: 'Précision prédiction', value: '89%' },
      ],
      technologies: ['Python', 'Scikit-learn', 'Django', 'React'],
      featured: true,
    },
    {
      title: 'Système MEAL Agriculture',
      client: 'Programme AgriDev',
      industry: 'Agriculture',
      problem: 'S&E manuel dans 8 pays, données incohérentes, rapports retardés',
      intervention: 'Déploiement d\'une plateforme MEAL unifiée avec collecte mobile et suivi automatisé des indicateurs',
      result: 'Visibilité programme temps réel, rapports trimestriels automatisés, qualité données à 97%',
      metrics: [
        { label: 'Pays', value: '8' },
        { label: 'Projets', value: '45' },
        { label: 'Qualité données', value: '97%' },
      ],
      technologies: ['KoboToolbox', 'Power BI', 'Azure', 'R'],
      featured: false,
    },
    {
      title: 'Tableau de Bord Réponse Urgence',
      client: 'Organisation Réponse Humanitaire',
      industry: 'Humanitaire',
      problem: 'Décisions de réponse aux crises retardées par données terrain fragmentées',
      intervention: 'Construction d\'un système de données mobile-first avec capacité hors-ligne et sync temps réel au QG',
      result: 'Temps terrain-décision réduit de 48 heures à 3 heures, allocation des ressources optimisée',
      metrics: [
        { label: 'Temps réponse', value: '-94%' },
        { label: 'Localités', value: '120' },
        { label: 'Bénéficiaires suivis', value: '250K' },
      ],
      technologies: ['ODK', 'Firebase', 'Mapbox', 'Vue.js'],
      featured: false,
    },
    {
      title: 'Suivi Inclusion Financière',
      client: 'Réseau MicroFinance',
      industry: 'Finance',
      problem: 'Évaluation risque portefeuille de prêts purement manuelle, lente, sujette aux erreurs',
      intervention: 'Conception d\'un système de scoring de risque automatisé avec tableau de bord santé du portefeuille',
      result: 'Taux de défaut réduit de 40%, délai d\'approbation de prêt de 5 jours à 4 heures',
      metrics: [
        { label: 'Réduction défaut', value: '-40%' },
        { label: 'Temps approbation', value: '4h' },
        { label: 'Taille portefeuille', value: '12M$' },
      ],
      technologies: ['PostgreSQL', 'Metabase', 'Python', 'API'],
      featured: false,
    },
  ];

  const industries = ['all', 'Santé', 'Logistique', 'Éducation', 'Agriculture', 'Humanitaire', 'Finance'];

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => p.industry === filter);

  return (
    <div className="pt-20">
      <section className="section-padding bg-gradient-to-br from-teal via-gold to-teal text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Projects"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-96 h-96 bg-gold-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-coral-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        </div>
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-8 font-display">
              Vrais problèmes. Vraies interventions. <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-900 via-slate-900 to-primary-900 animate-gradient">Vrais résultats.</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/95 leading-relaxed font-light">
              Systèmes de décision qui ont généré un impact mesurable pour des organisations à travers l'Afrique et au-delà.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {industries.map((industry) => (
              <button
                key={industry}
                onClick={() => setFilter(industry)}
                className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
                  filter === industry
                    ? 'bg-gradient-to-r from-primary to-teal text-white shadow-xl shadow-teal/30 scale-105'
                    : 'bg-white text-slate-600 hover:bg-slate-50 border-2 border-slate-200 hover:border-teal/30 hover:scale-105'
                }`}
              >
                {industry === 'all' ? 'Tous les Projets' : industry}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <ProjectCard
                  title={project.title}
                  client={project.client}
                  industry={project.industry}
                  result={project.result}
                  metrics={project.metrics}
                  link="/contact"
                />
              </motion.div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-slate-500">Aucun projet trouvé dans cette catégorie.</p>
            </div>
          )}
        </div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-12">
              Métriques d'impact communes
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: '80%+', label: 'Gain de temps' },
                { value: '95%+', label: 'Qualité données' },
                { value: '90%+', label: 'Adoption utilisateurs' },
                { value: '100%', label: 'Fidélisation clients' },
              ].map((stat, index) => (
                <div key={index}>
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-slate-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Prêt à devenir une étude de cas ?"
        description="Concevons ensemble un système qui résout votre problème et génère des résultats mesurables."
        primaryCTA={{
          text: 'Démarrer votre projet',
          link: '/contact',
        }}
        secondaryCTA={{
          text: 'Voir nos offres',
          link: '/offres',
        }}
      />
    </div>
  );
}
