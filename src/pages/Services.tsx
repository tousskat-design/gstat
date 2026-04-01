import { motion } from 'framer-motion';
import { Code, BarChart3, Lightbulb, Database, Server, Layers, FileBarChart, TrendingUp, PieChart, Brain, Zap, Smartphone, ArrowRight } from 'lucide-react';
import { CTASection } from '../components/CTASection';

export function Services() {
  const pillars = [
    {
      id: 'informatique',
      icon: Code,
      title: 'Prestations de Services Informatiques',
      subtitle: 'Concevoir des systèmes digitaux robustes',
      description: 'Nous développons des logiciels, bases de données, plateformes, APIs et systèmes d\'information qui structurent vos opérations et automatisent vos processus.',
      color: 'from-primary to-teal',
      services: [
        {
          icon: Database,
          title: 'Développement de Logiciels sur Mesure',
          problem: 'Les logiciels génériques ne correspondent pas à vos processus uniques',
          solution: 'Applications web et mobiles conçues spécifiquement pour vos besoins opérationnels',
          impact: 'Efficacité opérationnelle accrue de 60-80%',
        },
        {
          icon: Server,
          title: 'Conception de Bases de Données',
          problem: 'Données fragmentées, incohérentes et difficiles à exploiter',
          solution: 'Architecture de bases de données unifiée avec intégrité et performance',
          impact: 'Source unique de vérité pour toutes vos décisions',
        },
        {
          icon: Layers,
          title: 'Plateformes Web et Mobiles',
          problem: 'Absence de systèmes accessibles pour vos équipes terrain et remote',
          solution: 'Plateformes responsive avec accès multi-device et hors-ligne',
          impact: 'Accès 24/7 depuis n\'importe où',
        },
      ],
    },
    {
      id: 'etudes',
      icon: BarChart3,
      title: 'Bureau d\'Études & Évaluations',
      subtitle: 'Produire des insights et évaluations fiables',
      description: 'Nous réalisons des études statistiques, systèmes MEAL, évaluations baseline/endline, enquêtes et audits de qualité pour éclairer vos décisions stratégiques.',
      color: 'from-teal to-primary',
      services: [
        {
          icon: FileBarChart,
          title: 'Études Statistiques',
          problem: 'Manque d\'insights quantitatifs pour guider les décisions stratégiques',
          solution: 'Études rigoureuses avec méthodologie scientifique et analyse statistique',
          impact: 'Décisions basées sur des preuves, pas sur l\'intuition',
        },
        {
          icon: TrendingUp,
          title: 'Systèmes MEAL Complets',
          problem: 'Suivi & Évaluation manuel, incohérent et chronophage',
          solution: 'Cadres MEAL digitalisés avec collecte automatisée et tableaux de bord',
          impact: 'Visibilité temps réel sur la performance des programmes',
        },
        {
          icon: PieChart,
          title: 'Évaluations Baseline/Endline',
          problem: 'Impossible de mesurer l\'impact réel de vos interventions',
          solution: 'Évaluations rigoureuses mesurant les changements avant/après',
          impact: 'Preuves quantifiables de votre impact',
        },
      ],
    },
    {
      id: 'innovation',
      icon: Lightbulb,
      title: 'Innovation & Transformation Digitale',
      subtitle: 'Transformer les opérations par des systèmes intelligents',
      description: 'Nous intégrons l\'IA, automatisons les processus, construisons des systèmes de décision et accompagnons votre transformation digitale complète.',
      color: 'from-gold to-teal',
      services: [
        {
          icon: Brain,
          title: 'Intégration de l\'Intelligence Artificielle',
          problem: 'Prise de décision réactive basée uniquement sur les données passées',
          solution: 'Modèles prédictifs et systèmes IA pour anticiper les tendances',
          impact: 'Stratégie proactive basée sur ce qui arrive',
        },
        {
          icon: Zap,
          title: 'Automatisation des Processus',
          problem: 'Tâches répétitives consommant du temps stratégique',
          solution: 'Workflows automatisés avec règles de validation et alertes',
          impact: '70-90% de réduction du temps sur tâches routinières',
        },
        {
          icon: Smartphone,
          title: 'Technologies de Terrain',
          problem: 'Délais entre collecte terrain et visibilité au QG',
          solution: 'Applications mobiles avec sync temps réel et capacité hors-ligne',
          impact: 'Visibilité instantanée sur les opérations terrain',
        },
      ],
    },
  ];

  return (
    <div className="pt-20">
      <section className="section-padding bg-gradient-to-br from-slate-900 via-primary to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1920&q=80"
            alt="Technology"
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
              Nos 3 <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-teal">Piliers Stratégiques</span>
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              G-Stat Lab opère à travers trois domaines intégrés qui couvrent l'ensemble du cycle de transformation : de la conception IT, à l'évaluation rigoureuse, jusqu'à l'innovation intelligente.
            </p>
          </motion.div>
        </div>
      </section>

      {pillars.map((pillar, pillarIndex) => (
        <section
          key={pillar.id}
          id={pillar.id}
          className={`section-padding ${pillarIndex % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}
        >
          <div className="container-custom">
            <div className="max-w-6xl mx-auto">
              <div className="relative mb-12 rounded-2xl overflow-hidden shadow-xl">
                <div className="absolute inset-0">
                  <img
                    src={pillar.id === 'informatique'
                      ? 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80'
                      : pillar.id === 'etudes'
                      ? 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80'
                      : 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1200&q=80'}
                    alt={pillar.title}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-r ${pillar.color} opacity-90`}></div>
                </div>
                <div className="relative z-10 flex items-start space-x-6 p-12 text-white">
                  <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center flex-shrink-0">
                    <pillar.icon size={48} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">{pillar.title}</h2>
                    <p className="text-xl text-gold font-semibold mb-4">{pillar.subtitle}</p>
                    <p className="text-lg text-white/90 leading-relaxed max-w-3xl">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {pillar.services.map((service, index) => (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="card p-8 hover:shadow-2xl transition-shadow duration-300"
                  >
                    <div className={`w-14 h-14 bg-gradient-to-br ${pillar.color} rounded-xl flex items-center justify-center mb-6`}>
                      <service.icon size={28} className="text-white" />
                    </div>
                    <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>

                    <div className="space-y-4">
                      <div>
                        <div className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-2">
                          Problème
                        </div>
                        <p className="text-slate-600">{service.problem}</p>
                      </div>

                      <div>
                        <div className="text-sm font-semibold text-teal uppercase tracking-wide mb-2">
                          Solution
                        </div>
                        <p className="text-slate-700 font-medium">{service.solution}</p>
                      </div>

                      <div>
                        <div className="text-sm font-semibold text-primary uppercase tracking-wide mb-2">
                          Impact
                        </div>
                        <p className="text-slate-700 font-medium">{service.impact}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="section-padding bg-primary text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Notre méthodologie
            </h2>
            <p className="text-xl text-white/90 mb-12">
              Quelle que soit le pilier, nous suivons une approche structurée et éprouvée
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: '01', title: 'Diagnostic', description: 'Comprendre votre défi spécifique' },
                { step: '02', title: 'Conception', description: 'Architecturer la solution adaptée' },
                { step: '03', title: 'Déploiement', description: 'Construire avec votre équipe' },
                { step: '04', title: 'Transfert', description: 'Assurer l\'autonomie complète' },
              ].map((phase, index) => (
                <div key={index} className="text-center">
                  <div className="text-5xl font-bold text-gold mb-4">{phase.step}</div>
                  <h3 className="text-xl font-semibold mb-2">{phase.title}</h3>
                  <p className="text-white/80">{phase.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Intégration des piliers
            </h2>
            <p className="text-xl text-slate-600 mb-12">
              La vraie puissance vient de la combinaison stratégique de nos 3 piliers
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'IT + Études',
                  description: 'Systèmes MEAL digitaux avec collecte automatisée et analyses statistiques',
                  example: 'Plateforme M&E complète',
                },
                {
                  title: 'Études + Innovation',
                  description: 'Évaluations augmentées par IA avec insights prédictifs',
                  example: 'Prévision d\'impact programme',
                },
                {
                  title: 'IT + Innovation',
                  description: 'Plateformes intelligentes avec automatisation et IA intégrée',
                  example: 'Dashboard prédictif temps réel',
                },
              ].map((combo, index) => (
                <div key={index} className="card p-8">
                  <h3 className="text-2xl font-bold mb-4 text-primary">{combo.title}</h3>
                  <p className="text-slate-600 mb-4">{combo.description}</p>
                  <div className="inline-flex items-center text-teal font-semibold">
                    <ArrowRight size={18} className="mr-2" />
                    {combo.example}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Quel pilier répond à votre besoin ?"
        description="Discutons de votre défi et identifions la combinaison optimale de nos services."
        primaryCTA={{
          text: 'Planifier une consultation',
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
