import React from 'react';
import { ArrowRight, ShieldCheck, Sparkles, Truck, CheckCircle, MessageSquare } from 'lucide-react';

function Hero({ setView, theme }) {
  return (
    <section className="relative pt-6 pb-16 md:pt-12 md:pb-24 overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Tagline */}
            <div className="inline-flex items-center space-x-2 bg-washi-100/70 border border-washi-200/50 px-3.5 py-1.5 rounded-full text-washi-800 text-xs sm:text-sm font-semibold backdrop-blur-sm animate-float">
              <Sparkles className="w-4 h-4 text-washi-500 animate-pulse" />
              <span>Bhubaneswar's Premier B2B Laundry Network</span>
            </div>

            {/* Heading */}
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] transition-colors duration-500">
              Reliable Laundry <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-washi-600 to-cyan-500 bg-clip-text text-transparent">
                Solutions for Businesses
              </span>
            </h1>

            {/* Subheading */}
            <p className={`text-base sm:text-lg lg:text-xl font-medium max-w-xl leading-relaxed transition-colors duration-500 ${
              theme === 'light' ? 'text-slate-650' : 'text-slate-300'
            }`}>
              Ditch unreliable local vendors. Washiable provides tech-driven, hospital-grade, scalable commercial laundry services for Hotels, Hospitals, Hostels, and Restaurants in Bhubaneswar.
            </p>

            {/* Stats quick view */}
            <div className={`grid grid-cols-3 gap-6 py-2 border-y w-full max-w-lg transition-colors ${
              theme === 'light' ? 'border-slate-200/60' : 'border-slate-800'
            }`}>
              <div>
                <span className="block font-display font-extrabold text-2xl sm:text-3xl">24hr</span>
                <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Turnaround Time</span>
              </div>
              <div className={`border-x px-4 ${
                theme === 'light' ? 'border-slate-200/60' : 'border-slate-800'
              }`}>
                <span className="block font-display font-extrabold text-2xl sm:text-3xl">99.8%</span>
                <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider">On-Time TAT</span>
              </div>
              <div className="pl-4">
                <span className="block font-display font-extrabold text-2xl sm:text-3xl">15L+</span>
                <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Kgs Cleaned</span>
              </div>
            </div>

            {/* CTAs (B2B Refined) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
              {/* Main Demo CTA */}
              <button
                onClick={() => setView('booking')}
                className="bg-washi-600 text-white font-bold px-8 py-4 rounded-2xl hover:bg-washi-700 shadow-xl shadow-washi-600/25 hover:shadow-washi-600/35 active:scale-[0.98] transition-all duration-200 flex items-center justify-center space-x-2 text-base group"
              >
                <span>Request a Demo</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Consultation Link */}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('contact');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`font-bold px-8 py-4 rounded-2xl border active:scale-[0.98] transition-all duration-150 flex items-center justify-center space-x-2 text-base shadow-sm ${
                  theme === 'light'
                    ? 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                    : 'bg-slate-900/40 border-slate-800 text-slate-200 hover:bg-slate-900'
                }`}
              >
                <span>Schedule a Consultation</span>
              </a>

              {/* Direct Sales Route */}
              <a
                href="https://wa.me/919833012345?text=Hello%20Washiable%20I%20want%20to%20speak%20to%20a%20sales%20representative%20regarding%20commercial%20laundry"
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-4 rounded-2xl active:scale-[0.98] transition-all duration-150 flex items-center justify-center space-x-1.5 text-base shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/25"
                title="Chat with our Sales Team"
              >
                <MessageSquare className="w-4 h-4 fill-current shrink-0" />
                <span>Contact Sales</span>
              </a>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 pt-2">
              <span className="flex items-center space-x-1">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>GST Compliant Billing</span>
              </span>
              <span className="hidden sm:inline text-slate-300">•</span>
              <span className="flex items-center space-x-1">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>ISO 9001:2015 Certified</span>
              </span>
              <span className="hidden sm:inline text-slate-300">•</span>
              <span className="flex items-center space-x-1">
                <Truck className="w-4 h-4 text-emerald-500" />
                <span>Dedicated Bhubaneswar Fleet</span>
              </span>
            </div>

          </div>

          {/* Graphical/Visual Column */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center">
            {/* Visual Card Container */}
            <div className="relative w-full max-w-md sm:max-w-lg lg:max-w-none aspect-[4/3.8] bg-gradient-to-br from-washi-500 to-indigo-700 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden flex flex-col justify-between text-white animate-float">
              
              {/* Abstract wave lines */}
              <div className="absolute inset-0 z-0 opacity-15">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <path d="M-10,120 Q80,180 180,120 T380,120 T580,120" fill="none" stroke="white" strokeWidth="6" />
                  <path d="M-10,160 Q80,220 180,160 T380,160 T580,160" fill="none" stroke="white" strokeWidth="4" />
                  <path d="M-10,80 Q80,140 180,80 T380,80 T580,80" fill="none" stroke="white" strokeWidth="2" />
                </svg>
              </div>

              {/* Glowing decorative dot */}
              <div className="absolute w-32 h-32 bg-cyan-400 rounded-full blur-[50px] -top-10 -right-10 pointer-events-none"></div>

              {/* Graphic top */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="bg-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 text-xs font-bold tracking-wider flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping"></div>
                  <span>100% DIGITIZED LOGISTICS</span>
                </div>
                <div className="font-display font-bold text-white/70 text-sm">W-LOGIX v2.4</div>
              </div>

              {/* Central Premium Dashboard Visual mockup */}
              <div className="relative z-10 my-4 bg-slate-900/40 backdrop-blur-lg border border-white/10 rounded-2xl p-5 shadow-inner">
                <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <span className="text-[10px] font-bold text-white/50 tracking-widest uppercase">Live Tracking Console</span>
                </div>

                <div className="space-y-3.5">
                  {/* Status Item 1 */}
                  <div className="flex items-center justify-between bg-white/5 p-2.5 rounded-xl border border-white/5">
                    <div className="flex items-center space-x-2.5">
                      <div className="bg-washi-500/80 p-1.5 rounded-lg">
                        <Truck className="w-3.5 h-3.5 text-white" />
                      </div>
                      <div className="text-left">
                        <span className="block text-[11px] font-bold">Patia Boutique Hotel</span>
                        <span className="block text-[9px] text-white/60">Bed Linen & Towels • 420 kg</span>
                      </div>
                    </div>
                    <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[9px] font-bold px-2 py-0.5 rounded-md">
                      Out for Delivery
                    </span>
                  </div>

                  {/* Status Item 2 */}
                  <div className="flex items-center justify-between bg-white/5 p-2.5 rounded-xl border border-white/5">
                    <div className="flex items-center space-x-2.5">
                      <div className="bg-cyan-500/80 p-1.5 rounded-lg">
                        <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                      </div>
                      <div className="text-left">
                        <span className="block text-[11px] font-bold">Kalinga Care Hospital</span>
                        <span className="block text-[9px] text-white/60">Surgical Scrubs • 180 kg</span>
                      </div>
                    </div>
                    <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[9px] font-bold px-2 py-0.5 rounded-md">
                      Sanitizing (90°C)
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Row */}
              <div className="relative z-10 flex items-center justify-between text-left">
                <div>
                  <span className="block text-[10px] text-white/60 font-bold uppercase tracking-wider">Active Region</span>
                  <span className="block text-sm font-bold">Bhubaneswar Hub Only</span>
                </div>
                <div className="bg-white text-washi-900 font-bold text-xs px-3.5 py-2 rounded-xl flex items-center space-x-1.5 shadow-md">
                  <span>99.8% SLA Met</span>
                </div>
              </div>

            </div>

            {/* Little floating detail card 1 */}
            <div className="absolute -bottom-5 -left-5 bg-white p-3.5 rounded-2xl shadow-xl border border-slate-100 flex items-center space-x-3 hidden sm:flex animate-float" style={{ animationDelay: '2s' }}>
              <div className="bg-emerald-500/10 p-2 rounded-xl text-emerald-600">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div className="text-left">
                <span className="block font-bold text-xs text-slate-400 leading-none">RFID Tracked</span>
                <span className="font-display font-extrabold text-sm text-slate-800">Zero Item Loss</span>
              </div>
            </div>

            {/* Little floating detail card 2 */}
            <div className="absolute -top-5 -right-5 bg-white p-3.5 rounded-2xl shadow-xl border border-slate-100 flex items-center space-x-3 hidden sm:flex animate-float" style={{ animationDelay: '4.5s' }}>
              <div className="bg-cyan-500/10 p-2 rounded-xl text-cyan-600">
                <Truck className="w-5 h-5" />
              </div>
              <div className="text-left">
                <span className="block font-bold text-xs text-slate-400 leading-none">Daily Pickups</span>
                <span className="font-display font-extrabold text-sm text-slate-800">Customized Slots</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
