import React from 'react';
import { CheckCircle2, ArrowRight, Mail } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-brand-primary/20 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-brand-secondary/20 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-block px-4 py-1.5 rounded-full border border-brand-secondary/50 bg-brand-primary/20 text-brand-highlight text-sm font-semibold tracking-wider mb-6 animate-fade-in-up">
            AUTOMATION & AI SPECIALIST
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-brand-light mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Automation & AI Developer <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-highlight to-brand-secondary">
              Low-Code Specialist
            </span>
          </h1>
          
          <p className="mt-4 text-xl text-gray-300 max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Diseñando flujos inteligentes y soluciones que ahorran tiempo, reducen carga operativa y hacen los procesos más eficientes.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-10 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            {[
              'Automatizo procesos con n8n y APIs',
              'Conecto CRM, WhatsApp, Airtable, Google',
              'Construyo agentes y flujos inteligentes'
            ].map((item, index) => (
              <div key={index} className="flex items-center bg-brand-primary/20 px-4 py-2 rounded-lg border border-brand-primary/30">
                <CheckCircle2 className="h-5 w-5 text-brand-highlight mr-2" />
                <span className="text-sm md:text-base text-gray-200">{item}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <a 
              href="#portfolio" 
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-brand-deep bg-brand-highlight hover:bg-white transition-all duration-300 shadow-lg shadow-brand-highlight/20"
            >
              Ver Portafolio
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a 
              href="#contact" 
              className="inline-flex items-center justify-center px-8 py-3 border border-brand-highlight text-base font-medium rounded-md text-brand-highlight hover:bg-brand-highlight/10 transition-all duration-300"
            >
              Contáctame
              <Mail className="ml-2 h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;