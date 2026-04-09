import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Code, BarChart3, Lightbulb, ArrowRight, Database, FileText, Cpu,
  Satellite, Wrench, Shield, ChevronRight, Wifi, Users, Globe, TrendingUp
} from 'lucide-react';
import { CTASection } from '../components/CTASection';

const pillars = [
  {
    icon: Code,
    title: 'Prestations Informatiques',
    subtitle: 'Systèmes digitaux robustes',
    description: "Logiciels sur mesure, bases de données, plateformes web & mobile, APIs — nous structurons vos opérations.",
    services: ['Développement logiciels sur mesure', 'Bases de données & APIs', 'Plateformes web et mobiles', "Systèmes d'information"],
    link: '/services#informatique',
    color: 'from-[#0F4C5C] via-[#00B4D8] to-[#0F4C5C]',
    accent: '#00B4D8',
    image: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: BarChart3,
    title: "Bureau d'Études & Évaluations",
    subtitle: 'Insights et évaluations fiables',
    description: "Études statistiques, systèmes MEAL, évaluations baseline/endline — des données qui éclairent vos décisions.",
    services: ['Études statistiques', 'Systèmes MEAL complets', 'Évaluations baseline/endline', 'Audits qualité des données'],
    link: '/services#etudes',
    color: 'from-[#00B4D8] via-[#F77F00] to-[#00B4D8]',
    accent: '#F77F00',
    image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: Lightbulb,
    title: 'Innovation & Digital',
    subtitle: 'Transformation par les systèmes intelligents',
    description: "IA, automatisation, systèmes de décision — nous accélérons votre transformation digitale.",
    services: ["Intégration de l'IA", 'Automatisation des processus', 'Technologies de terrain', 'Systèmes de décision'],
    link: '/services#innovation',
    color: 'from-[#EF476F] via-[#F77F00] to-[#EF476F]',
    accent: '#EF476F',
    image: 'https://images.pexels.com/photos/8438918/pexels-photo-8438918.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: Satellite,
    title: 'Kits Starlink',
    subtitle: 'Connectivité satellite haut débit',
    description: "Vente, livraison et installation professionnelle de kits Starlink pour bureaux, ONG et zones reculées.",
    services: ['Kits résidentiels & business', 'Installation certifiée', 'Configuration & activation', 'Support technique'],
    link: '/services#starlink',
    color: 'from-[#0F4C5C] via-[#00B4D8] to-[#0F4C5C]',
    accent: '#00B4D8',
    image: 'https://images.pexels.com/photos/586063/pexels-photo-586063.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: Wrench,
    title: 'Maintenance',
    subtitle: 'Préventive & Curative',
    description: "Programmes de maintenance structurés pour garantir la continuité et la longévité de vos équipements tech.",
    services: ['Maintenance préventive planifiée', 'Intervention curative rapide', 'Contrats annuels prioritaires', 'Support 24/7'],
    link: '/services#maintenance',
    color: 'from-emerald-600 via-[#00B4D8] to-emerald-600',
    accent: '#10b981',
    image: 'https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

const stats = [
  { value: '50+', label: 'Systèmes Déployés', icon: Database },
  { value: '30+', label: 'Organisations', icon: Users },
  { value: '15+', label: 'Pays', icon: Globe },
  { value: '95%', label: 'Taux de Réussite', icon: TrendingUp },
];

export function Home() {
  return (
    <div className="pt-20">
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[#030f12]">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Data Analytics"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0F4C5C]/95 via-[#030f12]/85 to-[#0F4C5C]/90" />
        </div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-16 -left-16 w-[600px] h-[600px] bg-[#00B4D8] rounded-full mix-blend-multiply filter blur-[160px] opacity-15 animate-blob" />
          <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-[#F77F00] rounded-full mix-blend-multiply filter blur-[140px] opacity-10 animate-blob animation-delay-2000" />
          <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-[#EF476F] rounded-full mix-blend-multiply filter blur-[120px] opacity-8 animate-blob animation-delay-4000" />
        </div>

        <div
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(0,180,216,0.08) 1px, transparent 0)', backgroundSize: '48px 48px' }}
        />

        <div className="container-custom relative z-10 py-32">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-20"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 bg-white/8 backdrop-blur-md border border-[#00B4D8]/30 rounded-full px-6 py-2.5 mb-10"
              >
                <span className="w-2 h-2 rounded-full bg-[#00B4D8] animate-pulse" />
                <span className="text-[#00B4D8] text-sm font-bold tracking-widest uppercase">G-Stat Lab — Systèmes de Décision</span>
              </motion.div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold mb-8 text-white leading-[1.05] tracking-tight font-display">
                Vos données sont du bruit<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B4D8] via-[#F77F00] to-[#EF476F] animate-gradient">
                  jusqu&apos;à ce qu&apos;elles décident
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-white/75 mb-14 leading-relaxed max-w-3xl mx-auto font-light">
                Nous ne fournissons pas de services isolés. Nous concevons des systèmes complets — du digital au satellite — qui génèrent des décisions.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-3 bg-gradient-to-r from-[#F77F00] to-[#EF476F] hover:from-[#c66600] hover:to-[#BF3959] text-white font-bold px-10 py-5 rounded-2xl transition-all duration-300 shadow-2xl hover:shadow-[#F77F00]/40 transform hover:scale-105"
                >
                  Démarrer un projet
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-3 border-2 border-white/25 bg-white/5 backdrop-blur-sm text-white hover:bg-white/12 hover:border-white/40 font-bold px-10 py-5 rounded-2xl transition-all duration-300"
                >
                  Explorer nos services
                  <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="relative text-center p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md hover:border-[#00B4D8]/40 hover:bg-white/8 transition-all duration-300 group overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#00B4D8]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <stat.icon size={24} className="text-[#00B4D8] mx-auto mb-3 group-hover:scale-110 transition-transform relative z-10" />
                  <div className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#F77F00] to-[#EF476F] mb-1 relative z-10">{stat.value}</div>
                  <div className="text-white/65 text-sm font-medium relative z-10">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#00B4D8]/3 rounded-full filter blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#F77F00]/3 rounded-full filter blur-[80px] pointer-events-none" />

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <div className="inline-flex items-center gap-2 bg-[#0F4C5C]/8 border border-[#0F4C5C]/15 rounded-full px-5 py-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0F4C5C]" />
              <span className="text-[#0F4C5C] text-xs font-bold tracking-widest uppercase">Nos 5 Piliers Stratégiques</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-[#0F4C5C] font-display">
              L&apos;écosystème complet<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B4D8] to-[#F77F00]">
                de votre transformation
              </span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              G-Stat Lab opère à travers cinq domaines intégrés qui couvrent l&apos;ensemble du cycle technologique — de la donnée brute jusqu&apos;à la connectivité satellite.
            </p>
          </motion.div>

          <div className="space-y-8">
            {pillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group rounded-3xl overflow-hidden border border-slate-100 shadow-md hover:shadow-2xl transition-all duration-500 bg-white hover:-translate-y-1"
              >
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
                  <div className="lg:col-span-2 relative h-64 lg:h-auto overflow-hidden">
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${pillar.color} opacity-88 group-hover:opacity-80 transition-opacity duration-500`} />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8">
                      <div
                        className="w-20 h-20 rounded-2xl flex items-center justify-center mb-4 border-2 border-white/30 group-hover:scale-110 transition-transform duration-500"
                        style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(12px)' }}
                      >
                        <pillar.icon size={40} className="text-white" />
                      </div>
                      <span className="text-white/70 text-xs font-bold uppercase tracking-widest mb-1">Service</span>
                      <h3 className="text-2xl font-extrabold text-white text-center font-display">{pillar.title}</h3>
                    </div>
                  </div>

                  <div className="lg:col-span-3 p-8 md:p-10 flex flex-col justify-center">
                    <div className="mb-2">
                      <span
                        className="text-xs font-bold uppercase tracking-widest"
                        style={{ color: pillar.accent }}
                      >
                        {pillar.subtitle}
                      </span>
                    </div>
                    <p className="text-slate-600 leading-relaxed mb-6 text-base">{pillar.description}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                      {pillar.services.map((service, i) => (
                        <div key={i} className="flex items-center gap-2.5">
                          <div
                            className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                            style={{ background: `${pillar.accent}20` }}
                          >
                            <div className="w-1.5 h-1.5 rounded-full" style={{ background: pillar.accent }} />
                          </div>
                          <span className="text-slate-700 text-sm font-medium">{service}</span>
                        </div>
                      ))}
                    </div>

                    <Link
                      to={pillar.link}
                      className="inline-flex items-center gap-2 font-bold text-sm group/link w-fit"
                      style={{ color: pillar.accent }}
                    >
                      Découvrir ce service
                      <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#030f12] text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00B4D8] rounded-full filter blur-[150px] opacity-8 animate-blob" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#F77F00] rounded-full filter blur-[120px] opacity-6 animate-blob animation-delay-2000" />
          <div
            className="absolute inset-0"
            style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(0,180,216,0.06) 1px, transparent 0)', backgroundSize: '40px 40px' }}
          />
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 bg-white/8 border border-white/15 rounded-full px-5 py-2 mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F77F00]" />
                <span className="text-white/70 text-xs font-bold tracking-widest uppercase">Pourquoi nous choisir</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold mb-16 font-display">
                Pourquoi{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B4D8] to-[#F77F00]">
                  G-Stat Lab ?
                </span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Database,
                  title: 'Approche Systémique',
                  description: 'Nous concevons des systèmes intégrés qui se complètent, pas des solutions isolées qui créent des silos.',
                  color: '#00B4D8',
                },
                {
                  icon: FileText,
                  title: 'Expertise 5 Domaines',
                  description: 'Informatique, études, innovation, connectivité satellite et maintenance — sous un seul toit.',
                  color: '#F77F00',
                },
                {
                  icon: Cpu,
                  title: 'Résultats Mesurables',
                  description: 'KPIs définis dès le départ, délais respectés, impact quantifiable. Zéro vague.',
                  color: '#EF476F',
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group text-center p-8 rounded-3xl border border-white/8 bg-white/4 backdrop-blur-sm hover:border-white/20 hover:bg-white/8 transition-all duration-300"
                >
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl border border-white/10"
                    style={{ background: `${item.color}15` }}
                  >
                    <item.icon size={36} style={{ color: item.color }} />
                  </div>
                  <h3 className="text-xl font-bold mb-4 group-hover:text-white transition-colors font-display">{item.title}</h3>
                  <p className="text-white/65 group-hover:text-white/85 transition-colors leading-relaxed text-sm">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00B4D8]/5 rounded-full filter blur-[100px] pointer-events-none" />

        <div className="container-custom relative z-10">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-[#0F4C5C] font-display">
                Connectez-vous partout
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B4D8] to-[#0F4C5C]">avec Starlink</span>
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
                Nouveau service phare : G-Stat Lab vous propose les kits Starlink avec installation professionnelle. Internet haut débit par satellite — même au bout du monde.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative rounded-3xl overflow-hidden shadow-2xl group h-96"
              >
                <img
                  src="https://images.pexels.com/photos/2152/sky-earth-space-working.jpg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Starlink Satellite"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F4C5C]/90 via-[#0F4C5C]/40 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-[#00B4D8]/20 border border-[#00B4D8]/40 flex items-center justify-center">
                      <Satellite size={20} className="text-[#00B4D8]" />
                    </div>
                    <span className="text-[#00B4D8] font-bold text-sm uppercase tracking-wider">Starlink</span>
                  </div>
                  <div className="text-2xl font-extrabold text-white mb-1">200 Mbps par satellite</div>
                  <div className="text-white/70 text-sm">Installation en 24h — partout en RDC</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                {[
                  { icon: Wifi, title: 'Haut débit illimité', desc: "Jusqu'à 200 Mbps en download, latence < 40ms — idéal pour visioconférence, cloud et streaming" },
                  { icon: Globe, title: 'Couverture nationale', desc: 'Kinshasa, provinces reculées, zones sans fibre — Starlink connecte là où les autres ne vont pas' },
                  { icon: Shield, title: 'Installation certifiée', desc: 'Pose, orientation, configuration et test par nos techniciens — garantie sur la prestation' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-5 p-5 rounded-2xl border border-slate-200 bg-white hover:border-[#00B4D8]/30 hover:shadow-lg transition-all duration-300 group">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00B4D8] to-[#0F4C5C] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <item.icon size={22} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0F4C5C] mb-1">{item.title}</h4>
                      <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}

                <Link
                  to="/services#starlink"
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-[#00B4D8] to-[#0F4C5C] text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-xl hover:shadow-[#00B4D8]/30 transform hover:scale-105 group"
                >
                  Commander un Kit Starlink
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Prêt à transformer vos données en décisions ?"
        description="Discutons de votre défi et identifions le pilier stratégique qui répond à vos besoins."
        primaryCTA={{ text: 'Planifier une consultation', link: '/contact' }}
        secondaryCTA={{ text: 'Découvrir nos services', link: '/services' }}
      />
    </div>
  );
}
