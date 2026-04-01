import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Code, BarChart3, Lightbulb, ArrowRight, Database, FileText, Cpu } from 'lucide-react';
import { CTASection } from '../components/CTASection';

export function Home() {
  const pillars = [
    {
      icon: Code,
      title: 'Prestations de Services Informatiques',
      subtitle: 'Concevoir des systèmes digitaux robustes',
      description: 'Nous développons des logiciels, bases de données, plateformes, APIs et systèmes d\'information qui structurent vos opérations.',
      services: [
        'Développement de logiciels sur mesure',
        'Conception de bases de données',
        'Plateformes web et mobiles',
        'APIs et intégrations',
        'Systèmes d\'information',
      ],
      link: '/services#informatique',
      color: 'from-primary via-teal to-primary',
      image: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: BarChart3,
      title: 'Bureau d\'Études & Évaluations',
      subtitle: 'Produire des insights et évaluations fiables',
      description: 'Nous réalisons des études statistiques, systèmes MEAL, évaluations baseline/endline, enquêtes et audits de qualité des données.',
      services: [
        'Études statistiques',
        'Systèmes MEAL complets',
        'Évaluations baseline/endline',
        'Enquêtes et sondages',
        'Audits qualité des données',
      ],
      link: '/services#etudes',
      color: 'from-teal via-gold to-teal',
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Lightbulb,
      title: 'Innovation & Transformation Digitale',
      subtitle: 'Transformer les opérations par des systèmes intelligents',
      description: 'Nous intégrons l\'IA, automatisons les processus, construisons des systèmes de décision et accompagnons la transformation digitale.',
      services: [
        'Intégration de l\'Intelligence Artificielle',
        'Automatisation des processus',
        'Systèmes de décision',
        'Transformation digitale',
        'Technologies de terrain',
      ],
      link: '/services#innovation',
      color: 'from-coral via-gold to-coral',
      image: 'https://images.pexels.com/photos/8438918/pexels-photo-8438918.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  return (
    <div className="pt-20">
      <section className="relative section-padding bg-gradient-to-br from-primary via-teal-700 to-primary text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Data Analytics"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-teal-600/90 to-primary/95"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-gold-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-coral-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-8 leading-tight">
              Vos données sont du bruit jusqu'à ce qu'elles génèrent des <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-coral-300 to-gold-400 animate-gradient">décisions</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/95 mb-12 leading-relaxed max-w-3xl mx-auto font-light">
              Nous ne fournissons pas de services isolés. Nous concevons des systèmes qui génèrent des décisions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="bg-gradient-to-r from-gold to-coral hover:from-gold-600 hover:to-coral-600 text-white font-bold px-10 py-5 rounded-xl transition-all duration-300 shadow-2xl hover:shadow-gold/50 transform hover:scale-105 inline-flex items-center group">
                Démarrer un projet
                <ArrowRight size={20} className="ml-2 inline group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/services" className="border-2 border-white/80 backdrop-blur-sm bg-white/5 text-white hover:bg-white hover:text-primary font-bold px-10 py-5 rounded-xl transition-all duration-300 inline-flex items-center group shadow-xl">
                Découvrir nos piliers
                <ArrowRight size={20} className="ml-2 inline group-hover:translate-x-1 transition-transform opacity-0 group-hover:opacity-100" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto"
          >
            {[
              { value: '50+', label: 'Systèmes Déployés' },
              { value: '30+', label: 'Organisations' },
              { value: '15+', label: 'Pays' },
              { value: '95%', label: 'Taux de Réussite' },
            ].map((stat, index) => (
              <div key={index} className="text-center bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-gold/50 transition-all duration-300 group hover:scale-105">
                <div className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gold to-coral mb-2">{stat.value}</div>
                <div className="text-white/90 font-medium group-hover:text-white transition-colors">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Nos 3 Piliers Stratégiques
            </h2>
            <p className="text-xl text-slate-600">
              G-Stat Lab opère à travers trois domaines intégrés qui transforment vos données en avantage stratégique.
            </p>
          </div>

          <div className="space-y-12">
            {pillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="card overflow-hidden group"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  <div className="relative h-64 lg:h-auto overflow-hidden">
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${pillar.color} opacity-85 group-hover:opacity-75 transition-opacity duration-500`}></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <pillar.icon size={80} className="text-white opacity-30 group-hover:opacity-50 transform group-hover:scale-125 transition-all duration-500" />
                    </div>
                  </div>

                  <div className="p-10">
                    <div className="flex items-start space-x-4 mb-6">
                      <div className={`w-16 h-16 bg-gradient-to-br ${pillar.color} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
                        <pillar.icon size={32} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl md:text-3xl font-bold mb-2 group-hover:text-primary transition-colors">{pillar.title}</h3>
                        <p className="text-lg text-teal font-semibold">{pillar.subtitle}</p>
                      </div>
                    </div>
                    <p className="text-lg text-slate-600 leading-relaxed mb-6">
                      {pillar.description}
                    </p>

                    <div className="bg-gradient-to-br from-slate-50 to-teal-50/30 rounded-2xl p-6 border border-slate-100 group-hover:border-teal/20 transition-all duration-300">
                      <h4 className="font-bold text-slate-900 mb-4">Services Clés</h4>
                      <ul className="space-y-3">
                        {pillar.services.map((service, i) => (
                          <li key={i} className="flex items-start space-x-2 group/item">
                            <ArrowRight size={18} className="text-teal flex-shrink-0 mt-1 group-hover/item:translate-x-1 transition-transform" />
                            <span className="text-slate-700 group-hover/item:text-slate-900 transition-colors">{service}</span>
                          </li>
                        ))}
                      </ul>
                      <Link
                        to={pillar.link}
                        className="mt-6 inline-flex items-center text-primary font-bold hover:text-teal transition-colors group/link"
                      >
                        En savoir plus
                        <ArrowRight size={18} className="ml-2 group-hover/link:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-br from-primary via-teal to-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-teal-300 rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-300 rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-extrabold mb-6"
            >
              Pourquoi G-Stat Lab ?
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              {[
                {
                  icon: Database,
                  title: 'Approche Systémique',
                  description: 'Nous concevons des systèmes intégrés, pas des solutions isolées',
                },
                {
                  icon: FileText,
                  title: 'Expertise Multidisciplinaire',
                  description: '3 piliers complémentaires : IT, Études, Innovation',
                },
                {
                  icon: Cpu,
                  title: 'Résultats Mesurables',
                  description: 'KPIs définis, délais respectés, impact quantifiable',
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center group"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/20 group-hover:border-gold/50 transition-all duration-300 group-hover:scale-110 shadow-xl">
                    <item.icon size={36} className="text-gold group-hover:text-coral transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-gold transition-colors">{item.title}</h3>
                  <p className="text-white/90 group-hover:text-white transition-colors">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Prêt à transformer vos données en décisions ?"
        description="Discutons de votre défi et identifions le pilier stratégique qui répond à vos besoins."
        primaryCTA={{
          text: 'Planifier une consultation',
          link: '/contact',
        }}
        secondaryCTA={{
          text: 'Découvrir nos services',
          link: '/services',
        }}
      />
    </div>
  );
}
