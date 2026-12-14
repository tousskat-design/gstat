import { motion } from 'framer-motion';
import { Target, Users, Lightbulb, Award, TrendingUp, Globe, CheckCircle2, ArrowRight } from 'lucide-react';
import { CTASection } from '../components/CTASection';
import { PageHero } from '../components/PageHero';

const heroSlides = [
  { image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1920', label: 'Collaboration stratégique' },
  { image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1920', label: 'Architecture de systèmes' },
  { image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1920', label: 'Équipe pluridisciplinaire' },
  { image: 'https://images.pexels.com/photos/7096/people-woman-coffee-meeting.jpg?auto=compress&cs=tinysrgb&w=1920', label: 'Vision & Impact' },
];

const principles = [
  { icon: Target, title: "Problème d'abord", description: 'Nous commençons par votre goulot décisionnel, pas par la technologie.', accent: '#5E8FA3' },
  { icon: Users, title: "Propriété d'équipe", description: 'Votre équipe possède le système. Nous transférons les connaissances, ne créons pas la dépendance.', accent: '#C08B52' },
  { icon: TrendingUp, title: 'Impact mesurable', description: 'Chaque système génère un ROI quantifiable dans des délais définis.', accent: '#C98B8B' },
  { icon: Lightbulb, title: 'Innovation ancrée', description: "Nous utilisons une technologie éprouvée adaptée à votre réalité opérationnelle.", accent: '#6B9E8F' },
  { icon: Award, title: 'Obsédé de qualité', description: 'La qualité des données est la fondation. Les mauvaises données tuent les bonnes décisions.', accent: '#5E8FA3' },
  { icon: Globe, title: 'Conscient du contexte', description: 'Systèmes conçus pour les contraintes du monde réel, pas les conditions idéales.', accent: '#C08B52' },
];

const techExpertise = [
  'Architecture de bases de données',
  'Business intelligence',
  'Data science & Machine Learning',
  "Développement d'API",
  'Infrastructure cloud',
  'Connectivité satellite (Starlink)',
];

const sectorExpertise = [
  'Systèmes MEAL',
  'Plateformes ICT4D',
  "Systèmes d'information sanitaire",
  'Analytique éducation',
  'Intelligence chaîne logistique',
  'Systèmes de décision ONG',
];

export function About() {
  return (
    <div className="pt-[72px]">
      <PageHero
        badge="À propos de G-Stat Lab"
        title={
          <>
            Architectes de systèmes,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5E8FA3] via-[#C08B52] to-[#C98B8B] animate-gradient">
              pas constructeurs d&apos;outils
            </span>
          </>
        }
        subtitle="G-Stat Lab existe pour éliminer l'écart entre la disponibilité des données et l'action stratégique. Nous concevons des systèmes de décision pour les organisations qui refusent de fonctionner uniquement à l'intuition."
        slides={heroSlides}
      />

      <section className="section-padding bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#5E8FA3]/3 rounded-full filter blur-[120px] pointer-events-none" />

        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 bg-[#0F4C5C]/8 border border-[#0F4C5C]/15 rounded-full px-5 py-2 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0F4C5C]" />
                <span className="text-[#0F4C5C] text-xs font-bold tracking-widest uppercase">Notre Mission</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-[#0F4C5C] font-display leading-tight">
                Transformer les données en{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5E8FA3] to-[#C08B52]">
                  intelligence stratégique
                </span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                Transformer les données organisationnelles complexes en intelligence stratégique temps réel à travers des systèmes qui créent de la valeur durable.
              </p>
              <div className="space-y-4">
                {[
                  { label: 'Actionnables', desc: 'Chaque métrique génère une décision' },
                  { label: 'Fiables', desc: 'Qualité de données en laquelle vous pouvez avoir confiance' },
                  { label: 'Évolutifs', desc: 'Croissant avec votre organisation' },
                  { label: 'Durables', desc: "Les équipes possèdent le système, n'en dépendent pas" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0F4C5C] to-[#5E8FA3] flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                      <CheckCircle2 size={20} className="text-white" />
                    </div>
                    <div>
                      <span className="font-bold text-[#0F4C5C]">{item.label} : </span>
                      <span className="text-slate-600">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Global team"
                  className="w-full h-full object-cover"
                  style={{ minHeight: 480 }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#0F4C5C]/92 via-[#0F4C5C]/80 to-[#5E8FA3]/70" />
                <div className="absolute inset-0 flex flex-col justify-end p-10 text-white">
                  <h3 className="text-3xl font-extrabold mb-6 font-display">Nous servons</h3>
                  <ul className="space-y-3">
                    {['ONGs internationales', 'Agences des Nations Unies', 'Ministères gouvernementaux', 'Organisations du secteur privé', 'Institutions de recherche'].map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <ArrowRight size={16} className="text-[#5E8FA3] flex-shrink-0" />
                        <span className="text-white/90 font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-8 border-t border-white/20 grid grid-cols-2 gap-6">
                    <div>
                      <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#C08B52] to-[#C98B8B]">15+</div>
                      <div className="text-white/75 text-sm mt-1">Pays à travers l'Afrique</div>
                    </div>
                    <div>
                      <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#5E8FA3] to-[#C08B52]">50+</div>
                      <div className="text-white/75 text-sm mt-1">Systèmes déployés</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-[#C08B52] to-[#C98B8B] rounded-3xl flex items-center justify-center shadow-2xl rotate-6">
                <div className="text-center -rotate-6">
                  <div className="text-3xl font-black text-white">95%</div>
                  <div className="text-white/80 text-xs font-bold">Réussite</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#030f12] text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#5E8FA3] rounded-full filter blur-[150px] opacity-8 animate-blob" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#C98B8B] rounded-full filter blur-[120px] opacity-6 animate-blob animation-delay-2000" />
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(94,143,163,0.06) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-white/8 border border-white/15 rounded-full px-5 py-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C08B52]" />
              <span className="text-white/70 text-xs font-bold tracking-widest uppercase">Ce qui nous définit</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold font-display">
              Principes{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5E8FA3] to-[#C08B52]">
                fondamentaux
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {principles.map((p, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group relative p-7 rounded-2xl border border-white/8 bg-white/4 backdrop-blur-sm hover:border-white/20 hover:bg-white/8 transition-all duration-300 overflow-hidden"
              >
                <div
                  className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-5 group-hover:opacity-10 transition-opacity"
                  style={{ background: p.accent }}
                />
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg border border-white/10"
                  style={{ background: `${p.accent}18` }}
                >
                  <p.icon size={28} style={{ color: p.accent }} />
                </div>
                <h3 className="text-lg font-bold mb-3 font-display text-white">{p.title}</h3>
                <p className="text-white/60 leading-relaxed text-sm group-hover:text-white/80 transition-colors">{p.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#C08B52]/4 rounded-full filter blur-[100px] pointer-events-none" />

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#0F4C5C] font-display">
              Notre{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5E8FA3] to-[#C08B52]">expertise</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              { label: 'Technique', color: '#5E8FA3', items: techExpertise, letter: 'T' },
              { label: 'Sectorielle', color: '#C08B52', items: sectorExpertise, letter: 'S' },
            ].map((col, ci) => (
              <motion.div
                key={ci}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: ci * 0.15 }}
                className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div
                  className="p-6 flex items-center gap-4"
                  style={{ background: `linear-gradient(135deg, ${col.color}15, ${col.color}05)`, borderBottom: `2px solid ${col.color}25` }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg font-extrabold text-lg text-white font-display"
                    style={{ background: `linear-gradient(135deg, ${col.color}, ${col.color}88)` }}
                  >
                    {col.letter}
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-slate-500">Expertise</div>
                    <h3 className="text-xl font-bold text-[#0F4C5C] font-display">{col.label}</h3>
                  </div>
                </div>
                <div className="p-6 space-y-3">
                  {col.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 group/item">
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 group-hover/item:scale-110 transition-transform"
                        style={{ background: `${col.color}15` }}
                      >
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: col.color }} />
                      </div>
                      <span className="text-slate-700 text-sm font-medium group-hover/item:text-[#0F4C5C] transition-colors">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Prêt à transformer les données en décisions ?"
        description="Discutons de votre défi décisionnel et concevons un système qui le résout."
        primaryCTA={{ text: 'Démarrer une conversation', link: '/contact' }}
        secondaryCTA={{ text: 'Voir nos réalisations', link: '/realisations' }}
      />
    </div>
  );
}
