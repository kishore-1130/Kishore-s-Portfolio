import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  SiPython, SiJavascript, SiPostgresql, SiMysql, 
  SiSupabase, SiGit, SiDocker, SiNetlify, 
  SiReact, SiFastapi, SiNodedotjs, SiTailwindcss, SiHtml5, 
  SiScikitlearn, SiOpencv, SiSpringboot 
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { Database, Network, Code2, Link } from 'lucide-react';

const categories = ['All', 'AI / ML & LLMs', 'Frontend', 'Backend & APIs', 'Languages', 'Databases & Tools'];

const skillsData = [
  // AI / ML
  { name: 'LangChain', icon: Link, category: 'AI / ML & LLMs', color: 'text-green-500' },
  { name: 'Scikit-learn', icon: SiScikitlearn, category: 'AI / ML & LLMs', color: 'text-orange-500' },
  { name: 'OpenCV', icon: SiOpencv, category: 'AI / ML & LLMs', color: 'text-red-500' },
  { name: 'FAISS', icon: Database, category: 'AI / ML & LLMs', color: 'text-blue-400' },
  { name: 'RAG Pipelines', icon: Network, category: 'AI / ML & LLMs', color: 'text-purple-400' },
  
  // Frontend
  { name: 'React', icon: SiReact, category: 'Frontend', color: 'text-cyan-400' },
  { name: 'Node.js', icon: SiNodedotjs, category: 'Frontend', color: 'text-green-500' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, category: 'Frontend', color: 'text-cyan-300' },
  { name: 'HTML5 / CSS3', icon: SiHtml5, category: 'Frontend', color: 'text-orange-500' },
  
  // Backend & APIs
  { name: 'FastAPI', icon: SiFastapi, category: 'Backend & APIs', color: 'text-teal-500' },
  { name: 'Spring Boot', icon: SiSpringboot, category: 'Backend & APIs', color: 'text-green-500' },
  { name: 'Node.js', icon: SiNodedotjs, category: 'Backend & APIs', color: 'text-green-500' },
  { name: 'REST APIs', icon: Code2, category: 'Backend & APIs', color: 'text-slate-700' },
  { name: 'WebSockets', icon: Network, category: 'Backend & APIs', color: 'text-orange-400' },
  
  // Languages
  { name: 'Python', icon: SiPython, category: 'Languages', color: 'text-yellow-400' },
  { name: 'Java', icon: FaJava, category: 'Languages', color: 'text-red-500' },
  { name: 'JavaScript', icon: SiJavascript, category: 'Languages', color: 'text-yellow-300' },
  { name: 'SQL', icon: Database, category: 'Languages', color: 'text-blue-300' },
  
  // Databases & Tools
  { name: 'PostgreSQL', icon: SiPostgresql, category: 'Databases & Tools', color: 'text-blue-400' },
  { name: 'MySQL', icon: SiMysql, category: 'Databases & Tools', color: 'text-blue-500' },
  { name: 'Supabase', icon: SiSupabase, category: 'Databases & Tools', color: 'text-green-400' },
  { name: 'Git', icon: SiGit, category: 'Databases & Tools', color: 'text-orange-600' },
  { name: 'Docker', icon: SiDocker, category: 'Databases & Tools', color: 'text-blue-500' },
  { name: 'Netlify', icon: SiNetlify, category: 'Databases & Tools', color: 'text-teal-400' },
  { name: 'VS Code', icon: Code2, category: 'Databases & Tools', color: 'text-blue-400' },
];

const SkillsPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredCategories = categories.filter(c => c !== 'All' && (activeCategory === 'All' || activeCategory === c));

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
            <p className="text-accent font-mono text-sm mb-2">/02</p>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-12">
              Technical <span className="text-accent">Arsenal</span>
            </h2>
          </motion.div>

          {/* Filters */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap gap-3"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  activeCategory === cat 
                    ? 'bg-white border border-accent/50 text-accent shadow-[0_0_15px_rgba(249,115,22,0.15)]' 
                    : 'bg-white/80 border border-border text-slate-600 hover:border-slate-300 hover:text-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </section>

        {/* Categories & Skills Grid */}
        <div className="space-y-20">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((category) => {
              const categorySkills = skillsData.filter(skill => skill.category === category);
              
              if (categorySkills.length === 0) return null;

              // Determine primary color for category line
              let catColor = 'bg-accent/50';
              let textColor = 'text-accent';
              if (category === 'Frontend') { catColor = 'bg-accent/50'; textColor = 'text-accent'; }
              if (category === 'Backend & APIs') { catColor = 'bg-green-500/50'; textColor = 'text-green-400'; }
              if (category === 'Languages') { catColor = 'bg-orange-500/50'; textColor = 'text-orange-400'; }
              if (category === 'Databases & Tools') { catColor = 'bg-blue-500/50'; textColor = 'text-blue-400'; }

              return (
                <motion.section 
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                >
                  {/* Category Header */}
                  <div className="flex items-center gap-4 mb-8">
                    <div className={`w-1 h-6 ${catColor.replace('/50', '')} rounded-full`}></div>
                    <h3 className={`text-lg font-bold tracking-wider uppercase ${textColor}`}>
                      {category}
                    </h3>
                    <div className={`h-px ${catColor} flex-grow ml-4 relative`}>
                       <div className={`absolute right-0 top-1/2 -translate-y-1/2 bg-primary px-4 text-xs font-mono text-slate-500`}>
                         {categorySkills.length} skills
                       </div>
                    </div>
                  </div>

                  {/* Skills Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {categorySkills.map((skill, index) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        className="bg-white/90 backdrop-blur-sm border border-border hover:border-slate-300 rounded-xl p-6 flex flex-col items-center justify-center gap-4 group transition-all hover:-translate-y-1"
                      >
                        <skill.icon className={`text-3xl ${skill.color} group-hover:scale-110 transition-transform duration-300`} />
                        <span className="text-sm font-medium text-slate-700 text-center">{skill.name}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.section>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </main>
  );
};

export default SkillsPage;
