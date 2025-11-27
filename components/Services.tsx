import React from 'react';
import { servicesData } from '../data';
import { Workflow, Cpu, BarChart3, Bot, ChevronRight } from 'lucide-react';
import { Reveal } from './Reveal';

const iconMap: Record<string, React.ReactNode> = {
  workflow: <Workflow className="h-7 w-7" />,
  cpu: <Cpu className="h-7 w-7" />,
  bot: <Bot className="h-7 w-7" />,
  chart: <BarChart3 className="h-7 w-7" />,
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-brand-deep relative">
       {/* Decorator */}
       <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-primary/5 skew-x-12 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal width="100%">
          <div className="text-center mb-16">
            <span className="text-brand-highlight font-medium tracking-wider text-sm uppercase mb-2 block">Soluciones</span>
            <h2 className="text-3xl md:text-5xl font-bold text-brand-light mb-6">Mis Servicios</h2>
            <p className="text-gray-400 text-lg">Estructura tecnológica para escalar tu empresa.</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((service, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <div className="group bg-brand-deep border border-brand-primary/30 p-8 rounded-2xl hover:bg-brand-primary/10 transition-all duration-300 hover:-translate-y-2 h-full flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-secondary/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-brand-secondary/20 transition-all"></div>
                
                <div className="bg-brand-primary/20 w-16 h-16 rounded-2xl flex items-center justify-center text-brand-highlight mb-8 group-hover:scale-110 group-hover:bg-brand-highlight group-hover:text-brand-deep transition-all duration-300">
                  {iconMap[service.iconKey]}
                </div>
                
                <h3 className="text-xl font-bold text-brand-light mb-6 min-h-[56px] flex items-center leading-tight">
                  {service.category}
                </h3>
                
                <ul className="space-y-4 flex-1">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex items-start text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                      <ChevronRight className="h-4 w-4 text-brand-secondary mt-0.5 mr-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;