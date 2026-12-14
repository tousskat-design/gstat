import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, BarChart2, Calendar, ArrowRight, CheckCircle2, Users, Award, BookOpen, Cpu } from 'lucide-react';
import { CTASection } from '../components/CTASection';
import { PageHero } from '../components/PageHero';

const heroSlides = [
  { image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1920', label: 'Formations professionnelles' },
  { image: 'https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=1920', label: 'Développement des compétences' },
  { image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1920', label: 'Travaux pratiques' },
];

const levelColors: Record<string, { bg: string; text: string; label: string }> = {
  beginner: { bg: '#6B9E8F15', text: '#6B9E8F', label: 'Débutant' },
  intermediate: { bg: '#C08B5215', text: '#C08B52', label: 'Intermédiaire' },
  advanced: { bg: '#C98B8B15', text: '#C98B8B', label: 'Avancé' },
};

const trainings = [
  {
    title: "Excel Avancé pour l'Analyse de Données",
    category: 'data-analysis',
    duration: '3 jours',
    level: 'intermediate',
    description: 'Maîtrisez les tableaux croisés dynamiques, formules avancées, validation de données et création de tableaux de bord.',
    objectives: ["Construire des tableaux de bord dynamiques avec TCD", "Utiliser les formules avancées (INDEX-EQUIV)", "Automatiser les rapports avec les macros", "Créer des visualisations professionnelles"],
    outcomes: ["Réduire le temps de reporting de 70%", "Tableaux de bord mensuels automatisés", "Éliminer les erreurs de saisie manuelle"],
    accent: '#6B9E8F',
    image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
    nextSession: '2026-04-15',
  },
  {
    title: 'Power BI: De la donnée à l\'insight',
    category: 'data-analysis',
    duration: '5 jours',
    level: 'intermediate',
    description: 'Formation Power BI complète : modélisation de données, DAX, meilleures pratiques de visualisation et déploiement.',
    objectives: ['Se connecter à de multiples sources de données', 'Concevoir des modèles de données en étoile', 'Rédiger des mesures DAX', 'Publier et partager des rapports en toute sécurité'],
    outcomes: ['Construire des tableaux de bord de département', 'Automatiser le reporting KPI', 'Activer le self-service analytics'],
    accent: '#C08B52',
    image: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=800',
    nextSession: '2026-04-22',
  },
  {
    title: 'Python pour l\'Analyse de Données',
    category: 'data-analysis',
    duration: '5 jours',
    level: 'intermediate',
    description: 'Formation Python pratique axée sur la manipulation, l\'analyse et la visualisation de données avec pandas et matplotlib.',
    objectives: ['Maîtriser pandas pour la manipulation de données', 'Nettoyer et transformer des datasets complexes', 'Effectuer des analyses statistiques', 'Automatiser des tâches répétitives'],
    outcomes: ['Automatiser les flux de nettoyage de données', 'Analyser des datasets de millions de lignes', 'Générer des rapports automatisés'],
    accent: '#5E8FA3',
    image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Conception de Systèmes MEAL',
    category: 'meal',
    duration: '3 jours',
    level: 'advanced',
    description: "Concevez et implémentez des cadres S&E robustes, sélection d'indicateurs, assurance qualité et digitalisation MEAL.",
    objectives: ['Concevoir une théorie du changement et des cadres logiques', "Sélectionner des indicateurs SMART", 'Construire des outils de collecte de données', 'Implémenter des protocoles de qualité des données'],
    outcomes: ['Concevoir des cadres MEAL complets', 'Construire des systèmes de collecte digitaux', 'Implémenter des protocoles QA'],
    accent: '#C98B8B',
    image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
    nextSession: '2026-05-10',
  },
  {
    title: 'KoboToolbox: Collecte Terrain Digitale',
    category: 'meal',
    duration: '2 jours',
    level: 'beginner',
    description: 'Créez des formulaires de collecte mobile, déployez-les aux équipes terrain et analysez les résultats dans KoboToolbox.',
    objectives: ['Concevoir des formulaires d\'enquête avec logique', 'Déployer sur appareils mobiles', 'Collecter des données GPS et photos', 'Construire des tableaux de bord de base'],
    outcomes: ['Remplacer les formulaires papier', 'Visibilité des données en temps réel', 'Réduire le temps de saisie à zéro'],
    accent: '#6B9E8F',
    image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Microsoft Office Suite Maîtrise',
    category: 'office-tools',
    duration: '5 jours',
    level: 'beginner',
    description: 'Formation complète sur Word, Excel, PowerPoint et Outlook pour la productivité professionnelle.',
    objectives: ['Créer des documents professionnels dans Word', 'Construire des tableurs et graphiques dans Excel', 'Concevoir des présentations convaincantes', 'Gérer efficacement emails et calendrier'],
    outcomes: ['Création de documents professionnels', 'Organisation efficace des données', 'Présentations soignées'],
    accent: '#C08B52',
    image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800',
    nextSession: '2026-04-28',
  },
  {
    title: 'ChatGPT pour le Travail Professionnel',
    category: 'ai',
    duration: '1 jour',
    level: 'beginner',
    description: "Formation IA pratique : utilisez ChatGPT et d'autres outils IA pour booster productivité et qualité du travail.",
    objectives: ['Rédiger des prompts efficaces', 'Générer et affiner du contenu', "Analyser des données avec l'assistance IA", 'Automatiser les tâches routinières'],
    outcomes: ['Rédiger des rapports 3x plus vite', 'Générer des résumés de données instantanément', 'Brainstormer des solutions efficacement'],
    accent: '#5E8FA3',
    image: 'https://images.pexels.com/photos/8438918/pexels-photo-8438918.jpeg?auto=compress&cs=tinysrgb&w=800',
    nextSession: '2026-04-12',
  },
  {
    title: "Analyse de Données par l'IA",
    category: 'ai',
    duration: '3 jours',
    level: 'advanced',
    description: "Utilisez l'IA et le machine learning pour extraire des insights, prédire des tendances et automatiser l'analyse.",
    objectives: ['Appliquer le ML aux problèmes métier', 'Construire des modèles prédictifs', 'Utiliser les plateformes AutoML', "Interpréter les résultats IA"],
    outcomes: ['Prédire les tendances et résultats', 'Automatiser la détection de patterns', 'Construire des systèmes de recommandation'],
    accent: '#C98B8B',
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

const categories = [
  { value: 'all', label: 'Toutes les Formations', icon: BookOpen },
  { value: 'data-analysis', label: 'Analyse de Données', icon: BarChart2 },
  { value: 'meal', label: 'MEAL', icon: CheckCircle2 },
  { value: 'office-tools', label: 'Office Tools', icon: Users },
  { value: 'ai', label: 'IA & Automation', icon: Cpu },
];

export function Trainings() {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? trainings : trainings.filter((t) => t.category === filter);

  return (
    <div className="pt-[72px]">
      <PageHero
        badge="Formations Professionnelles"
        title={
          <>
            Bâtir la capacité.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5E8FA3] via-[#C08B52] to-[#C98B8B] animate-gradient">
              Pas la dépendance.
            </span>
          </>
        }
        subtitle="Formations professionnelles qui créent des équipes autonomes capables de maîtriser leurs systèmes de données — de Excel à l'IA."
        slides={heroSlides}
      />

      <section className="section-padding bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#5E8FA3]/3 rounded-full filter blur-[100px] pointer-events-none" />

        <div className="container-custom relative z-10">
          <div className="flex flex-wrap justify-center gap-2.5 mb-14">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.value}
                  onClick={() => setFilter(cat.value)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 ${
                    filter === cat.value
                      ? 'bg-gradient-to-r from-[#0F4C5C] to-[#5E8FA3] text-white shadow-lg shadow-[#5E8FA3]/25 scale-105'
                      : 'bg-white text-slate-600 border-2 border-slate-200 hover:border-[#5E8FA3]/40 hover:text-[#0F4C5C] hover:scale-105'
                  }`}
                >
                  <Icon size={15} />
                  {cat.label}
                </button>
              );
            })}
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
              {filtered.map((training, index) => {
                const lvl = levelColors[training.level];
                return (
                  <motion.div
                    key={training.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.07 }}
                    className="group rounded-3xl overflow-hidden border border-slate-100 shadow-md hover:shadow-2xl transition-all duration-500 bg-white hover:-translate-y-2"
                  >
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={training.image}
                        alt={training.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                      />
                      <div
                        className="absolute inset-0 opacity-82"
                        style={{ background: `linear-gradient(135deg, ${training.accent}cc, #0F4C5Ccc)` }}
                      />
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                        <span
                          className="text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-sm"
                          style={{ background: `${lvl.bg}`, color: lvl.text, border: `1px solid ${lvl.text}40` }}
                        >
                          {lvl.label}
                        </span>
                        <span className="bg-white/20 backdrop-blur-sm border border-white/30 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                          {training.duration}
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-4 right-4">
                        <h3 className="text-white font-extrabold text-base font-display leading-tight">{training.title}</h3>
                      </div>
                    </div>

                    <div className="p-6">
                      <p className="text-slate-600 text-sm leading-relaxed mb-5">{training.description}</p>

                      <div className="mb-5">
                        <div className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: training.accent }}>Objectifs</div>
                        <ul className="space-y-2">
                          {training.objectives.slice(0, 3).map((obj, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircle2 size={14} className="flex-shrink-0 mt-0.5" style={{ color: training.accent }} />
                              <span className="text-slate-600 text-xs leading-snug">{obj}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div
                        className="rounded-xl p-4 mb-5"
                        style={{ background: `${training.accent}08`, border: `1px solid ${training.accent}20` }}
                      >
                        <div className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: training.accent }}>Vous saurez</div>
                        {training.outcomes.slice(0, 2).map((o, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: training.accent }} />
                            <span className="text-slate-700 text-xs font-semibold">{o}</span>
                          </div>
                        ))}
                      </div>

                      {training.nextSession && (
                        <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                          <Calendar size={13} />
                          <span>Prochaine session : <strong className="text-slate-700">{new Date(training.nextSession).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</strong></span>
                        </div>
                      )}

                      <a
                        href="/contact"
                        className="flex items-center justify-center gap-2 w-full text-white font-bold py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-sm"
                        style={{ background: `linear-gradient(135deg, ${training.accent}, #0F4C5C)` }}
                      >
                        S&apos;inscrire
                        <ArrowRight size={16} />
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="section-padding bg-[#030f12] text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#5E8FA3] rounded-full filter blur-[150px] opacity-8 animate-blob" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#C08B52] rounded-full filter blur-[120px] opacity-6 animate-blob animation-delay-2000" />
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
              Notre approche{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5E8FA3] to-[#C08B52]">pédagogique</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {[
              { icon: BookOpen, title: 'Pratique, pas théorique', desc: 'Chaque formation est à 70% de pratique avec de vrais datasets et scénarios.', color: '#5E8FA3' },
              { icon: Award, title: 'Compétences opérationnelles', desc: "Apprenez ce que vous utiliserez lundi, pas des concepts académiques.", color: '#C08B52' },
              { icon: Users, title: 'Petites cohortes', desc: 'Maximum 15 participants par session pour une attention personnalisée.', color: '#C98B8B' },
              { icon: CheckCircle2, title: 'Support post-formation', desc: "30 jours de support email pour aider à appliquer ce que vous avez appris.", color: '#6B9E8F' },
              { icon: Cpu, title: 'Curriculum personnalisé', desc: "Nous adaptons le contenu aux outils et données réels de votre organisation.", color: '#5E8FA3' },
              { icon: Award, title: 'Certification', desc: 'Recevez une certification reconnue à la réussite de la formation.', color: '#C08B52' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group flex items-start gap-4 p-6 rounded-2xl border border-white/8 bg-white/4 backdrop-blur-sm hover:border-white/20 hover:bg-white/8 transition-all duration-300"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform border border-white/10"
                  style={{ background: `${item.color}18` }}
                >
                  <item.icon size={22} style={{ color: item.color }} />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1 font-display">{item.title}</h4>
                  <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0">
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1920"
                alt="Training"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0F4C5C]/95 to-[#0F4C5C]/80" />
            </div>
            <div className="relative z-10 p-10 md:p-14">
              <h3 className="text-2xl font-extrabold text-white mb-8 font-display">Packages Corporate</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { size: '5–10 personnes', discount: '10% de remise', color: '#5E8FA3' },
                  { size: '11–20 personnes', discount: '20% de remise', color: '#C08B52' },
                  { size: '21+ personnes', discount: 'Tarif sur mesure', color: '#C98B8B' },
                ].map((pkg, i) => (
                  <div
                    key={i}
                    className="text-center p-6 rounded-2xl border border-white/15 backdrop-blur-sm hover:border-white/30 transition-all duration-300 group"
                    style={{ background: `${pkg.color}12` }}
                  >
                    <div className="text-3xl font-extrabold text-white mb-1 font-display">{pkg.size}</div>
                    <div className="font-bold mb-3" style={{ color: pkg.color }}>{pkg.discount}</div>
                    <p className="text-white/65 text-sm">Formation sur site disponible. Curriculum adapté à vos besoins.</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <CTASection
        title="Investissez dans les capacités de votre équipe"
        description="Contactez-nous pour discuter de vos besoins en formation, planifier des sessions ou concevoir un curriculum personnalisé."
        primaryCTA={{ text: "S'inscrire à une formation", link: '/contact' }}
        secondaryCTA={{ text: 'Programme personnalisé', link: '/contact' }}
      />
    </div>
  );
}
