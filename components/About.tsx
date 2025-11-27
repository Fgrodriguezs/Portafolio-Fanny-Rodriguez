import React from 'react';
import { aboutData } from '../data';
import { Code2, Database, Bot, Share2, Workflow, CheckCircle2 } from 'lucide-react';
import { Reveal } from './Reveal';

const iconMap: Record<string, React.ReactNode> = {
  workflow: <Share2 className="h-5 w-5" />,
  code: <Code2 className="h-5 w-5" />,
  bot: <Bot className="h-5 w-5" />,
  database: <Database className="h-5 w-5" />,
};

const SkillCard: React.FC<{ title: string; items: string; iconKey: string }> = ({ title, items, iconKey }) => (
  <div className="bg-brand-primary/10 border border-brand-primary/30 p-5 rounded-xl hover:border-brand-highlight/50 transition-all duration-300 hover:shadow-lg hover:shadow-brand-secondary/10 hover:-translate-y-1 group">
    <div className="flex items-center mb-3">
      <div className="p-2 bg-brand-primary/20 rounded-lg text-brand-highlight mr-3 group-hover:bg-brand-highlight group-hover:text-brand-deep transition-colors">
        {iconMap[iconKey]}
      </div>
      <h3 className="font-semibold text-brand-light">{title}</h3>
    </div>
    <p className="text-sm text-gray-400 group-hover:text-gray-200 transition-colors leading-relaxed">{items}</p>
  </div>
);

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-brand-deep relative overflow-hidden">
      {/* Background element */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Bio Text */}
          <div className="order-2 lg:order-1">
            <Reveal>
              <h2 className="text-3xl md:text-4xl font-bold text-brand-light mb-6 flex items-center gap-3">
                <span className="w-12 h-1 bg-brand-highlight rounded-full"></span>
                Sobre mí
              </h2>
            </Reveal>
            
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              {aboutData.bio.map((paragraph, idx) => (
                <Reveal key={idx} delay={idx * 0.1}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
              
              <Reveal delay={0.3}>
                <div className="pt-6">
                  <p className="font-semibold text-brand-highlight mb-4 uppercase tracking-wider text-sm">He trabajado en proyectos de:</p>
                  <ul className="space-y-3">
                    {aboutData.projectTypes.map((item, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-brand-secondary mt-0.5 mr-3 flex-shrink-0" />
                        <span className="text-gray-200">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Skills Grid */}
          <div className="order-1 lg:order-2">
             <Reveal delay={0.2}>
               <div className="relative">
                 {/* Decorative background for skills */}
                 <div className="absolute -inset-4 bg-gradient-to-r from-brand-primary/20 to-brand-secondary/20 rounded-2xl blur-xl opacity-50"></div>
                 
                 <div className="relative bg-brand-deep/80 backdrop-blur-sm border border-brand-primary/30 p-6 rounded-2xl">
                   <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                     <Workflow className="mr-2 h-5 w-5 text-brand-highlight" /> 
                     Stack Tecnológico
                   </h3>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {aboutData.skills.map((skill, idx) => (
                      <SkillCard 
                        key={idx}
                        title={skill.category} 
                        items={skill.items} 
                        iconKey={skill.iconKey}
                      />
                    ))}
                  </div>
                 </div>
               </div>
             </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;