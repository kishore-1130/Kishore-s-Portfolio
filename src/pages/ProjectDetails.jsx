import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, CheckCircle2 } from 'lucide-react';
import { projectsData } from '../data/projects';

const ProjectDetails = () => {
  const { id } = useParams();
  const project = projectsData.find(p => p.id === id);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  return (
    <main className="pt-32 pb-24 min-h-screen relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-40 left-10 w-96 h-96 bg-accent/5 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-40 right-10 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-6 max-w-5xl">
        
        <Link 
          to="/projects" 
          className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors mb-8 font-mono text-sm"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </Link>

        {/* Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative bg-white/80 border border-border rounded-2xl p-8 md:p-12 mb-12 overflow-hidden"
        >
          <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${project.color}`}></div>
          
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold tracking-wider w-fit mb-6">
            <Sparkles size={12} />
            <span>FEATURED PROJECT</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">{project.title}</h1>
          <p className="text-xl text-slate-600 max-w-3xl leading-relaxed">
            {project.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Features & Roadmap */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Key Features */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-1 h-6 bg-gradient-to-b ${project.color} rounded-full`}></div>
                <h2 className="text-2xl font-bold text-slate-800">Key Features & Architecture</h2>
              </div>
              
              <div className="space-y-4">
                {project.bullets.map((bullet, index) => (
                  <div key={index} className="bg-white/80 border border-border rounded-xl p-5 flex items-start gap-4">
                    <CheckCircle2 className="text-accent mt-0.5 shrink-0" size={20} />
                    <p className="text-slate-700 leading-relaxed">{bullet}</p>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Future Roadmap */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-1 h-6 bg-gradient-to-b ${project.color} rounded-full`}></div>
                <h2 className="text-2xl font-bold text-slate-800">Future Roadmap</h2>
              </div>
              
              <div className="bg-white/80 border border-border rounded-xl p-6 relative overflow-hidden">
                <div className="flex items-center gap-2 text-accent font-mono text-sm mb-4">
                  <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
                  In progress
                </div>
                <p className="text-slate-600 leading-relaxed">
                  This project is continuously evolving. Planned improvements include enhanced AI models, deeper integrations, improved performance, and a more polished user experience. Watch the repository for updates.
                </p>
              </div>
            </motion.section>
            
          </div>

          {/* Right Column - Tech Stack */}
          <div className="lg:col-span-1">
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/80 border border-border rounded-2xl p-6 sticky top-24"
            >
              <h3 className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                <Sparkles size={14} className="text-accent" />
                Technology Stack
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                {project.techStack.map((tech, index) => (
                  <div key={index} className="bg-white/100 border border-border rounded-xl p-4 flex flex-col items-center justify-center gap-3 hover:border-slate-300 transition-colors">
                    <tech.icon className={`text-3xl ${tech.color}`} />
                    <span className="text-xs font-medium text-slate-700 text-center">{tech.name}</span>
                  </div>
                ))}
              </div>
            </motion.section>
          </div>

        </div>
      </div>
    </main>
  );
};

export default ProjectDetails;
