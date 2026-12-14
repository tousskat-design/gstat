import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle, Sparkles, Bot } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { generateWhatsAppLink } from '../lib/utils';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  organization: z.string().optional(),
  need: z.string().min(10, 'Please describe your need in at least 10 characters'),
  budget: z.string().optional(),
  source: z.enum(['contact', 'quote', 'training', 'service', 'offer']),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      source: 'contact',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const { error } = await supabase.from('leads').insert([
        {
          name: data.name,
          email: data.email,
          phone: data.phone,
          organization: data.organization || null,
          need: data.need,
          budget: data.budget || null,
          source: data.source,
          status: 'new',
        },
      ]);

      if (error) throw error;

      setSubmitSuccess(true);
      reset();

      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitError('Une erreur est survenue. Veuillez réessayer ou nous contacter directement.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappMessage = "Bonjour, j'aimerais discuter d'un projet avec G-Stat Lab.";

  return (
    <div className="pt-20">
      <section className="section-padding bg-gradient-to-br from-primary via-gold to-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Contact"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-96 h-96 bg-teal-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-coral-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        </div>
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-8 font-display">
              Concevons <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-900 via-slate-900 to-primary-900 animate-gradient">votre système</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/95 leading-relaxed font-light">
              Réservez une consultation. Discutez de votre défi décisionnel. Obtenez une solution conçue pour votre contexte.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-8">Informations de Contact</h2>

              <div className="space-y-6 mb-12">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-teal rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Localisation</h3>
                    <p className="text-slate-600">Kinshasa, République Démocratique du Congo</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-teal rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Téléphone</h3>
                    <a href="tel:+243991736654" className="text-slate-600 hover:text-primary transition-colors">
                      +243 991 736 654
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-teal rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Email</h3>
                    <a href="mailto:contact@gstatlab.com" className="text-slate-600 hover:text-primary transition-colors">
                      contact@gstatlab.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MessageCircle size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">WhatsApp</h3>
                    <a
                      href={generateWhatsAppLink(whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-600 hover:text-green-600 transition-colors"
                    >
                      Discutez avec nous sur WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              <div className="card p-8 bg-gradient-to-br from-primary to-teal text-white">
                <h3 className="text-2xl font-bold mb-4">Heures d'Ouverture</h3>
                <div className="space-y-2">
                  <p>Lundi - Vendredi : 8h00 - 17h00</p>
                  <p>Samedi : 9h00 - 13h00</p>
                  <p>Dimanche : Fermé</p>
                </div>
                <div className="mt-6 pt-6 border-t border-white/20">
                  <p className="text-sm text-white/90">
                    Temps de réponse : Sous 24 heures les jours ouvrables
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className="card p-8">
                <h2 className="text-3xl font-bold mb-6">Envoyez-nous un message</h2>

                {submitSuccess && (
                  <div className="bg-green-50 border border-green-200 text-green-800 px-6 py-4 rounded-lg mb-6">
                    <p className="font-semibold">Message envoyé avec succès !</p>
                    <p className="text-sm mt-1">Nous vous répondrons sous 24 heures.</p>
                  </div>
                )}

                {submitError && (
                  <div className="bg-red-50 border border-red-200 text-red-800 px-6 py-4 rounded-lg mb-6">
                    <p className="font-semibold">Erreur</p>
                    <p className="text-sm mt-1">{submitError}</p>
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">
                      Nom complet *
                    </label>
                    <input
                      {...register('name')}
                      type="text"
                      id="name"
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                      placeholder="Jean Dupont"
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                        Email *
                      </label>
                      <input
                        {...register('email')}
                        type="email"
                        id="email"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                        placeholder="jean@exemple.com"
                      />
                      {errors.email && (
                        <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-2">
                        Téléphone *
                      </label>
                      <input
                        {...register('phone')}
                        type="tel"
                        id="phone"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                        placeholder="+243 900 000 000"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="organization" className="block text-sm font-semibold text-slate-700 mb-2">
                        Organisation
                      </label>
                      <input
                        {...register('organization')}
                        type="text"
                        id="organization"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                        placeholder="Votre organisation"
                      />
                    </div>

                    <div>
                      <label htmlFor="budget" className="block text-sm font-semibold text-slate-700 mb-2">
                        Fourchette budgétaire
                      </label>
                      <select
                        {...register('budget')}
                        id="budget"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                      >
                        <option value="">Sélectionner le budget</option>
                        <option value="< 5 000 $">Moins de 5 000 $</option>
                        <option value="5 000 $ - 10 000 $">5 000 $ - 10 000 $</option>
                        <option value="10 000 $ - 25 000 $">10 000 $ - 25 000 $</option>
                        <option value="25 000 $ - 50 000 $">25 000 $ - 50 000 $</option>
                        <option value="> 50 000 $">Plus de 50 000 $</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="need" className="block text-sm font-semibold text-slate-700 mb-2">
                      Décrivez votre besoin *
                    </label>
                    <textarea
                      {...register('need')}
                      id="need"
                      rows={6}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
                      placeholder="Parlez-nous de votre défi décisionnel ou de vos besoins en système..."
                    />
                    {errors.need && (
                      <p className="mt-1 text-sm text-red-600">{errors.need.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {isSubmitting ? (
                      'Envoi en cours...'
                    ) : (
                      <>
                        Envoyer le message
                        <Send size={20} className="ml-2" />
                      </>
                    )}
                  </button>

                  <p className="text-sm text-slate-500 text-center">
                    Nous répondons sous 24 heures les jours ouvrables
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-[#0891B2]/10 border border-[#0891B2]/20 rounded-full px-5 py-2 mb-6">
              <Sparkles size={16} className="text-[#0891B2]" />
              <span className="text-[#0F4C5C] text-xs font-bold tracking-widest uppercase">Assistant Intelligent</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#0F4C5C] font-display">
              Discutez avec notre{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0891B2] to-[#E8A13D]">
                assistant IA
              </span>
            </h2>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Notre assistant intelligent est disponible 24/7 en bas a droite de chaque page. Il repond instantanement sur nos services, offres, formations, et peut capter vos coordonnees pour un rappel.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <div className="inline-flex items-center gap-3 bg-white border-2 border-[#0891B2]/30 text-[#0F4C5C] font-semibold px-8 py-4 rounded-xl shadow-md">
                <Bot size={22} className="text-[#0891B2]" />
                Cliquez sur l'icone chat en bas a droite
              </div>
              <a
                href={generateWhatsAppLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-500 hover:text-emerald-600 font-medium transition-colors"
              >
                <MessageCircle size={20} />
                ou WhatsApp directement
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
