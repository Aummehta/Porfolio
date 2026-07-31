import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { GithubIcon } from '../ui/Icons';
import { motion, AnimatePresence } from 'framer-motion';
import { resumeData } from '../../data/resume';

const navLinks = [
  { name: 'Overview', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('Overview');

  const isClickScrolling = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      if (isClickScrolling.current) return;
      
      // Update active section based on scroll position
      const sections = navLinks.map(link => link.href.substring(1));
      let current = '';
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && window.scrollY >= element.offsetTop - 100) {
          current = navLinks.find(link => link.href === `#${section}`)?.name || '';
        }
      }
      
      if (current) setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full max-w-full ${isScrolled ? 'bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm py-2' : 'bg-transparent pt-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between min-w-0">
        
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
          <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-primary font-mono font-bold shadow-sm group-hover:border-primary/50 transition-colors shrink-0">
            AM
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-semibold text-slate-900 text-xs sm:text-sm tracking-tight group-hover:text-primary transition-colors truncate">
              {resumeData.personalInfo.name}
            </span>
            <span className="text-[10px] sm:text-[11px] font-mono text-slate-500 hidden sm:block truncate">
              {resumeData.personalInfo.title}
            </span>
          </div>
        </a>

        {/* Desktop Nav - Pill Shaped */}
        <nav className={`hidden lg:flex items-center gap-1 p-1 rounded-full border transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md border-slate-200 shadow-sm' : 'bg-white/50 border-transparent'}`}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => {
                setActiveSection(link.name);
                isClickScrolling.current = true;
                setTimeout(() => {
                  isClickScrolling.current = false;
                }, 1000);
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                activeSection === link.name 
                  ? 'bg-primary/10 text-primary shadow-sm border border-primary/20' 
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/50'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>
        
        {/* Socials & Resume CTA */}
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <a href={resumeData.personalInfo.socials.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200 transition-all shadow-sm">
            <GithubIcon className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href={resumeData.personalInfo.resumeUrl}
            target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 transition-all shadow-sm hover:shadow shrink-0"
          >
            View Resume
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-foreground bg-white border border-slate-200 p-1.5 rounded-md shadow-sm"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-lg md:hidden mt-2"
          >
            <div className="container mx-auto px-6 py-4 flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setActiveSection(link.name);
                    isClickScrolling.current = true;
                    setTimeout(() => {
                      isClickScrolling.current = false;
                    }, 1000);
                  }}
                  className="text-sm font-medium text-slate-600 hover:text-primary"
                >
                  {link.name}
                </a>
              ))}
              <hr className="border-slate-100" />
              <a
                href={resumeData.personalInfo.resumeUrl}
                className="inline-block text-center w-full px-4 py-2 rounded-md bg-slate-900 text-white font-medium text-sm"
              >
                View Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
