import { ArrowRight, Download, Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative pt-20 pb-10 overflow-hidden">
      {/* Background gradients for the light theme effect */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#fbbf24]/20 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-4xl text-center flex flex-col items-center z-10">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 animate-[fadeInUp_0.6s_ease-out_forwards]">
          Kishore V
        </h1>
        
        <div className="text-2xl md:text-4xl font-display font-medium text-accent tracking-widest mb-8 animate-[fadeInUp_0.7s_ease-out_0.1s_forwards] opacity-0">
          AI Engineer
        </div>
        
        <p className="text-lg md:text-xl text-slate-600 mb-12 max-w-2xl leading-relaxed animate-[fadeInUp_0.7s_ease-out_0.2s_forwards] opacity-0">
          Building AI solutions and full-stack applications. Based in Chennai, India, targeting AI Engineering & SDE internships in 2026.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 mb-16 animate-[fadeInUp_0.7s_ease-out_0.3s_forwards] opacity-0">
          <a href="#projects" className="flex items-center justify-center gap-2 px-8 py-4 bg-accent text-white font-semibold rounded-lg hover:bg-[#ea580c] hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] transition-all transform hover:-translate-y-1">
            View Work <ArrowRight size={20} />
          </a>
          <a href="/Kishore_V_Resume.pdf" download="Kishore_V_Resume.pdf" className="flex items-center justify-center gap-2 px-8 py-4 border border-border text-accent font-semibold rounded-lg hover:bg-accent/5 hover:border-accent transition-all">
            <Download size={20} /> Download Resume
          </a>
        </div>
        
        <div className="flex gap-6 animate-[fadeInUp_0.7s_ease-out_0.4s_forwards] opacity-0">
          <a href="https://github.com/kishore-1130" target="_blank" rel="noreferrer" className="w-12 h-12 flex items-center justify-center rounded-xl border border-border text-slate-500 hover:text-accent hover:border-accent hover:shadow-[0_0_15px_rgba(249,115,22,0.15)] transition-all transform hover:-translate-y-1">
            <FaGithub size={22} />
          </a>
          <a href="https://linkedin.com/in/kishore-v" target="_blank" rel="noreferrer" className="w-12 h-12 flex items-center justify-center rounded-xl border border-border text-slate-500 hover:text-accent hover:border-accent hover:shadow-[0_0_15px_rgba(249,115,22,0.15)] transition-all transform hover:-translate-y-1">
            <FaLinkedinIn size={22} />
          </a>
          <a href="mailto:venkatesankishore288@gmail.com" className="w-12 h-12 flex items-center justify-center rounded-xl border border-border text-slate-500 hover:text-accent hover:border-accent hover:shadow-[0_0_15px_rgba(249,115,22,0.15)] transition-all transform hover:-translate-y-1">
            <Mail size={22} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
