import { Terminal, Award, Compass, Lightbulb, ChevronRight, Download, Sparkles, Code } from 'lucide-react';
import { motion } from 'framer-motion';

const AboutPage = () => {
  return (
    <main className="pt-32 pb-24 min-h-screen relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-40 left-10 w-96 h-96 bg-accent/5 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-40 right-10 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-6 max-w-5xl">
        {/* Intro Section */}
        <section className="mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">About Me</h2>
            <div className="h-px bg-border flex-grow"></div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 text-lg leading-relaxed space-y-6 max-w-3xl"
          >
            <p>
              Hello! I'm <span className="text-accent font-medium">Kishore V</span>, a Computer Science Engineer specializing in Artificial Intelligence based in Chennai, India.
            </p>
            <p>
              I am highly skilled in <span className="text-accent font-medium">Java, Python, and SQL</span>, with hands-on experience in building AI solutions and full-stack applications. My journey in tech is driven by a passion for solving complex problems and creating intuitive digital experiences.
            </p>
            <p>
              Whether it's developing an AI-powered symptom checker or a full-stack billing application, I thrive in environments where I can learn quickly and apply my skills to real-world challenges.
            </p>
          </motion.div>
        </section>

        {/* Philosophy Section */}
        <section className="mb-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-white/100 text-accent text-sm font-medium mb-12"
          >
            <Sparkles size={16} /> My Philosophy
          </motion.div>

          <motion.h3 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-slate-800 italic leading-tight mb-8"
          >
            "AI won't replace developers.<br />
            <span className="text-accent">But developers who use AI</span> will replace those who don't."
          </motion.h3>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-lg max-w-3xl mx-auto leading-relaxed"
          >
            I don't just blindly copy-paste AI code. I use AI to architect faster, increase my productivity by 10x, and strictly review the outputs. It's an amplifier for human creativity and robust engineering.
          </motion.p>
        </section>

        {/* Stats Cards Section */}
        <section className="mb-32">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Terminal, value: '3', label: 'PRODUCTION APPS' },
              { icon: Award, value: '7.6', label: 'CGPA AT SIST' },
              { icon: Compass, value: '2026', label: 'TARGET: INTERNSHIP' },
              { icon: Lightbulb, value: 'AI', label: 'CORE FOCUS' },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/80 border border-border rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:border-accent/50 transition-colors group"
              >
                <stat.icon className="text-accent mb-4 group-hover:scale-110 transition-transform" size={28} />
                <h4 className="text-3xl font-bold text-slate-800 mb-2">{stat.value}</h4>
                <p className="text-xs font-medium text-slate-500 tracking-wider uppercase">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Journey Timeline Section */}
        <section className="mb-32 relative">
          <div className="mb-16 flex items-center gap-4 justify-center">
            <h2 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
              <span className="text-accent border border-accent/30 bg-accent/10 p-2 rounded-lg">
                <Award size={20} />
              </span> 
              My <span className="text-accent">Journey</span>
            </h2>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Vertical Line */}
            <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-border/50"></div>

            {/* Timeline Items */}
            {[
              {
                title: "Full Stack Java Intern",
                org: "Xortican Technologies · Internship Program",
                date: "Dec 2025 - Jan 2026",
                bullets: [
                  "Completed an intensive Full Stack Java internship program, gaining hands-on experience in frontend and backend development.",
                  "Developed and worked on web applications using Java technologies, applying concepts of full-stack architecture.",
                  "Collaborated on real-time development tasks, improving problem-solving and coding efficiency.",
                  "Achieved \"Good Achievement\" recognition for performance and successful completion of assigned tasks."
                ],
                align: "right"
              },
              {
                title: "B.E CSE – Artificial Intelligence",
                org: "Sathyabama Institute of Science & Technology (SIST) • Chennai",
                date: "2023 - 2027",
                bullets: [
                  "CGPA: 7.6 • Specialization: Artificial Intelligence & Machine Learning",
                  "Building strong foundations in algorithms, data structures, and AI models."
                ],
                align: "left"
              },
              {
                title: "HSC",
                org: "R.V Higher Secondary School",
                date: "2022 - 2023",
                bullets: [
                  "HSC: 89%",
                  "Focused on computer science and mathematics."
                ],
                align: "right"
              },
              {
                title: "SSLC",
                org: "R.V Higher Secondary School",
                date: "2021 - 2022",
                bullets: [
                  "SSLC: 100%",
                  "Achieved perfect score with strong academic foundation."
                ],
                align: "left"
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className={`relative flex items-center justify-between mb-12 pl-12 md:pl-0 ${item.align === 'left' ? 'md:flex-row-reverse' : 'md:flex-row'}`}
              >
                {/* Empty space for the other side */}
                <div className="hidden md:block w-5/12"></div>
                
                {/* Center Node */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-2 border-accent shadow-[0_0_15px_rgba(249,115,22,0.4)] z-10"></div>
                
                {/* Content Card */}
                <div className="w-full md:w-5/12 bg-white/90 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-accent/30 transition-all hover:-translate-y-1">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2 gap-2 md:gap-0">
                    <h3 className="text-lg font-semibold text-slate-800">{item.title}</h3>
                    <span className="text-xs font-mono text-slate-500 bg-white border border-border px-2 py-1 rounded inline-block w-fit">{item.date}</span>
                  </div>
                  <p className="text-accent text-sm mb-4">{item.org}</p>
                  <ul className="space-y-2">
                    {item.bullets.map((bullet, bi) => (
                      <li key={bi} className="flex items-start gap-2 text-sm text-slate-600">
                        <ChevronRight size={16} className="text-slate-600 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Interests & Beyond Coding */}
        <section className="mb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/80 border border-border rounded-2xl p-8"
            >
              <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                <Lightbulb className="text-accent" /> Interests & Focus
              </h3>
              <ul className="space-y-4">
                {['LLM Application Engineering & RAG Systems', 'AI/ML Pipelines & Computer Vision', 'Full-Stack Web Development', 'Data Structures & Algorithms'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700">
                    <ChevronRight size={16} className="text-accent/70 shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/80 border border-border rounded-2xl p-8"
            >
              <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                <Code className="text-accent" /> Beyond Coding
              </h3>
              <ul className="space-y-4">
                {['Building weekend projects & micro-tools', 'UI / UX Exploration & Design Systems', 'Exploring New AI Research Papers'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700">
                    <ChevronRight size={16} className="text-accent/70 shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* CTA Card */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-surface to-surface/40 border border-accent/20 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
              <Sparkles className="text-accent" size={28} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2">Open to AI Engineering roles</h3>
              <p className="text-slate-600">Targeting internships & full-time positions starting 2026</p>
            </div>
          </div>
          <a href="/Kishore_V_Resume.pdf" download className="px-6 py-3 bg-accent text-primary font-semibold rounded-lg flex items-center gap-2 hover:bg-accent/90 transition-colors shrink-0 whitespace-nowrap">
            <Download size={20} /> Download Resume
          </a>
        </motion.section>

      </div>
    </main>
  );
};

export default AboutPage;
