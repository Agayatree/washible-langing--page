import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Sun, Moon, ShieldCheck, User } from 'lucide-react';

function Navbar({ currentView, setView, theme, setTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add scroll event listener to change background opacity
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    setView('landing');
    setIsOpen(false);
    
    // Allow state to switch, then scroll
    setTimeout(() => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 w-full ${
      scrolled 
        ? theme === 'light'
          ? 'bg-white/85 backdrop-blur-md border-b border-slate-200/50 shadow-sm py-3' 
          : 'bg-[#030712]/85 backdrop-blur-md border-b border-slate-800/80 shadow-md py-3'
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div 
            onClick={() => setView('landing')} 
            className="flex items-center space-x-2.5 cursor-pointer group"
          >
            <div className="bg-washi-600 p-2 rounded-xl text-white shadow-md shadow-washi-500/20 group-hover:scale-105 transition-transform duration-200">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <div>
              <span className={`font-display font-bold text-2xl tracking-tight transition-colors duration-200 ${
                theme === 'light' ? 'text-washi-900 group-hover:text-washi-600' : 'text-white group-hover:text-washi-400'
              }`}>
                Washiable
              </span>
              <span className="block text-[9px] font-bold text-washi-500 uppercase tracking-widest leading-none">
                Commercial Laundry
              </span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {[
              { id: 'industries', label: 'Services' },
              { id: 'who-we-serve', label: 'Who We Serve' },
              { id: 'why-choose', label: 'Why Washiable' },
              { id: 'how-it-works', label: 'How It Works' },
              { id: 'contact', label: 'Contact Sales' }
            ].map(link => (
              <a 
                key={link.id}
                href={`#${link.id}`} 
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`text-sm font-semibold transition-colors duration-200 ${
                  theme === 'light' ? 'text-slate-600 hover:text-washi-600' : 'text-slate-350 hover:text-washi-400'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA & Theme toggle option on the header */}
          <div className="hidden md:flex items-center space-x-3.5">
            {/* Theme Toggle Button */}
            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className={`p-3 rounded-xl border transition-all duration-300 active:scale-95 ${
                theme === 'light'
                  ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  : 'bg-slate-900/50 border-slate-800 text-slate-300 hover:bg-slate-900 hover:text-white'
              }`}
              title={theme === 'light' ? 'Switch to Cyber Dark' : 'Switch to Soft Light'}
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
            </button>

            {/* Login/Signup (UClean option) */}
            <button
              onClick={() => setView('booking')}
              className={`text-xs font-bold py-3 px-4.5 rounded-xl border transition-all active:scale-95 flex items-center space-x-1.5 ${
                theme === 'light'
                  ? 'bg-slate-50 border-slate-250 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
                  : 'bg-slate-950/40 border-slate-800 text-slate-300 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Login / Signup</span>
            </button>

            {currentView === 'landing' ? (
              <button 
                onClick={() => setView('booking')}
                className="bg-washi-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-washi-700 shadow-md shadow-washi-600/10 hover:shadow-lg hover:shadow-washi-600/20 active:scale-95 transition-all duration-200 flex items-center space-x-2 text-sm"
              >
                <span>Schedule Pickup</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button 
                onClick={() => setView('landing')}
                className={`text-sm font-bold py-3 px-6 rounded-xl border shadow-sm active:scale-95 transition-all duration-200 ${
                  theme === 'light'
                    ? 'text-slate-600 border-slate-300 hover:border-washi-500 hover:text-washi-600 bg-white'
                    : 'text-slate-200 border-slate-800 hover:border-washi-500 hover:text-white bg-slate-900/40'
                }`}
              >
                Back to Home
              </button>
            )}
          </div>

          {/* Mobile controls */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Theme Toggle Mobile */}
            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className={`p-2 rounded-lg border transition-all duration-200 active:scale-95 ${
                theme === 'light'
                  ? 'bg-white border-slate-200 text-slate-700'
                  : 'bg-slate-900 border-slate-850 text-slate-300'
              }`}
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5 text-amber-400" />}
            </button>

            {currentView === 'landing' && (
              <button 
                onClick={() => setView('booking')}
                className="bg-washi-600 text-white font-bold text-xs px-3 py-2.5 rounded-lg shadow-sm hover:bg-washi-700 active:scale-95 transition-all duration-150"
              >
                Book Now
              </button>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg border transition-colors duration-200 ${
                theme === 'light'
                  ? 'text-slate-800 border-slate-200/60 bg-white/50 backdrop-blur-sm'
                  : 'text-slate-200 border-slate-800 bg-slate-900/50 backdrop-blur-sm'
              }`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer (Glassmorphic) */}
      <div className={`md:hidden fixed inset-x-0 top-[65px] transition-all duration-300 ease-in-out z-40 transform ${
        isOpen ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0 pointer-events-none'
      }`}>
        <div className={`mx-4 mt-2 p-5 rounded-2xl shadow-xl flex flex-col space-y-4 ${
          theme === 'light' ? 'glassmorphism border border-white/60' : 'glassmorphism-dark border border-slate-800'
        }`}>
          {[
            { id: 'industries', label: 'Services We Offer' },
            { id: 'who-we-serve', label: 'Who We Serve' },
            { id: 'why-choose', label: 'Why Washiable' },
            { id: 'how-it-works', label: 'How It Works' },
            { id: 'contact', label: 'Contact Sales' }
          ].map(link => (
            <a 
              key={link.id}
              href={`#${link.id}`} 
              onClick={(e) => handleLinkClick(e, link.id)}
              className={`text-base font-bold transition-colors py-1.5 border-b ${
                theme === 'light' 
                  ? 'text-slate-700 hover:text-washi-600 border-slate-100' 
                  : 'text-slate-350 hover:text-washi-400 border-slate-800'
              }`}
            >
              {link.label}
            </a>
          ))}
          
          <div className="pt-2 flex flex-col space-y-2.5">
            {currentView === 'landing' ? (
              <>
                <button
                  onClick={() => { setView('booking'); setIsOpen(false); }}
                  className={`w-full py-3 rounded-xl border font-bold text-sm text-center ${
                    theme === 'light'
                      ? 'bg-slate-50 border-slate-200 text-slate-700'
                      : 'bg-slate-900 border-slate-800 text-slate-300'
                  }`}
                >
                  Login / Signup
                </button>
                <button 
                  onClick={() => { setView('booking'); setIsOpen(false); }}
                  className="w-full text-center py-3.5 rounded-xl bg-washi-600 font-bold text-sm text-white hover:bg-washi-700 transition-all flex items-center justify-center space-x-2 shadow-md shadow-washi-600/10"
                >
                  <span>Schedule Pickup</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
            ) : (
              <button 
                onClick={() => { setView('landing'); setIsOpen(false); }}
                className={`w-full text-center py-3.5 rounded-xl font-bold text-sm border active:scale-95 transition-all duration-200 ${
                  theme === 'light'
                    ? 'text-slate-700 border-slate-300 bg-white hover:bg-slate-50'
                    : 'text-slate-200 border-slate-800 bg-slate-900 hover:bg-slate-800'
                }`}
              >
                Back to Home
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
