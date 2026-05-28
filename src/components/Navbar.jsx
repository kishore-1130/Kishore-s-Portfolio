import { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md border-b border-border py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center max-w-6xl">
        <NavLink to="/" className="font-display font-bold text-2xl tracking-tight text-slate-800">
          Kishore's Portfolio
        </NavLink>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink 
                  to={link.path} 
                  className={({ isActive }) => `text-sm font-medium transition-colors relative group ${isActive ? 'text-accent' : 'text-slate-600 hover:text-accent'}`}
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
                </NavLink>
              </li>
            ))}
          </ul>
          <a href="/Kishore_V_Resume.pdf" download="Kishore_V_Resume.pdf" className="flex items-center gap-2 px-4 py-2 text-sm font-medium border border-border text-accent rounded-lg hover:bg-accent/10 hover:border-accent transition-all">
            <Download size={16} /> Resume
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-slate-600" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-border shadow-2xl p-6 flex flex-col gap-4">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink 
                  to={link.path} 
                  className={({ isActive }) => `text-base font-medium ${isActive ? 'text-accent' : 'text-slate-700 hover:text-accent'}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
          <a href="/Kishore_V_Resume.pdf" download="Kishore_V_Resume.pdf" className="flex items-center justify-center gap-2 px-4 py-3 mt-2 text-sm font-medium border border-accent text-accent rounded-lg w-full">
            <Download size={18} /> Download Resume
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
