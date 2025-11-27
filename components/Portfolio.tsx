import React from 'react';
import { projects } from '../data';
import { ArrowUpRight, AlertCircle, Lightbulb, TrendingUp } from 'lucide-react';
import { Reveal } from './Reveal';

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-24 bg-[#14111f] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal width="100%">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-brand-light mb-6">Portafolio & Proyectos</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Soluciones reales implementadas para optimizar flujos de trabajo y datos.
              <br />
              <span className="text-brand-secondary">Eficiencia tangible.</span>
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.1}>
              <div className="group h-full bg-brand-deep border border-brand-primary/20 rounded-2xl overflow-hidden hover:border-brand-secondary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-brand-primary/10 flex flex-col">
                
                {/* Image Area */}
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-brand-deep/20 group-hover:bg-transparent transition-colors z-10"></div>
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Tags Overlay */}
                  <div className="absolute top-4 right-4 z-20 flex flex-col items-end gap-2">
                     {project.tags.map((tag, i) => (
                       <span key={i} className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 bg-brand-deep/90 backdrop-blur text-brand-highlight rounded border border-brand-highlight/20">
                         {tag}
                       </span>
                     ))}
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-brand-light mb-6 group-hover:text-brand-highlight transition-colors flex items-start justify-between gap-2">
                    {project.title}
                    <ArrowUpRight className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity text-brand-highlight" />
                  </h3>

                  <div className="space-y-4 flex-1">
                    {/* Problem */}
                    <div className="flex gap-3">
                      <div className="mt-1 flex-shrink-0">
                        <AlertCircle className="h-4 w-4 text-red-400" />
                      </div>
                      <div>
                        <h4 className="text-xs uppercase tracking-wider text-red-400/80 font-bold mb-1">El Problema</h4>
                        <p className="text-sm text-gray-400 leading-snug">{project.problem}</p>
                      </div>
                    </div>
                    
                    {/* Solution */}
                    <div className="flex gap-3">
                      <div className="mt-1 flex-shrink-0">
                        <Lightbulb className="h-4 w-4 text-brand-highlight" />
                      </div>
                      <div>
                        <h4 className="text-xs uppercase tracking-wider text-brand-highlight/80 font-bold mb-1">La Solución</h4>
                        <p className="text-sm text-gray-300 leading-snug">{project.solution}</p>
                      </div>
                    </div>
                  </div>

                  {/* Impact */}
                  <div className="mt-6 pt-4 border-t border-brand-primary/20 bg-gradient-to-r from-brand-primary/5 to-transparent -mx-6 px-6 pb-2">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-green-500/10 rounded-full">
                         <TrendingUp className="h-5 w-5 text-green-400" />
                      </div>
                      <div>
                          <h4 className="text-xs uppercase tracking-wider text-green-400 font-bold">Impacto Logrado</h4>
                          <p className="text-sm text-white font-semibold">{project.impact}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        
        <Reveal delay={0.4}>
          <div className="mt-16 text-center">
            <a href="#contact" className="inline-flex items-center text-brand-highlight hover:text-white transition-colors font-medium border-b border-brand-highlight hover:border-white pb-0.5">
              ¿Tienes un reto similar? Hablemos <ArrowUpRight className="ml-1 h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Portfolio;