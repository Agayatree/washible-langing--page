import React from 'react';
import { ArrowUp, Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

function Footer({ setView }) {
  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    setView('landing');
    setTimeout(() => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-washi-900 text-slate-400 pt-16 pb-8 relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 xl:gap-8 pb-12 border-b border-white/5 text-left">
          
          {/* Column 1: About Washiable */}
          <div className="lg:col-span-3 space-y-4">
            <div 
              onClick={() => setView('landing')} 
              className="flex items-center space-x-2.5 cursor-pointer group w-fit"
            >
              <div className="bg-washi-600 p-2 rounded-xl text-white shadow-md shadow-washi-500/20">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <div>
                <span className="font-display font-bold text-lg tracking-tight text-white group-hover:text-washi-400 transition-colors">
                  Washiable
                </span>
                <span className="block text-[8px] font-bold text-washi-400 uppercase tracking-widest leading-none">
                  Commercial Laundry
                </span>
              </div>
            </div>

            <p className="text-slate-450 text-xs font-semibold leading-relaxed max-w-xs">
              Providing computer-metered, highly predictable, and digitized commercial laundry networks for Bhubaneswar's hospitality, medical, and educational sectors. Dedicated to quality, bounded by strict SLAs.
            </p>
          </div>

          {/* Column 2: Navigation Sitemap */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-extrabold text-xs tracking-wider uppercase text-white">Sitemap</h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <a href="#industries" onClick={(e) => handleLinkClick(e, 'industries')} className="hover:text-white transition-colors">Services We Offer</a>
              </li>
              <li>
                <a href="#who-we-serve" onClick={(e) => handleLinkClick(e, 'who-we-serve')} className="hover:text-white transition-colors">Who We Serve</a>
              </li>
              <li>
                <a href="#problems" onClick={(e) => handleLinkClick(e, 'problems')} className="hover:text-white transition-colors">Inefficiencies Solved</a>
              </li>
              <li>
                <a href="#why-choose" onClick={(e) => handleLinkClick(e, 'why-choose')} className="hover:text-white transition-colors">Operational Pillars</a>
              </li>
              <li>
                <button onClick={() => setView('booking')} className="hover:text-white transition-colors text-left">Request a Demo</button>
              </li>
            </ul>
          </div>

          {/* Column 3: Services Directory */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-extrabold text-xs tracking-wider uppercase text-white">Services</h4>
            <ul className="space-y-2 text-xs font-semibold text-slate-400">
              <li>Hotel Linen Wash & Press</li>
              <li>Clinical Scrubs Disinfection</li>
              <li>Student Hostel Linen Contracts</li>
              <li>F&B Banquet Tablecloths</li>
              <li>Corporate Staff Uniforms</li>
              <li>Linen Rental Logistics</li>
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h4 className="font-display font-extrabold text-xs tracking-wider uppercase text-white">Contact Info</h4>
            
            <div className="space-y-3 text-xs font-semibold">
              <a href="tel:+919833012345" className="flex items-center space-x-2 hover:text-white transition-colors">
                <Phone className="w-3.5 h-3.5 text-washi-400 shrink-0" />
                <span>+91 98330 12345</span>
              </a>
              <a href="mailto:partnerships@washiable.in" className="flex items-center space-x-2 hover:text-white transition-colors">
                <Mail className="w-3.5 h-3.5 text-washi-400 shrink-0" />
                <span className="truncate">partnerships@washiable.in</span>
              </a>
              <div className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-washi-400 shrink-0 mt-0.5" />
                <span className="text-[11px] leading-normal text-slate-400">
                  Level 2, DLF Cybercity, Patia, Bhubaneswar, Odisha 751024
                </span>
              </div>
            </div>
          </div>

          {/* Column 5: Social Media & WhatsApp Consultation */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-extrabold text-xs tracking-wider uppercase text-white">Social Media</h4>
            <div className="flex items-center space-x-2.5">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="bg-white/5 hover:bg-washi-500 hover:scale-110 p-2 rounded-xl border border-white/5 text-slate-300 hover:text-white transition-all duration-300">
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="bg-white/5 hover:bg-sky-500 hover:scale-110 p-2 rounded-xl border border-white/5 text-slate-300 hover:text-white transition-all duration-300">
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="bg-white/5 hover:bg-blue-600 hover:scale-110 p-2 rounded-xl border border-white/5 text-slate-300 hover:text-white transition-all duration-300">
                <Facebook className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="pt-2">
              <a 
                href="https://wa.me/919833012345?text=Hello%20Washiable%20I%25want%25to%25book%25a%25commercial%25laundry%25consultation" 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center justify-center space-x-1.5 w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] px-3.5 py-2.5 rounded-xl shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/20 transition-all duration-300 border border-emerald-500/20 uppercase tracking-wider"
              >
                <span>Sales WhatsApp</span>
              </a>
            </div>
          </div>

        </div>

        {/* Footer Sub-bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-[11px] font-bold text-slate-500">
          
          <div className="flex flex-wrap items-center justify-center gap-4 mb-4 sm:mb-0">
            <span>© {new Date().getFullYear()} Washiable Tech Private Limited. All rights reserved.</span>
            <span className="hidden sm:inline text-slate-800">|</span>
            <a href="#privacy" className="hover:text-white transition-colors">Corporate SLA Terms</a>
            <span className="hidden sm:inline text-slate-800">|</span>
            <a href="#gst" className="hover:text-white transition-colors">GST Compliance</a>
          </div>

          {/* Scroll to top button */}
          <button 
            onClick={scrollToTop}
            className="bg-white/5 hover:bg-white/10 p-3 rounded-full border border-white/5 text-slate-300 hover:text-white transition-all shadow-inner"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
