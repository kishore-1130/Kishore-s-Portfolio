import { useState } from 'react';
import { Mail, MapPin, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    subject: '',
    challenge: '',
    name: '',
    email: '',
    additional: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const messageContent = `Challenge:\n${formData.challenge}\n\nAdditional Info:\n${formData.additional}`;

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'MISSING_KEY',
          subject: formData.subject,
          name: formData.name,
          email: formData.email,
          message: messageContent,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitStatus('success');
        setFormData({ subject: '', challenge: '', name: '', email: '', additional: '' });
        setTimeout(() => setSubmitStatus(null), 5000); // clear success after 5s
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white/20">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="mb-12 flex items-center gap-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Get In Touch</h2>
          <div className="h-px bg-border flex-grow"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left Side: Contact Cards */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            
            <div className="bg-white border border-accent/30 rounded-2xl p-6 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-accent"></div>
              <div className="flex items-start gap-4">
                <div className="mt-1 relative flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-accent"></span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-800 mb-2">Available for Opportunities</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Open to AI Engineering and SDE internships for 2026, research collaborations, and exciting open-source projects.
                  </p>
                </div>
              </div>
            </div>

            <a href="mailto:venkatesankishore288@gmail.com" className="bg-white border border-border rounded-2xl p-4 flex items-center gap-4 hover:border-accent hover:bg-accent/5 transition-all group">
              <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-600 group-hover:text-accent group-hover:bg-accent/10 transition-colors">
                <Mail size={20} />
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1">Email</div>
                <div className="text-sm font-medium text-slate-800">venkatesankishore288@gmail.com</div>
              </div>
            </a>

            <a href="https://github.com/kishore-1130" target="_blank" rel="noreferrer" className="bg-white border border-border rounded-2xl p-4 flex items-center gap-4 hover:border-accent hover:bg-accent/5 transition-all group">
              <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-600 group-hover:text-accent group-hover:bg-accent/10 transition-colors">
                <FaGithub size={20} />
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1">GitHub</div>
                <div className="text-sm font-medium text-slate-800">@kishore-1130</div>
              </div>
            </a>

            <a href="https://linkedin.com/in/kishore-v" target="_blank" rel="noreferrer" className="bg-white border border-border rounded-2xl p-4 flex items-center gap-4 hover:border-accent hover:bg-accent/5 transition-all group">
              <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-600 group-hover:text-accent group-hover:bg-accent/10 transition-colors">
                <FaLinkedinIn size={20} />
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1">LinkedIn</div>
                <div className="text-sm font-medium text-slate-800">Kishore V</div>
              </div>
            </a>

            <div className="bg-white border border-border rounded-2xl p-4 flex items-center gap-4">
              <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-600">
                <MapPin size={20} />
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1">Location</div>
                <div className="text-sm font-medium text-slate-800">Chennai, Tamil Nadu</div>
              </div>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="lg:col-span-3">
            <div className="bg-white border border-border rounded-3xl p-8 h-full flex flex-col relative overflow-hidden">
              
              {/* Success Overlay */}
              {submitStatus === 'success' && (
                <div className="absolute inset-0 bg-white/95 backdrop-blur-sm z-10 flex flex-col items-center justify-center text-center p-8 animate-in fade-in duration-300">
                  <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 className="text-accent" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-2">Message Sent!</h3>
                  <p className="text-slate-600">Thanks for reaching out. I'll get back to you shortly.</p>
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Drop me a message</h3>
                <p className="text-slate-600">I'll respond within 24-48 hours.</p>
              </div>

              {submitStatus === 'error' && (
                <div className="mb-6 bg-red-500/10 border border-red-500/50 rounded-xl p-4 flex items-start gap-3">
                  <AlertCircle className="text-red-400 mt-0.5" size={18} shrink-0 />
                  <p className="text-sm text-red-300">Oops! Failed to send message. Please ensure the Web3Forms Access Key is set in the .env file.</p>
                </div>
              )}

              <form className="flex flex-col gap-6 flex-grow" onSubmit={handleSubmit}>
                <div className="relative">
                  <select 
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required 
                    className="w-full bg-primary border border-border rounded-xl px-4 py-3.5 text-slate-700 appearance-none focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                  >
                    <option value="" disabled>What brings us together? *</option>
                    <option value="Internship Opportunity">Internship Opportunity</option>
                    <option value="Freelance Project">Freelance Project</option>
                    <option value="Collaboration">Collaboration</option>
                    <option value="Other">Other</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>

                <textarea 
                  name="challenge"
                  value={formData.challenge}
                  onChange={handleChange}
                  placeholder="What's the biggest challenge you're trying to solve? *" 
                  required
                  rows="3"
                  className="w-full bg-primary border border-border rounded-xl px-4 py-3.5 text-slate-700 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-y"
                ></textarea>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name *" 
                    required 
                    className="w-full bg-primary border border-border rounded-xl px-4 py-3.5 text-slate-700 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                  />
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email Address *" 
                    required 
                    className="w-full bg-primary border border-border rounded-xl px-4 py-3.5 text-slate-700 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                  />
                </div>

                <textarea 
                  name="additional"
                  value={formData.additional}
                  onChange={handleChange}
                  placeholder="Anything else you'd like to add? (optional)" 
                  rows="2"
                  className="w-full bg-primary border border-border rounded-xl px-4 py-3.5 text-slate-700 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-y"
                ></textarea>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="mt-auto w-full flex items-center justify-center gap-2 bg-accent text-primary font-bold text-lg py-4 rounded-xl hover:bg-[#00e6c7] hover:shadow-[0_0_20px_rgba(0,217,255,0.3)] transition-all transform hover:-translate-y-1 disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:shadow-none"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={20} className="animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      <Send size={20} /> Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
