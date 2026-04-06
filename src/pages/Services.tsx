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
      color: 'from-primary via-teal to-primary',
      image: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=1920',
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
      color: 'from-teal via-gold to-teal',
      image: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=1920',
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
      color: 'from-coral via-gold to-coral',
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1920',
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
      <section className="section-padding bg-gradient-to-br from-primary via-teal to-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.pexels.com/photos/325111/pexels-photo-325111.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Technology"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-96 h-96 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute top-20 right-20 w-96 h-96 bg-gold-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-20 left-1/2 w-96 h-96 bg-coral-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-8 font-display">
              Nos 3 <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-coral-300 to-gold-400 animate-gradient">Piliers Stratégiques</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/95 leading-relaxed font-light">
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
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative mb-12 rounded-3xl overflow-hidden shadow-2xl group"
              >
                <div className="absolute inset-0">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-r ${pillar.color} opacity-85 group-hover:opacity-75 transition-opacity duration-500`}></div>
                </div>
                <div className="relative z-10 flex items-start space-x-6 p-12 text-white">
                  <div className="w-28 h-28 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center flex-shrink-0 border-2 border-white/20 group-hover:border-white/40 transition-all duration-300 animate-pulse-glow">
                    <pillar.icon size={56} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-4xl md:text-5xl font-extrabold mb-4 font-display">{pillar.title}</h2>
                    <p className="text-xl text-gold-200 font-bold mb-4">{pillar.subtitle}</p>
                    <p className="text-lg text-white/95 leading-relaxed max-w-3xl">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {pillar.services.map((service, index) => (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="relative card p-8 group overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-teal/5 to-transparent rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
                    <div className={`w-16 h-16 bg-gradient-to-br ${pillar.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300 relative z-10`}>
                      <service.icon size={32} className="text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-6 group-hover:text-primary transition-colors font-display">{service.title}</h3>

                    <div className="space-y-5">
                      <div className="relative pl-4 border-l-2 border-slate-200 group-hover:border-slate-300 transition-colors">
                        <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                          Problème
                        </div>
                        <p className="text-slate-600 leading-relaxed">{service.problem}</p>
                      </div>

                      <div className="relative pl-4 border-l-2 border-teal/50 group-hover:border-teal transition-colors">
                        <div className="text-xs font-bold text-teal uppercase tracking-wider mb-2">
                          Solution
                        </div>
                        <p className="text-slate-700 font-medium leading-relaxed">{service.solution}</p>
                      </div>

                      <div className="relative pl-4 border-l-2 border-gold/50 group-hover:border-gold transition-colors">
                        <div className="text-xs font-bold text-gold uppercase tracking-wider mb-2">
                          Impact
                        </div>
                        <p className="text-slate-700 font-bold leading-relaxed">{service.impact}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="section-padding bg-gradient-to-br from-primary via-teal to-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '40px 40px'}}></div>
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-extrabold mb-6 font-display"
            >
              Notre méthodologie
            </motion.h2>
            <p className="text-xl text-white/95 mb-12 font-light">
              Quelle que soit le pilier, nous suivons une approche structurée et éprouvée
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: '01', title: 'Diagnostic', description: 'Comprendre votre défi spécifique' },
                { step: '02', title: 'Conception', description: 'Architecturer la solution adaptée' },
                { step: '03', title: 'Déploiement', description: 'Construire avec votre équipe' },
                { step: '04', title: 'Transfert', description: 'Assurer l\'autonomie complète' },
              ].map((phase, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group"
                >
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 group-hover:border-gold/50 transition-all duration-300 group-hover:bg-white/10 h-full">
                    <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-gold to-coral mb-4 font-display">{phase.step}</div>
                    <h3 className="text-xl font-bold mb-3 group-hover:text-gold transition-colors">{phase.title}</h3>
                    <p className="text-white/80 group-hover:text-white transition-colors">{phase.description}</p>
                  </div>
                  {index < 3 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-gold to-transparent"></div>
                  )}
                </motion.div>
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
