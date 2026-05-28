import { ArrowRight, Briefcase } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="mb-12 flex items-center gap-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Featured Projects</h2>
          <div className="h-px bg-border flex-grow"></div>
        </div>

        <div className="bg-white/80 border border-border rounded-3xl p-8 md:p-12 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-bl-full pointer-events-none transition-transform duration-700 group-hover:scale-110"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="w-24 h-24 rounded-2xl bg-white border border-accent/20 flex items-center justify-center shrink-0">
              <Briefcase className="text-accent" size={40} />
            </div>
            
            <div className="space-y-4 flex-grow text-center md:text-left">
              <h3 className="text-2xl font-bold text-slate-800">My Portfolio</h3>
              <p className="text-slate-600 text-lg leading-relaxed max-w-xl">
                Dive into a selection of my best work, spanning from AI-powered healthcare platforms to full-stack web applications.
              </p>
              
              <div className="pt-4">
                <NavLink 
                  to="/projects" 
                  className="inline-flex items-center gap-2 text-accent font-medium hover:text-accent transition-colors group/link"
                >
                  View Featured Projects
                  <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
