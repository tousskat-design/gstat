import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrainingCard } from '../components/TrainingCard';
import { CTASection } from '../components/CTASection';

export function Trainings() {
  const [filter, setFilter] = useState('all');

  const heroImage = 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1920';

  const trainings = [
    {
      title: 'Excel Avancé pour l\'Analyse de Données',
      category: 'data-analysis',
      duration: '3 jours',
      level: 'intermediate',
      description: 'Maîtrisez les tableaux croisés dynamiques, formules avancées, validation de données et création de tableaux de bord.',
      objectives: [
        'Construire des tableaux de bord dynamiques avec TCD',
        'Utiliser les formules avancées (INDEX-EQUIV, formules matricielles)',
        'Automatiser les rapports avec les macros',
        'Créer des visualisations de données professionnelles',
      ],
      targetAudience: 'Agents S&E, analystes de données, chefs de projet',
      practicalOutcomes: [
        'Réduire le temps de création de rapports de 70%',
        'Construire des tableaux de bord mensuels automatisés',
        'Éliminer les erreurs de saisie manuelle',
      ],
      price: 'Nous contacter',
      nextSession: '2026-04-15',
    },
    {
      title: 'Power BI: From Data to Insights',
      category: 'data-analysis',
      duration: '5 days',
      level: 'intermediate',
      description: 'Complete Power BI training: data modeling, DAX, visualization best practices, and deployment.',
      objectives: [
        'Connect to multiple data sources',
        'Design star schema data models',
        'Write DAX measures and calculated columns',
        'Build interactive dashboards',
        'Publish and share reports securely',
      ],
      targetAudience: 'BI analysts, decision-makers, data managers',
      practicalOutcomes: [
        'Build department dashboards',
        'Automate KPI reporting',
        'Enable self-service analytics',
      ],
      price: 'Contact us',
      nextSession: '2026-04-22',
    },
    {
      title: 'Python for Data Analysis',
      category: 'data-analysis',
      duration: '5 days',
      level: 'intermediate',
      description: 'Practical Python training focused on data manipulation, analysis, and visualization with pandas and matplotlib.',
      objectives: [
        'Master pandas for data manipulation',
        'Clean and transform messy datasets',
        'Perform statistical analysis',
        'Create publication-quality visualizations',
        'Automate repetitive analysis tasks',
      ],
      targetAudience: 'Data analysts, researchers, technical staff',
      practicalOutcomes: [
        'Automate data cleaning workflows',
        'Analyze datasets with millions of rows',
        'Generate automated reports',
      ],
      price: 'Contact us',
    },
    {
      title: 'MEAL Systems Design',
      category: 'meal',
      duration: '3 days',
      level: 'advanced',
      description: 'Design and implement robust M&E frameworks, indicator selection, data quality assurance, and MEAL digitalization.',
      objectives: [
        'Design theory of change and log frames',
        'Select SMART indicators',
        'Build data collection tools',
        'Design MEAL information systems',
        'Implement data quality protocols',
      ],
      targetAudience: 'M&E managers, program directors, MEAL coordinators',
      practicalOutcomes: [
        'Design complete MEAL frameworks',
        'Build digital data collection systems',
        'Implement quality assurance protocols',
      ],
      price: 'Contact us',
      nextSession: '2026-05-10',
    },
    {
      title: 'KoboToolbox: Digital Data Collection',
      category: 'meal',
      duration: '2 days',
      level: 'beginner',
      description: 'Build mobile data collection forms, deploy to field teams, and analyze results in KoboToolbox.',
      objectives: [
        'Design survey forms with logic',
        'Deploy to mobile devices',
        'Collect GPS and photo data',
        'Export and analyze data',
        'Build basic dashboards',
      ],
      targetAudience: 'Field coordinators, M&E officers, survey teams',
      practicalOutcomes: [
        'Replace paper forms with mobile collection',
        'Real-time data visibility',
        'Reduce data entry time to zero',
      ],
      price: 'Contact us',
    },
    {
      title: 'Microsoft Office Suite Mastery',
      category: 'office-tools',
      duration: '5 days',
      level: 'beginner',
      description: 'Complete training on Word, Excel, PowerPoint, and Outlook for professional productivity.',
      objectives: [
        'Create professional documents in Word',
        'Build spreadsheets and charts in Excel',
        'Design compelling presentations',
        'Manage email and calendar effectively',
      ],
      targetAudience: 'Administrative staff, program assistants, all staff',
      practicalOutcomes: [
        'Professional document creation',
        'Efficient data organization',
        'Polished presentations',
      ],
      price: 'Contact us',
      nextSession: '2026-04-28',
    },
    {
      title: 'ChatGPT for Professional Work',
      category: 'ai',
      duration: '1 day',
      level: 'beginner',
      description: 'Practical AI training: use ChatGPT and other AI tools to boost productivity and work quality.',
      objectives: [
        'Write effective prompts',
        'Generate and refine content',
        'Analyze data with AI assistance',
        'Automate routine tasks',
        'Understand AI limitations',
      ],
      targetAudience: 'All professional staff',
      practicalOutcomes: [
        'Draft reports 3x faster',
        'Generate data summaries instantly',
        'Brainstorm solutions effectively',
      ],
      price: 'Contact us',
      nextSession: '2026-04-12',
    },
    {
      title: 'AI-Powered Data Analysis',
      category: 'ai',
      duration: '3 days',
      level: 'advanced',
      description: 'Use AI and machine learning tools to extract insights, predict trends, and automate analysis.',
      objectives: [
        'Apply ML to business problems',
        'Build predictive models',
        'Use AutoML platforms',
        'Interpret AI results',
        'Deploy AI in workflows',
      ],
      targetAudience: 'Data analysts, researchers, technical managers',
      practicalOutcomes: [
        'Predict trends and outcomes',
        'Automate pattern detection',
        'Build recommendation systems',
      ],
      price: 'Contact us',
    },
  ];

  const categories = [
    { value: 'all', label: 'All Trainings' },
    { value: 'data-analysis', label: 'Data Analysis' },
    { value: 'meal', label: 'MEAL' },
    { value: 'office-tools', label: 'Office Tools' },
    { value: 'ai', label: 'AI & Automation' },
  ];

  const filteredTrainings = filter === 'all'
    ? trainings
    : trainings.filter(t => t.category === filter);

  return (
    <div className="pt-20">
      <section className="section-padding bg-gradient-to-br from-slate-50 to-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-8">
              Bâtir la capacité. <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-teal">Pas la dépendance.</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Formations professionnelles qui créent des équipes autonomes capables de maîtriser leurs systèmes de données.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setFilter(cat.value)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  filter === cat.value
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTrainings.map((training, index) => (
              <motion.div
                key={training.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <TrainingCard
                  title={training.title}
                  category={training.category}
                  duration={training.duration}
                  level={training.level}
                  description={training.description}
                  link="/contact"
                  nextSession={training.nextSession}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
              Our training approach
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: 'Practical, not theoretical',
                  description: 'Every training is 70% hands-on practice with real datasets and scenarios.',
                },
                {
                  title: 'Job-ready skills',
                  description: 'Learn what you\'ll actually use on Monday, not academic concepts.',
                },
                {
                  title: 'Small cohorts',
                  description: 'Maximum 15 participants per session for personalized attention.',
                },
                {
                  title: 'Post-training support',
                  description: '30 days of email support to help apply what you learned.',
                },
                {
                  title: 'Custom curriculum',
                  description: 'We adapt content to your organization\'s actual tools and data.',
                },
                {
                  title: 'Certification',
                  description: 'Receive recognized certification upon successful completion.',
                },
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary to-teal rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold">✓</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-slate-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Corporate training packages
            </h2>
            <p className="text-xl text-slate-600 mb-12">
              Train your entire team with customized programs delivered at your location.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { size: '5-10 people', discount: '10% off' },
                { size: '11-20 people', discount: '20% off' },
                { size: '21+ people', discount: 'Custom pricing' },
              ].map((pkg, index) => (
                <div key={index} className="card p-8">
                  <div className="text-3xl font-bold text-primary mb-2">{pkg.size}</div>
                  <div className="text-xl font-semibold text-teal mb-4">{pkg.discount}</div>
                  <p className="text-slate-600 text-sm">
                    On-site delivery available. Custom curriculum tailored to your needs.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Invest in your team's capability"
        description="Contact us to discuss training needs, schedule sessions, or design custom curriculum."
        primaryCTA={{
          text: 'Register for training',
          link: '/contact',
        }}
        secondaryCTA={{
          text: 'Request custom program',
          link: '/contact',
        }}
      />
    </div>
  );
}
