import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import WhoWeServe from './components/WhoWeServe';
import Problems from './components/Problems';
import HowItWorks from './components/HowItWorks';
import WhyWashiable from './components/WhyWashiable';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import BookingPortal from './components/BookingPortal';

function App() {
  const [view, setView] = useState('landing'); // 'landing' | 'booking'
  const [theme, setTheme] = useState('light'); // 'light' | 'dark'

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  return (
    <div className={`min-h-screen w-full relative overflow-hidden font-sans selection:bg-washi-500 selection:text-white transition-colors duration-500 ${
      theme === 'light' ? 'bg-slate-50 text-slate-800' : 'bg-[#030712] text-slate-100'
    }`}>
      {/* Dynamic Background Blobs */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Animated Blob 1: Blue - Top Right */}
        <div className={`gradient-blob w-[500px] h-[500px] -top-40 -right-40 animate-blob transition-colors duration-500 ${
          theme === 'light' ? 'bg-washi-200/50' : 'bg-washi-700/15'
        }`} style={{ animationDelay: '0s' }}></div>
        
        {/* Animated Blob 2: Cyan - Mid Left */}
        <div className={`gradient-blob w-[600px] h-[600px] top-[30%] -left-80 animate-blob transition-colors duration-500 ${
          theme === 'light' ? 'bg-cyan-100/40' : 'bg-cyan-800/10'
        }`} style={{ animationDelay: '3s' }}></div>
        
        {/* Animated Blob 3: Purple/Blue - Bottom Right */}
        <div className={`gradient-blob w-[550px] h-[550px] bottom-10 -right-60 animate-blob transition-colors duration-500 ${
          theme === 'light' ? 'bg-indigo-100/40' : 'bg-indigo-900/10'
        }`} style={{ animationDelay: '6s' }}></div>
        
        {/* Overlay Grid */}
        <div className={`absolute inset-0 grid-bg transition-opacity duration-500 ${
          theme === 'light' ? 'opacity-70' : 'opacity-40'
        }`}></div>

        {/* Soft SVG Light Bubbles in the background */}
        <svg className={`absolute w-full h-full transition-opacity duration-500 ${
          theme === 'light' ? 'opacity-[0.15]' : 'opacity-[0.25]'
        }`} xmlns="http://www.w3.org/2000/svg">
          <circle cx="10%" cy="15%" r="80" fill="url(#bubbleGrad)" className="animate-float" style={{ animationDelay: '1s' }} />
          <circle cx="85%" cy="45%" r="120" fill="url(#bubbleGrad)" className="animate-float" style={{ animationDelay: '3s' }} />
          <circle cx="30%" cy="75%" r="60" fill="url(#bubbleGrad)" className="animate-float" style={{ animationDelay: '0s' }} />
          <circle cx="75%" cy="85%" r="100" fill="url(#bubbleGrad)" className="animate-float" style={{ animationDelay: '5s' }} />
          
          <defs>
            <radialGradient id="bubbleGrad" cx="30%" cy="30%" r="70%">
              <stop offset="0%" stopColor={theme === 'light' ? '#ffffff' : '#3b62ff'} stopOpacity="0.8" />
              <stop offset="50%" stopColor={theme === 'light' ? '#c7d7ff' : '#06b6d4'} stopOpacity="0.3" />
              <stop offset="100%" stopColor="#3b62ff" stopOpacity="0.0" />
            </radialGradient>
          </defs>
        </svg>

        {/* Floating Laundry Emojis Layer */}
        <div className="absolute inset-0 overflow-hidden select-none pointer-events-none opacity-[0.35] transition-opacity duration-500">
          {/* Top Section (0% - 20%) */}
          <span className="absolute text-5xl sm:text-6xl animate-float top-[4%] left-[6%]" style={{ animationDelay: '0s' }}>🫧</span>
          <span className="absolute text-4xl sm:text-5xl animate-float top-[9%] right-[8%]" style={{ animationDelay: '2.5s' }}>🧼</span>
          <span className="absolute text-6xl sm:text-7xl animate-float top-[14%] left-[28%]" style={{ animationDelay: '1.2s' }}>👕</span>
          <span className="absolute text-5xl sm:text-6xl animate-float top-[18%] right-[22%]" style={{ animationDelay: '4.8s' }}>💧</span>
          
          {/* Upper Mid Section (20% - 40%) */}
          <span className="absolute text-5xl sm:text-6xl animate-float top-[24%] left-[10%]" style={{ animationDelay: '3s' }}>🧺</span>
          <span className="absolute text-5xl sm:text-6xl animate-float top-[28%] right-[32%]" style={{ animationDelay: '1.7s' }}>🏨</span>
          <span className="absolute text-6xl sm:text-7xl animate-float top-[32%] left-[45%]" style={{ animationDelay: '5.2s' }}>🧴</span>
          <span className="absolute text-4xl sm:text-5xl animate-float top-[36%] right-[6%]" style={{ animationDelay: '2s' }}>🧦</span>

          {/* Center Section (40% - 60%) */}
          <span className="absolute text-6xl sm:text-7xl animate-float top-[42%] left-[22%]" style={{ animationDelay: '3.6s' }}>🫧</span>
          <span className="absolute text-5xl sm:text-6xl animate-float top-[47%] right-[15%]" style={{ animationDelay: '0.8s' }}>👗</span>
          <span className="absolute text-4xl sm:text-5xl animate-float top-[52%] left-[8%]" style={{ animationDelay: '2.1s' }}>🌪️</span>
          <span className="absolute text-5xl sm:text-6xl animate-float top-[56%] right-[28%]" style={{ animationDelay: '4.2s' }}>👔</span>

          {/* Lower Mid Section (60% - 80%) */}
          <span className="absolute text-5xl sm:text-6xl animate-float top-[62%] left-[32%]" style={{ animationDelay: '1.5s' }}>🏥</span>
          <span className="absolute text-6xl sm:text-7xl animate-float top-[67%] right-[10%]" style={{ animationDelay: '5.8s' }}>👖</span>
          <span className="absolute text-4xl sm:text-5xl animate-float top-[71%] left-[15%]" style={{ animationDelay: '3.1s' }}>🧼</span>
          <span className="absolute text-5xl sm:text-6xl animate-float top-[76%] right-[38%]" style={{ animationDelay: '0.4s' }}>🫧</span>

          {/* Bottom Section (80% - 100%) */}
          <span className="absolute text-5xl sm:text-6xl animate-float top-[82%] left-[8%]" style={{ animationDelay: '2.9s' }}>💧</span>
          <span className="absolute text-6xl sm:text-7xl animate-float top-[86%] right-[20%]" style={{ animationDelay: '4.6s' }}>🧺</span>
          <span className="absolute text-5xl sm:text-6xl animate-float top-[91%] left-[25%]" style={{ animationDelay: '1.1s' }}>👕</span>
          <span className="absolute text-5xl sm:text-6xl animate-float top-[95%] right-[8%]" style={{ animationDelay: '3.3s' }}>🧴</span>

          {/* Additional Floating Accents */}
          <span className="absolute text-4xl sm:text-5xl animate-float top-[11%] left-[48%]" style={{ animationDelay: '2.2s' }}>🧦</span>
          <span className="absolute text-5xl sm:text-6xl animate-float top-[50%] left-[55%]" style={{ animationDelay: '3.8s' }}>🫧</span>
          <span className="absolute text-4xl sm:text-5xl animate-float top-[79%] left-[48%]" style={{ animationDelay: '1.9s' }}>👔</span>
        </div>


      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Shared Navbar */}
        <Navbar currentView={view} setView={setView} theme={theme} setTheme={setTheme} />

        {view === 'landing' ? (
          <main className="flex-grow">
            <Hero setView={setView} theme={theme} />
            <TrustedBy theme={theme} />
            <WhoWeServe theme={theme} />
            <Problems theme={theme} />
            <HowItWorks theme={theme} />
            <WhyWashiable setView={setView} theme={theme} />
            <Testimonials theme={theme} />
            <ContactForm theme={theme} />
          </main>
        ) : (
          <main className="flex-grow">
            <BookingPortal setView={setView} theme={theme} />
          </main>
        )}

        {/* Shared Footer */}
        <Footer setView={setView} theme={theme} />
      </div>
    </div>
  );
}

export default App;
