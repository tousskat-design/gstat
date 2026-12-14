import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, TrendingUp, Users, BarChart3, Activity } from 'lucide-react';
import { CTASection } from '../components/CTASection';
import { PageHero } from '../components/PageHero';

const heroSlides = [
  { image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1920', label: 'Projets à impact mesurable' },
  { image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=1920', label: 'Tableaux de bord décisionnels' },
  { image: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=1920', label: 'Intelligence des données' },
  { image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1920', label: 'Systèmes MEAL avancés' },
];

const projects = [
  {
    title: 'Tableau de Bord Sanitaire National',
    client: 'Ministère de la Santé',
    industry: 'Santé',
    problem: 'Indicateurs sanitaires dispersés dans 300+ structures avec 3 semaines de délai de reporting',
    intervention: "Conception d'un tableau de bord temps réel intégrant DHIS2, bases de données des structures et collecte mobile",
    result: 'Direction du ministère dispose désormais d\'une visibilité jour-même sur les métriques sanitaires critiques dans toutes les provinces',
    metrics: [{ label: 'Temps de reporting', value: '24h' }, { label: 'Structures', value: '300+' }, { label: 'Utilisateurs', value: '500+' }],
    technologies: ['DHIS2', 'Power BI', 'PostgreSQL', 'Python'],
    image: 'https://images.pexels.com/photos/3825573/pexels-photo-3825573.jpeg?auto=compress&cs=tinysrgb&w=800',
    accent: '#C98B8B',
    featured: true,
  },
  {
    title: 'Intelligence Chaîne Logistique',
    client: 'LogisPro International',
    industry: 'Logistique',
    problem: 'Ruptures de stock coûtant 2M$ annuellement par manque de visibilité',
    intervention: "Construction d'un système d'inventaire prédictif avec déclencheurs automatiques de réapprovisionnement",
    result: 'Ruptures réduites de 85%, coûts d\'inventaire baissés de 30%, taux de commande parfaite à 96%',
    metrics: [{ label: 'Économies', value: '1.7M$' }, { label: 'Ruptures', value: '-85%' }, { label: 'Précision', value: '96%' }],
    technologies: ['SQL Server', 'Tableau', 'Intégration API', 'Modèles ML'],
    image: 'https://images.pexels.com/photos/1427541/pexels-photo-1427541.jpeg?auto=compress&cs=tinysrgb&w=800',
    accent: '#C08B52',
    featured: true,
  },
  {
    title: 'Plateforme Analytique Éducation',
    client: "Conseil National d'Éducation",
    industry: 'Éducation',
    problem: "Taux d'abandon de 35% sans système d'alerte précoce",
    intervention: "Développement d'un système de prédiction basé sur ML identifiant les élèves à risque 2 trimestres à l'avance",
    result: "Programmes d'intervention ciblent désormais les élèves à haut risque, taux d'abandon réduit à 22%",
    metrics: [{ label: 'Réduction abandon', value: '-37%' }, { label: 'Écoles', value: '500' }, { label: 'Précision prédiction', value: '89%' }],
    technologies: ['Python', 'Scikit-learn', 'Django', 'React'],
    image: 'https://images.pexels.com/photos/256395/pexels-photo-256395.jpeg?auto=compress&cs=tinysrgb&w=800',
    accent: '#5E8FA3',
    featured: true,
  },
  {
    title: 'Système MEAL Agriculture',
    client: 'Programme AgriDev',
    industry: 'Agriculture',
    problem: 'S&E manuel dans 8 pays, données incohérentes, rapports retardés',
    intervention: "Déploiement d'une plateforme MEAL unifiée avec collecte mobile et suivi automatisé des indicateurs",
    result: 'Visibilité programme temps réel, rapports trimestriels automatisés, qualité données à 97%',
    metrics: [{ label: 'Pays', value: '8' }, { label: 'Projets', value: '45' }, { label: 'Qualité données', value: '97%' }],
    technologies: ['KoboToolbox', 'Power BI', 'Azure', 'R'],
    image: 'https://images.pexels.com/photos/2132250/pexels-photo-2132250.jpeg?auto=compress&cs=tinysrgb&w=800',
    accent: '#6B9E8F',
    featured: false,
  },
  {
    title: 'Tableau de Bord Réponse Urgence',
    client: 'Organisation Réponse Humanitaire',
    industry: 'Humanitaire',
    problem: 'Décisions de réponse aux crises retardées par données terrain fragmentées',
    intervention: "Construction d'un système de données mobile-first avec capacité hors-ligne et sync temps réel au QG",
    result: 'Temps terrain-décision réduit de 48 heures à 3 heures, allocation des ressources optimisée',
    metrics: [{ label: 'Temps réponse', value: '-94%' }, { label: 'Localités', value: '120' }, { label: 'Bénéficiaires suivis', value: '250K' }],
    technologies: ['ODK', 'Firebase', 'Mapbox', 'Vue.js'],
    image: 'https://images.pexels.com/photos/5427868/pexels-photo-5427868.jpeg?auto=compress&cs=tinysrgb&w=800',
    accent: '#C08B52',
    featured: false,
  },
  {
    title: 'Suivi Inclusion Financière',
    client: 'Réseau MicroFinance',
    industry: 'Finance',
    problem: 'Évaluation risque portefeuille de prêts purement manuelle, lente, sujette aux erreurs',
    intervention: "Conception d'un système de scoring de risque automatisé avec tableau de bord santé du portefeuille",
    result: "Taux de défaut réduit de 40%, délai d'approbation de prêt de 5 jours à 4 heures",
    metrics: [{ label: 'Réduction défaut', value: '-40%' }, { label: 'Temps approbation', value: '4h' }, { label: 'Taille portefeuille', value: '12M$' }],
    technologies: ['PostgreSQL', 'Metabase', 'Python', 'API'],
    image: 'https://images.pexels.com/photos/164501/pexels-photo-164501.jpeg?auto=compress&cs=tinysrgb&w=800',
    accent: '#C98B8B',
    featured: false,
  },
];

const industries = ['all', 'Santé', 'Logistique', 'Éducation', 'Agriculture', 'Humanitaire', 'Finance'];

const globalStats = [
  { value: '80%+', label: 'Gain de temps', icon: Activity },
  { value: '95%+', label: 'Qualité données', icon: BarChart3 },
  { value: '90%+', label: 'Adoption utilisateurs', icon: Users },
  { value: '100%', label: 'Fidélisation clients', icon: TrendingUp },
];

export function Projects() {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? projects : projects.filter((p) => p.industry === filter);

  return (
    <div className="pt-[72px]">
      <PageHero
        badge="Nos Réalisations"
        title={
          <>
            Vrais problèmes.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5E8FA3] via-[#C08B52] to-[#C98B8B] animate-gradient">
              Vrais résultats.
            </span>
          </>
        }
        subtitle="Systèmes de décision qui ont généré un impact mesurable pour des organisations à travers l'Afrique et au-delà."
        slides={heroSlides}
      />

      <section className="section-padding bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#5E8FA3]/3 rounded-full filter blur-[100px] pointer-events-none" />

        <div className="container-custom relative z-10">
          <div className="flex flex-wrap justify-center gap-2.5 mb-14">
            {industries.map((ind) => (
              <button
                key={ind}
                onClick={() => setFilter(ind)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 ${
                  filter === ind
                    ? 'bg-gradient-to-r from-[#0F4C5C] to-[#5E8FA3] text-white shadow-lg shadow-[#5E8FA3]/25 scale-105'
                    : 'bg-white text-slate-600 border-2 border-slate-200 hover:border-[#5E8FA3]/40 hover:text-[#0F4C5C] hover:scale-105'
                }`}
              >
                {ind === 'all' ? 'Tous les Projets' : ind}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filtered.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.07 }}
                  className="group rounded-3xl overflow-hidden border border-slate-100 shadow-md hover:shadow-2xl transition-all duration-500 bg-white hover:-translate-y-2"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div
                      className="absolute inset-0 opacity-75"
                      style={{ background: `linear-gradient(135deg, ${project.accent}cc, #0F4C5Ccc)` }}
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/20 backdrop-blur-sm border border-white/30 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                        {project.industry}
                      </span>
                    </div>
                    {project.featured && (
                      <div className="absolute top-4 right-4">
                        <span className="bg-[#C08B52] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                          Featured
                        </span>
                      </div>
                    )}
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-extrabold text-lg font-display leading-tight">{project.title}</h3>
                      <p className="text-white/75 text-xs mt-1 font-semibold">{project.client}</p>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="grid grid-cols-3 gap-3 mb-5">
                      {project.metrics.map((m, i) => (
                        <div
                          key={i}
                          className="text-center p-3 rounded-xl"
                          style={{ background: `${project.accent}0d`, border: `1px solid ${project.accent}20` }}
                        >
                          <div className="font-extrabold text-lg" style={{ color: project.accent }}>{m.value}</div>
                          <div className="text-slate-500 text-xs font-medium mt-0.5 leading-tight">{m.label}</div>
                        </div>
                      ))}
                    </div>

                    <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-3">{project.result}</p>

                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-slate-600">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <a
                      href="/contact"
                      className="inline-flex items-center gap-2 text-sm font-bold group/link"
                      style={{ color: project.accent }}
                    >
                      Discuter d&apos;un projet similaire
                      <ArrowRight size={15} className="group-hover/link:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="section-padding bg-[#030f12] text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-[#5E8FA3] rounded-full filter blur-[150px] opacity-8 animate-blob" />
          <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-[#C08B52] rounded-full filter blur-[120px] opacity-6 animate-blob animation-delay-2000" />
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(94,143,163,0.06) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold font-display">
              Métriques d&apos;impact{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5E8FA3] to-[#C08B52]">communes</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {globalStats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-8 rounded-2xl border border-white/8 bg-white/4 backdrop-blur-sm hover:border-[#5E8FA3]/30 hover:bg-white/8 transition-all duration-300 group"
              >
                <stat.icon size={28} className="text-[#5E8FA3] mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#C08B52] to-[#C98B8B] mb-2">{stat.value}</div>
                <div className="text-white/65 text-sm font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Prêt à devenir une étude de cas ?"
        description="Concevons ensemble un système qui résout votre problème et génère des résultats mesurables."
        primaryCTA={{ text: 'Démarrer votre projet', link: '/contact' }}
        secondaryCTA={{ text: 'Voir nos offres', link: '/offres' }}
      />
    </div>
  );
}
