import React, { useState } from 'react';
import { Send, Mail, Linkedin, CalendarCheck } from 'lucide-react';
import { Reveal } from './Reveal';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', company: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormState({ name: '', email: '', company: '', message: '' });
      setTimeout(() => setIsSent(false), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-brand-deep to-[#0d0b14]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal width="100%">
          <div className="bg-brand-primary/10 border border-brand-primary/30 rounded-3xl p-8 md:p-12 shadow-2xl backdrop-blur-sm relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-highlight/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>

            <div className="text-center mb-12 relative z-10">
              <h2 className="text-3xl font-bold text-brand-light mb-4">¿Listo para recuperar tu tiempo?</h2>
              <p className="text-gray-400 text-lg">Cuéntame qué proceso te está frenando y diseñemos una solución.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-brand-highlight">Nombre</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    className="w-full bg-brand-deep/60 border border-brand-primary/40 rounded-xl px-4 py-3.5 text-brand-light focus:ring-2 focus:ring-brand-highlight/50 focus:border-brand-highlight outline-none transition-all placeholder-gray-600"
                    placeholder="Tu nombre"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-brand-highlight">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    className="w-full bg-brand-deep/60 border border-brand-primary/40 rounded-xl px-4 py-3.5 text-brand-light focus:ring-2 focus:ring-brand-highlight/50 focus:border-brand-highlight outline-none transition-all placeholder-gray-600"
                    placeholder="tucorreo@empresa.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="company" className="text-sm font-medium text-brand-highlight">Empresa</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formState.company}
                  onChange={handleChange}
                  className="w-full bg-brand-deep/60 border border-brand-primary/40 rounded-xl px-4 py-3.5 text-brand-light focus:ring-2 focus:ring-brand-highlight/50 focus:border-brand-highlight outline-none transition-all placeholder-gray-600"
                  placeholder="Nombre de tu empresa / Proyecto"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-brand-highlight">¿Qué necesitas automatizar?</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formState.message}
                  onChange={handleChange}
                  className="w-full bg-brand-deep/60 border border-brand-primary/40 rounded-xl px-4 py-3.5 text-brand-light focus:ring-2 focus:ring-brand-highlight/50 focus:border-brand-highlight outline-none transition-all placeholder-gray-600 resize-none"
                  placeholder="Describe brevemente el problema actual o la idea que tienes..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-xl text-brand-deep shadow-lg transition-all duration-300 transform hover:-translate-y-1 ${isSent ? 'bg-green-500 hover:bg-green-600 shadow-green-500/20' : 'bg-brand-highlight hover:bg-white shadow-brand-highlight/20'} disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`}
              >
                {isSubmitting ? (
                  <span className="flex items-center"><div className="animate-spin h-5 w-5 border-2 border-brand-deep border-t-transparent rounded-full mr-3"></div> Enviando...</span>
                ) : isSent ? (
                  '¡Mensaje Enviado!'
                ) : (
                  <>
                    Enviar Consulta <Send className="ml-2 h-5 w-5" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-12 pt-8 border-t border-brand-primary/20 flex flex-col md:flex-row justify-between items-center gap-6">
              <a href="#" className="flex items-center gap-3 text-gray-400 hover:text-brand-highlight transition-colors group">
                <div className="p-2 bg-brand-deep rounded-full border border-brand-primary/30 group-hover:border-brand-highlight/50 transition-colors">
                  <Mail className="h-5 w-5" />
                </div>
                <span className="text-sm font-medium">contacto@fanny-automation.com</span>
              </a>
              
              <div className="flex space-x-4">
                <a href="#" className="p-2 bg-brand-deep rounded-full border border-brand-primary/30 text-gray-400 hover:text-brand-highlight hover:border-brand-highlight/50 transition-all hover:-translate-y-1">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="#" className="p-2 bg-brand-deep rounded-full border border-brand-primary/30 text-gray-400 hover:text-brand-highlight hover:border-brand-highlight/50 transition-all hover:-translate-y-1">
                  <CalendarCheck className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;