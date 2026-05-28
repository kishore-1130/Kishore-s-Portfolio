import { ArrowRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="mb-12 flex items-center gap-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Quick Intro</h2>
          <div className="h-px bg-border flex-grow"></div>
        </div>

        <div className="bg-white/80 border border-border rounded-3xl p-8 md:p-12 text-slate-600 leading-relaxed text-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-bl-full pointer-events-none"></div>
          
          <div className="space-y-6 relative z-10">
            <p>
              Hello! I'm <span className="text-accent font-medium">Kishore V</span>, a Computer Science Engineer specializing in Artificial Intelligence based in Chennai, India.
            </p>
            <p>
              I am highly skilled in <span className="text-accent font-medium">Java, Python, and SQL</span>, with hands-on experience in building AI solutions and full-stack applications. My journey in tech is driven by a passion for solving complex problems and creating intuitive digital experiences.
            </p>
            
            <div className="pt-6 mt-6 border-t border-border/50">
              <NavLink 
                to="/about" 
                className="inline-flex items-center gap-2 text-accent font-medium hover:text-accent transition-colors group"
              >
                Read my philosophy & view full journey 
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
