import { motion } from 'framer-motion';
import {
  Code, BarChart3, Lightbulb, Database, Server, Layers,
  FileBarChart, TrendingUp, PieChart, Brain, Zap, Smartphone,
  ArrowRight, Wifi, Wrench, Shield, Settings, AlertCircle, CheckCircle2,
  Satellite, Activity
} from 'lucide-react';
import { CTASection } from '../components/CTASection';

const pillars = [
  {
    id: 'informatique',
    icon: Code,
    title: 'Prestations de Services Informatiques',
    subtitle: 'Concevoir des systèmes digitaux robustes',
    description: "Nous développons des logiciels, bases de données, plateformes, APIs et systèmes d'information qui structurent vos opérations et automatisent vos processus.",
    gradient: 'from-[#0F4C5C] via-[#00B4D8] to-[#0F4C5C]',
    accent: '#00B4D8',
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
        problem: "Absence de systèmes accessibles pour vos équipes terrain et remote",
        solution: 'Plateformes responsive avec accès multi-device et hors-ligne',
        impact: "Accès 24/7 depuis n'importe où",
      },
    ],
  },
  {
    id: 'etudes',
    icon: BarChart3,
    title: "Bureau d'Études & Évaluations",
    subtitle: 'Produire des insights et évaluations fiables',
    description: "Nous réalisons des études statistiques, systèmes MEAL, évaluations baseline/endline, enquêtes et audits de qualité pour éclairer vos décisions stratégiques.",
    gradient: 'from-[#00B4D8] via-[#F77F00] to-[#00B4D8]',
    accent: '#F77F00',
    image: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=1920',
    services: [
      {
        icon: FileBarChart,
        title: 'Études Statistiques',
        problem: "Manque d'insights quantitatifs pour guider les décisions stratégiques",
        solution: 'Études rigoureuses avec méthodologie scientifique et analyse statistique',
        impact: "Décisions basées sur des preuves, pas sur l'intuition",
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
        problem: "Impossible de mesurer l'impact réel de vos interventions",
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
    description: "Nous intégrons l'IA, automatisons les processus, construisons des systèmes de décision et accompagnons votre transformation digitale complète.",
    gradient: 'from-[#EF476F] via-[#F77F00] to-[#EF476F]',
    accent: '#EF476F',
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1920',
    services: [
      {
        icon: Brain,
        title: "Intégration de l'Intelligence Artificielle",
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

const starlinkFeatures = [
  { icon: Satellite, title: 'Kit Résidentiel Starlink', desc: "Connexion haut débit par satellite pour maisons et bureaux — jusqu'à 200 Mbps" },
  { icon: Wifi, title: 'Kit Business & Maritime', desc: 'Solutions haute performance pour entreprises, ONG et zones reculées' },
  { icon: Settings, title: 'Installation Professionnelle', desc: 'Pose, orientation et configuration optimale par nos techniciens certifiés' },
  { icon: CheckCircle2, title: 'Activation & Test', desc: 'Mise en service complète avec vérification de la qualité du signal' },
];

const maintenanceTypes = [
  {
    type: 'Préventive',
    color: 'from-emerald-500 to-teal-500',
    accent: '#10b981',
    icon: Shield,
    image: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tagline: "Anticiper avant que ça tombe en panne",
    description: "La maintenance préventive est l'art de garder vos systèmes en parfait état de fonctionnement avant qu'un problème ne survienne. Nous planifions des interventions régulières pour maximiser la durée de vie de vos équipements.",
    actions: [
      'Inspection régulière des équipements et câblages',
      'Mise à jour des firmwares et logiciels',
      'Nettoyage et vérification des connexions physiques',
      'Tests de performance et de bande passante',
      'Rapport mensuel de santé du système',
      "Remplacement préventif des pièces d'usure",
    ],
    benefits: ['Réduction de 85% des pannes imprévues', 'Économies sur les réparations d\'urgence', 'Garantie de continuité opérationnelle'],
  },
  {
    type: 'Curative',
    color: 'from-orange-500 to-red-500',
    accent: '#f97316',
    icon: Wrench,
    image: 'https://images.pexels.com/photos/1216544/pexels-photo-1216544.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tagline: 'Intervention rapide, retour à la normale',
    description: "Quand la panne survient, chaque minute compte. Notre équipe de techniciens qualifiés intervient en urgence pour diagnostiquer et résoudre tout type de défaillance matérielle ou logicielle.",
    actions: [
      'Diagnostic rapide sur site ou à distance',
      'Remplacement de matériel défectueux',
      'Réparation et reconfiguration des systèmes',
      'Récupération de données en cas de crash',
      'Restauration des services critiques en priorité',
      'Rapport complet post-intervention',
    ],
    benefits: ["Délai d'intervention < 4h en zone urbaine", 'Support 24/7 pour pannes critiques', 'Garantie sur toutes les réparations effectuées'],
  },
];

export function Services() {
  return (
    <div className="pt-20">
      <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-[#030f12]">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/325111/pexels-photo-325111.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Technology"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0F4C5C]/95 via-[#030f12]/90 to-[#0F4C5C]/80" />
        </div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-10 w-[500px] h-[500px] bg-[#00B4D8] rounded-full mix-blend-multiply filter blur-[120px] opacity-20 animate-blob" />
          <div className="absolute bottom-10 right-20 w-[400px] h-[400px] bg-[#F77F00] rounded-full mix-blend-multiply filter blur-[100px] opacity-15 animate-blob animation-delay-2000" />
          <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-[#EF476F] rounded-full mix-blend-multiply filter blur-[80px] opacity-10 animate-blob animation-delay-4000" />
        </div>

        <div className="container-custom relative z-10 py-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-2 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-[#00B4D8] animate-pulse" />
              <span className="text-white/80 text-sm font-semibold tracking-widest uppercase">Nos Services</span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-8 text-white leading-tight font-display">
              Nos{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B4D8] via-[#F77F00] to-[#EF476F] animate-gradient">
                5 Piliers
              </span>
              <br />de l&apos;Excellence
            </h1>
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed font-light max-w-3xl mx-auto">
              De la conception digitale à la connectivité satellite, en passant par la maintenance terrain — nous couvrons l&apos;intégralité de vos besoins technologiques.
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
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative mb-14 rounded-3xl overflow-hidden shadow-2xl group"
                style={{ minHeight: 280 }}
              >
                <div className="absolute inset-0">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-r ${pillar.gradient} opacity-90`} />
                </div>
                <div className="relative z-10 flex flex-col md:flex-row items-start gap-6 p-10 md:p-14 text-white">
                  <div
                    className="w-24 h-24 rounded-2xl flex items-center justify-center flex-shrink-0 border-2 border-white/30 backdrop-blur-md"
                    style={{ background: 'rgba(255,255,255,0.1)' }}
                  >
                    <pillar.icon size={48} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-3xl md:text-4xl font-extrabold mb-3 font-display">{pillar.title}</h2>
                    <p className="text-lg font-bold mb-3 text-yellow-200">{pillar.subtitle}</p>
                    <p className="text-base text-white/90 leading-relaxed max-w-3xl">{pillar.description}</p>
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
                    <div
                      className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-5 group-hover:opacity-10 transition-opacity duration-500"
                      style={{ background: pillar.accent }}
                    />
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300"
                      style={{ background: `linear-gradient(135deg, ${pillar.accent}dd, ${pillar.accent}88)` }}
                    >
                      <service.icon size={28} className="text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-5 group-hover:text-[#0F4C5C] transition-colors font-display">{service.title}</h3>

                    <div className="space-y-4">
                      <div className="pl-4 border-l-2 border-slate-200">
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Problème</div>
                        <p className="text-slate-600 text-sm leading-relaxed">{service.problem}</p>
                      </div>
                      <div className="pl-4 border-l-2 border-[#00B4D8]/60">
                        <div className="text-xs font-bold text-[#00B4D8] uppercase tracking-wider mb-1">Solution</div>
                        <p className="text-slate-700 text-sm font-medium leading-relaxed">{service.solution}</p>
                      </div>
                      <div className="pl-4 border-l-2 border-[#F77F00]/60">
                        <div className="text-xs font-bold text-[#F77F00] uppercase tracking-wider mb-1">Impact</div>
                        <p className="text-slate-700 text-sm font-bold leading-relaxed">{service.impact}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      <section id="starlink" className="section-padding relative overflow-hidden bg-[#030f12]">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/2152/sky-earth-space-working.jpg?auto=compress&cs=tinysrgb&w=1920"
            alt="Satellite"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#030f12]/95 via-[#0F4C5C]/80 to-[#030f12]/95" />
        </div>
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00B4D8] rounded-full filter blur-[150px] opacity-10 animate-blob" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#F77F00] rounded-full filter blur-[120px] opacity-10 animate-blob animation-delay-2000" />
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-[#00B4D8]/40 rounded-full px-6 py-2 mb-6">
                <Satellite size={16} className="text-[#00B4D8]" />
                <span className="text-[#00B4D8] text-sm font-bold tracking-widest uppercase">Nouveau Service</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 font-display">
                Vente &amp; Installation{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B4D8] to-[#F77F00]">
                  Kits Starlink
                </span>
              </h2>
              <p className="text-xl text-white/75 max-w-3xl mx-auto leading-relaxed">
                Connectez vos bureaux, vos sites terrain et vos communautés éloignées à l&apos;internet haut débit par satellite. G-Stat Lab est votre partenaire pour la vente, la livraison et l&apos;installation professionnelle des kits Starlink.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-16">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
                  <img
                    src="https://images.pexels.com/photos/586063/pexels-photo-586063.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    alt="Starlink Kit Installation"
                    className="w-full h-80 object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030f12]/80 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex gap-3 flex-wrap">
                      {['Kit Standard', 'Kit Business', 'Outils Installation'].map((tag) => (
                        <span
                          key={tag}
                          className="bg-[#00B4D8]/20 border border-[#00B4D8]/40 text-[#00B4D8] text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="relative rounded-2xl overflow-hidden border border-white/10 group h-48">
                    <img
                      src="https://images.pexels.com/photos/2251206/pexels-photo-2251206.jpeg?auto=compress&cs=tinysrgb&w=800"
                      alt="Starlink Dish"
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030f12]/70 to-transparent" />
                    <div className="absolute bottom-3 left-3">
                      <span className="text-white text-xs font-bold">Antenne Dish</span>
                    </div>
                  </div>
                  <div className="relative rounded-2xl overflow-hidden border border-white/10 group h-48">
                    <img
                      src="https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg?auto=compress&cs=tinysrgb&w=800"
                      alt="Installation Tools"
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030f12]/70 to-transparent" />
                    <div className="absolute bottom-3 left-3">
                      <span className="text-white text-xs font-bold">Outils Pro</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-5"
              >
                {starlinkFeatures.map((feat, i) => (
                  <motion.div
                    key={feat.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-5 group p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-[#00B4D8]/40 hover:bg-white/8 transition-all duration-300"
                  >
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#00B4D8] to-[#0F4C5C] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <feat.icon size={26} className="text-white" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-lg mb-1">{feat.title}</h4>
                      <p className="text-white/65 text-sm leading-relaxed">{feat.desc}</p>
                    </div>
                  </motion.div>
                ))}

                <div className="pt-4">
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-3 bg-gradient-to-r from-[#00B4D8] to-[#0F4C5C] hover:from-[#0090AD] hover:to-[#0F4C5C] text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-xl transform hover:scale-105 group"
                  >
                    Commander un Kit Starlink
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {[
                { value: '200 Mbps', label: 'Vitesse max descendante', icon: Wifi },
                { value: '<40ms', label: 'Latence ultra faible', icon: Zap },
                { value: '24h', label: 'Délai de livraison & pose', icon: CheckCircle2 },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="text-center p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-[#F77F00]/40 transition-all duration-300 group"
                >
                  <stat.icon size={32} className="text-[#F77F00] mx-auto mb-3 group-hover:scale-110 transition-transform" />
                  <div className="text-4xl font-extrabold text-white mb-2">{stat.value}</div>
                  <div className="text-white/60 text-sm">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section id="maintenance" className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 bg-[#0F4C5C]/10 border border-[#0F4C5C]/20 rounded-full px-6 py-2 mb-6">
                <Wrench size={16} className="text-[#0F4C5C]" />
                <span className="text-[#0F4C5C] text-sm font-bold tracking-widest uppercase">Maintenance</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-[#0F4C5C] mb-6 font-display">
                Maintenance{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-[#00B4D8]">
                  Préventive
                </span>{' '}
                &amp;{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">
                  Curative
                </span>
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                Protégez vos investissements technologiques avec nos programmes de maintenance structurés. Nous garantissons la continuité de vos systèmes, qu&apos;il s&apos;agisse de les entretenir ou de les réparer.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {maintenanceTypes.map((maint, idx) => (
                <motion.div
                  key={maint.type}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className="group rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 bg-white border border-slate-100 hover:-translate-y-2"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={maint.image}
                      alt={`Maintenance ${maint.type}`}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${maint.color} opacity-85`} />
                    <div className="absolute inset-0 flex flex-col justify-end p-8">
                      <div className="flex items-center gap-4 mb-3">
                        <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border-2 border-white/30">
                          <maint.icon size={28} className="text-white" />
                        </div>
                        <div>
                          <div className="text-white/70 text-xs font-bold uppercase tracking-widest">Maintenance</div>
                          <div className="text-white text-2xl font-extrabold font-display">{maint.type}</div>
                        </div>
                      </div>
                      <p className="text-white/90 text-sm italic font-medium">{maint.tagline}</p>
                    </div>
                  </div>

                  <div className="p-8">
                    <p className="text-slate-600 leading-relaxed mb-6 text-sm">{maint.description}</p>

                    <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <Activity size={18} style={{ color: maint.accent }} />
                      Ce que nous faisons
                    </h4>
                    <ul className="space-y-3 mb-6">
                      {maint.actions.map((action, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2
                            size={18}
                            className="flex-shrink-0 mt-0.5"
                            style={{ color: maint.accent }}
                          />
                          <span className="text-slate-600 text-sm leading-relaxed">{action}</span>
                        </li>
                      ))}
                    </ul>

                    <div
                      className="rounded-2xl p-5 border"
                      style={{ background: `${maint.accent}10`, borderColor: `${maint.accent}30` }}
                    >
                      <h5 className="font-bold text-slate-900 mb-3 text-sm uppercase tracking-wide">Avantages clés</h5>
                      <ul className="space-y-2">
                        {maint.benefits.map((b, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: maint.accent }} />
                            <span className="text-slate-700 text-sm font-semibold">{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-12 relative rounded-3xl overflow-hidden"
            >
              <div className="absolute inset-0">
                <img
                  src="https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?auto=compress&cs=tinysrgb&w=1920"
                  alt="Maintenance team"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0F4C5C]/95 to-[#0F4C5C]/80" />
              </div>
              <div className="relative z-10 p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <AlertCircle size={24} className="text-[#F77F00]" />
                    <span className="text-[#F77F00] font-bold uppercase tracking-wider text-sm">Contrats de Maintenance</span>
                  </div>
                  <h3 className="text-3xl font-extrabold text-white mb-3 font-display">
                    Souscrivez à un contrat annuel
                  </h3>
                  <p className="text-white/75 max-w-xl leading-relaxed">
                    Bénéficiez d&apos;un suivi prioritaire, de rapports mensuels et d&apos;interventions à tarif préférentiel. Nos contrats de maintenance couvrent tous vos équipements informatiques, réseau et Starlink.
                  </p>
                </div>
                <a
                  href="/contact"
                  className="flex-shrink-0 inline-flex items-center gap-3 bg-gradient-to-r from-[#F77F00] to-[#EF476F] hover:from-[#c66600] hover:to-[#BF3959] text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-xl transform hover:scale-105 group"
                >
                  Demander un devis
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-br from-[#0F4C5C] via-[#00B4D8]/20 to-[#0F4C5C] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute top-0 left-0 w-full h-full"
            style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)', backgroundSize: '40px 40px' }}
          />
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
            <p className="text-xl text-white/80 mb-14 font-light">
              Quelle que soit le pilier, nous suivons une approche structurée et éprouvée
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: '01', title: 'Diagnostic', description: 'Comprendre votre défi spécifique' },
                { step: '02', title: 'Conception', description: 'Architecturer la solution adaptée' },
                { step: '03', title: 'Déploiement', description: 'Construire avec votre équipe' },
                { step: '04', title: 'Transfert', description: "Assurer l'autonomie complète" },
              ].map((phase, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group"
                >
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 group-hover:border-[#F77F00]/50 transition-all duration-300 group-hover:bg-white/10 h-full">
                    <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-[#F77F00] to-[#EF476F] mb-4 font-display">{phase.step}</div>
                    <h3 className="text-xl font-bold mb-3 group-hover:text-[#F77F00] transition-colors">{phase.title}</h3>
                    <p className="text-white/75 group-hover:text-white transition-colors text-sm">{phase.description}</p>
                  </div>
                  {index < 3 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-[#F77F00] to-transparent" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Quel service répond à votre besoin ?"
        description="Discutons de votre défi et identifions la combinaison optimale de nos services."
        primaryCTA={{ text: 'Planifier une consultation', link: '/contact' }}
        secondaryCTA={{ text: 'Voir nos réalisations', link: '/realisations' }}
      />
    </div>
  );
}
