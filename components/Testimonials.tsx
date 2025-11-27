import React from 'react';
import { testimonials } from '../data';
import { MessageSquareQuote, Star, CheckCheck } from 'lucide-react';
import { Reveal } from './Reveal';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-[#110e1a] relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal width="100%">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-brand-light mb-6">Resultados y Confianza</h2>
            <p className="text-gray-400">Lo que dicen quienes ya automatizaron sus procesos.</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <Reveal key={index} delay={index * 0.1}>
              {t.isScreenshot ? (
                // Chat Bubble Style for Verified Screenshots
                <div className="flex flex-col h-full">
                  <div className="bg-[#1f2c3a] border border-gray-700/50 rounded-2xl rounded-bl-none p-6 relative mb-4 shadow-lg flex-1">
                     <div className="absolute -left-2 bottom-0 w-4 h-4 bg-[#1f2c3a] border-r border-gray-700/50 [clip-path:polygon(0_100%,100%_0,100%_100%)]"></div>
                     <p className="text-gray-200 text-sm leading-relaxed whitespace-pre-line mb-2">
                       {t.content}
                     </p>
                     <div className="flex justify-end items-center gap-1 opacity-50">
                        <span className="text-[10px] text-gray-400">14:20</span>
                        <CheckCheck className="h-3 w-3 text-blue-400" />
                     </div>
                  </div>
                  <div className="flex items-center pl-2">
                    <div className="h-10 w-10 rounded-full bg-brand-primary flex items-center justify-center text-white font-bold mr-3 text-sm">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-brand-light text-sm">{t.name}</div>
                      <div className="text-xs text-brand-highlight">{t.role}</div>
                    </div>
                  </div>
                </div>
              ) : (
                // Standard Card Style
                <div className="bg-brand-deep border border-brand-primary/30 p-8 rounded-2xl relative h-full flex flex-col">
                  <MessageSquareQuote className="absolute top-6 right-6 text-brand-primary/20 h-12 w-12" />
                  
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>

                  <div className="mb-6 text-gray-300 italic flex-1 relative z-10 font-light text-lg">
                    "{t.content}"
                  </div>

                  <div className="flex items-center pt-4 border-t border-brand-primary/20">
                    <div className="h-10 w-10 rounded-full bg-brand-highlight/20 flex items-center justify-center text-brand-highlight font-bold mr-3 border border-brand-highlight/30">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-brand-light">{t.name}</div>
                      <div className="text-xs text-brand-secondary uppercase tracking-wider">{t.role}</div>
                    </div>
                  </div>
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;