import { motion } from 'framer-motion';
import { Sparkles, ChevronRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projects';

const ProjectsPage = () => {
  return (
    <main className="pt-32 pb-24 min-h-screen relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-40 left-10 w-96 h-96 bg-accent/5 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-40 right-10 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Header */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-accent font-mono text-sm mb-2">/03</p>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Featured <span className="text-accent">Projects</span>
            </h2>
            <p className="text-slate-600 max-w-2xl text-lg">
              A selection of projects I've built — from AI platforms to full-stack products. Click any to explore the full detail.
            </p>
          </motion.div>
        </section>

        {/* Projects Grid */}
        <div className="flex flex-col gap-8">
          
          {/* Full Width Project */}
          {projectsData.filter(p => p.isFullWidth).map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="group relative bg-white/80 border border-border rounded-2xl overflow-hidden hover:border-slate-300 transition-colors"
            >
              {/* Top Gradient Border */}
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${project.color}`}></div>
              
              <div className="p-8 md:p-10 lg:p-12">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl md:text-3xl font-bold text-slate-800 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold tracking-wider">
                    <Sparkles size={12} />
                    <span>FEATURED</span>
                  </div>
                </div>
                
                <p className="text-slate-600 text-lg mb-8 max-w-3xl">
                  {project.description}
                </p>
                
                <div className="space-y-3 mb-10">
                  {project.bullets.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-3">
                      <ChevronRight className="text-accent mt-1 shrink-0" size={16} />
                      <p className="text-slate-700">{bullet}</p>
                    </div>
                  ))}
                </div>
                
                <div className="flex flex-wrap gap-2 mb-10">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="px-3 py-1 rounded-full bg-white border border-border text-xs font-mono text-slate-700">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center justify-between pt-6 border-t border-border">
                  <div className="flex items-center gap-6">
                    <a href={project.github} className="flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors">
                      <FaGithub size={18} />
                      <span className="text-sm font-medium">Code</span>
                    </a>
                  </div>
                  <Link to={`/projects/${project.id}`} className="flex items-center gap-2 text-accent hover:text-accent transition-colors text-sm font-bold group/link">
                    View details
                    <ChevronRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Grid Projects */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projectsData.filter(p => !p.isFullWidth).map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * (index + 1) }}
                className="group relative bg-white/80 border border-border rounded-2xl overflow-hidden hover:border-slate-300 transition-colors flex flex-col"
              >
                {/* Top Gradient Border */}
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${project.color}`}></div>
                
                <div className="p-8 md:p-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-xl md:text-2xl font-bold text-slate-800 group-hover:text-accent transition-colors pr-4">
                      {project.title}
                    </h3>
                  </div>
                  
                  <p className="text-slate-600 mb-8 flex-grow">
                    {project.description}
                  </p>
                  
                  <div className="space-y-3 mb-10">
                    {project.bullets.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-3">
                        <ChevronRight className="text-accent mt-1 shrink-0" size={16} />
                        <p className="text-slate-700 text-sm">{bullet}</p>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-10">
                    {project.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="px-3 py-1 rounded-full bg-white border border-border text-xs font-mono text-slate-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between pt-6 border-t border-border mt-auto">
                    <div className="flex items-center gap-6">
                      <a href={project.github} className="flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors">
                        <FaGithub size={18} />
                        <span className="text-sm font-medium">Code</span>
                      </a>
                    </div>
                    <Link to={`/projects/${project.id}`} className="flex items-center gap-2 text-accent hover:text-accent transition-colors text-sm font-bold group/link">
                      View details
                      <ChevronRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </main>
  );
};

export default ProjectsPage;
