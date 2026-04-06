import { motion } from 'framer-motion';
import { Target, Users, Lightbulb, Award, TrendingUp, Globe } from 'lucide-react';
import { CTASection } from '../components/CTASection';

export function About() {
  return (
    <div className="pt-20">
      <section className="section-padding bg-gradient-to-br from-primary via-teal to-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Team collaboration"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-96 h-96 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-gold-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-coral-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-8 font-display">
              Nous sommes des <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-coral-300 to-gold-400 animate-gradient">architectes de systèmes</span>, pas des constructeurs d'outils
            </h1>
            <p className="text-xl md:text-2xl text-white/95 leading-relaxed font-light">
              G-Stat Lab existe pour éliminer l'écart entre la disponibilité des données et l'action stratégique. Nous concevons des systèmes de décision pour les organisations qui refusent de fonctionner uniquement à l'intuition.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Notre mission</h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                Transformer les données organisationnelles complexes en intelligence stratégique temps réel à travers des systèmes qui sont :
              </p>
              <ul className="space-y-4">
                {[
                  'Actionnables : Chaque métrique génère une décision',
                  'Fiables : Qualité de données en laquelle vous pouvez avoir confiance',
                  'Évolutifs : Croissant avec votre organisation',
                  'Durables : Les équipes possèdent le système, n\'en dépendent pas',
                ].map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-teal rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-sm font-bold">{index + 1}</span>
                    </div>
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                  alt="Global team"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/95 to-teal/95"></div>
              </div>
              <div className="relative z-10 p-12 text-white">
                <h3 className="text-3xl font-bold mb-6">Nous servons</h3>
                <ul className="space-y-4 text-lg">
                  <li>ONGs internationales</li>
                  <li>Agences des Nations Unies</li>
                  <li>Ministères gouvernementaux</li>
                  <li>Organisations du secteur privé</li>
                  <li>Institutions de recherche</li>
                </ul>
                <div className="mt-8 pt-8 border-t border-white/20">
                  <div className="text-4xl font-bold mb-2 text-gold">15+ pays</div>
                  <div className="text-white/80">À travers l'Afrique et au-delà</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Principes fondamentaux
            </h2>
            <p className="text-xl text-slate-600">
              Comment nous travaillons avec les organisations sérieuses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: 'Problème d\'abord',
                description: 'Nous commençons par votre goulot décisionnel, pas par la technologie.',
              },
              {
                icon: Users,
                title: 'Propriété d\'équipe',
                description: 'Votre équipe possède le système. Nous transférons les connaissances, ne créons pas la dépendance.',
              },
              {
                icon: TrendingUp,
                title: 'Impact mesurable',
                description: 'Chaque système génère un ROI quantifiable dans des délais définis.',
              },
              {
                icon: Lightbulb,
                title: 'Innovation ancrée',
                description: 'Nous utilisons une technologie éprouvée adaptée à votre réalité opérationnelle.',
              },
              {
                icon: Award,
                title: 'Obsédé de qualité',
                description: 'La qualité des données est la fondation. Les mauvaises données tuent les bonnes décisions.',
              },
              {
                icon: Globe,
                title: 'Conscient du contexte',
                description: 'Systèmes conçus pour les contraintes du monde réel, pas les conditions idéales.',
              },
            ].map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card p-8 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-teal/10 to-transparent rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500"></div>
                <div className="w-16 h-16 bg-gradient-to-br from-primary via-teal to-teal rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300 relative z-10 animate-pulse-glow">
                  <principle.icon size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors font-display">{principle.title}</h3>
                <p className="text-slate-600 leading-relaxed group-hover:text-slate-700 transition-colors">{principle.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img
            src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1920&q=80"
            alt="Code"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
              Notre expertise
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="card p-8 border-l-4 border-primary">
                <h3 className="text-2xl font-semibold mb-6 flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-teal rounded-lg flex items-center justify-center mr-3">
                    <span className="text-white font-bold">T</span>
                  </div>
                  Technique
                </h3>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-start">
                    <span className="text-teal mr-2">▸</span>
                    Architecture de bases de données
                  </li>
                  <li className="flex items-start">
                    <span className="text-teal mr-2">▸</span>
                    Business intelligence
                  </li>
                  <li className="flex items-start">
                    <span className="text-teal mr-2">▸</span>
                    Data science & ML
                  </li>
                  <li className="flex items-start">
                    <span className="text-teal mr-2">▸</span>
                    Développement d'API
                  </li>
                  <li className="flex items-start">
                    <span className="text-teal mr-2">▸</span>
                    Infrastructure cloud
                  </li>
                </ul>
              </div>
              <div className="card p-8 border-l-4 border-teal">
                <h3 className="text-2xl font-semibold mb-6 flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-br from-teal to-gold rounded-lg flex items-center justify-center mr-3">
                    <span className="text-white font-bold">S</span>
                  </div>
                  Sectoriel
                </h3>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">▸</span>
                    Systèmes MEAL
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">▸</span>
                    Plateformes ICT4D
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">▸</span>
                    Systèmes d'information sanitaire
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">▸</span>
                    Analytique éducation
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">▸</span>
                    Intelligence chaîne logistique
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Prêt à transformer les données en décisions ?"
        description="Discutons de votre défi décisionnel et concevons un système qui le résout."
        primaryCTA={{
          text: 'Démarrer une conversation',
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
