// Force compilation refresh to clear stale HMR server cache
import React from 'react';
import { Award, Zap, ShieldCheck, TrendingUp, ArrowRight, MessageSquare, Truck, Check, Droplet, Sparkles, Scale, Smartphone } from 'lucide-react';

function WhyWashiable({ setView, theme }) {
  const pillars = [
    {
      title: "Consistent Quality Control",
      description: "Fabric-safe enzyme laundry dosing, computer-managed chemical formulas, and filtered soft water extract deep stains.",
      icon: <Award className="w-5 h-5 text-washi-600" />
    },
    {
      title: "Fast Turnaround Time",
      description: "Dedicated double shifts and local Bhubaneswar delivery fleets guarantee linen returns in 24 hours under strict SLAs.",
      icon: <Zap className="w-5 h-5 text-amber-500" />
    },
    {
      title: "Doorstep Pickup & Delivery",
      description: "Fully managed commercial logistics fleets handle pickup and delivery directly to your facility's counter.",
      icon: <Truck className="w-5 h-5 text-washi-600" />
    },
    {
      title: "Scalable Multi-City Operations",
      description: "Ready to scale with your expanding brand networks. Offering unified contracts across Bhubaneswar and expanding regions.",
      icon: <TrendingUp className="w-5 h-5 text-emerald-500" />
    },
    {
      title: "Dedicated Business Support",
      description: "24/7 Account Managers, priority support desks, and digital communications ensure absolute coordination.",
      icon: <ShieldCheck className="w-5 h-5 text-teal-500" />
    },
    {
      title: "RFID Tracking Tech",
      description: "Every commercial bag and sheet is batch-tracked digitally. Absolute zero item loss guarantee.",
      icon: <Smartphone className="w-5 h-5 text-indigo-500" />
    },
    {
      title: "Eco-Certified Operations",
      description: "Smart continuous wash tunnels recirculate water and heat, saving 60% compared to traditional washers.",
      icon: <Droplet className="w-5 h-5 text-cyan-500" />
    },
    {
      title: "Custom B2B Packaging",
      description: "Linens are delivered folded, ironed, or hung in color-coded, dust-proof commercial bundle wraps.",
      icon: <Sparkles className="w-5 h-5 text-purple-500" />
    }
  ];

  // Split pillars for circular layout (4 left, 4 right)
  const leftPillars = pillars.slice(0, 4);
  const rightPillars = pillars.slice(4, 8);

  return (
    <div className="scroll-mt-20" id="why-choose">
      
      {/* SECTION 5: Why Choose Washiable (Circular Washing Drum Visual Layout) */}
      <section className="py-16 md:py-24 relative overflow-hidden z-10">
        
        {/* Ambient background light */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-washi-500/5 rounded-full blur-[120px] pointer-events-none z-0"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-xs font-bold text-washi-600 uppercase tracking-widest bg-washi-100/70 border border-washi-200/50 px-3.5 py-1.5 rounded-full inline-block mb-4 animate-float">
              B2B Predictability
            </span>
            <h2 className={`font-display font-extrabold text-3xl sm:text-4xl tracking-tight transition-colors duration-500 ${
              theme === 'light' ? 'text-washi-900' : 'text-white'
            }`}>
              Why Bhubaneswar Trusts Washiable?
            </h2>
            <p className={`mt-4 font-medium text-base sm:text-lg transition-colors duration-500 ${
              theme === 'light' ? 'text-slate-650' : 'text-slate-355'
            }`}>
              Hospitality and healthcare operations require timing and clean accuracy. Here is our digitized guarantee.
            </p>
          </div>

          {/* UClean Circular Washer Grid Integration */}
          <div className="hidden lg:grid grid-cols-12 gap-8 items-center mt-12 mb-20 relative">
            
            {/* Left Column (4 Benefits) */}
            <div className="col-span-4 space-y-8 text-right">
              {leftPillars.map((item, idx) => (
                <div 
                  key={idx} 
                  className={`p-6 rounded-2xl border transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-x-1 flex items-start justify-end space-x-4 text-right group relative ${
                    theme === 'light' 
                      ? 'bg-white border-slate-200/60 text-slate-800' 
                      : 'bg-slate-900/40 border-slate-850 text-slate-100'
                  }`}
                >
                  <div className="space-y-1.5 order-1 mr-4">
                    <h4 className="font-display font-extrabold text-base group-hover:text-washi-600 transition-colors">
                      {item.title}
                    </h4>
                    <p className={`text-xs leading-normal font-semibold transition-colors ${
                      theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                    }`}>
                      {item.description}
                    </p>
                  </div>
                  
                  {/* Circular Icon (Order 2 to sit on right) */}
                  <div className={`p-3 rounded-xl border order-2 shrink-0 ${
                    theme === 'light' 
                      ? 'bg-slate-50 border-slate-150 text-slate-700' 
                      : 'bg-slate-950/50 border-slate-800 text-slate-300'
                  }`}>
                    {item.icon}
                  </div>
                </div>
              ))}
            </div>

            {/* Center Column: Animated Spinning Washing Machine Drum (UClean Circular Visual) */}
            <div className="col-span-4 flex items-center justify-center relative select-none">
              
              {/* Outer Glowing Pulsing ring */}
              <div className="absolute inset-0 rounded-full border border-washi-500/20 animate-pulse-subtle z-0"></div>

              {/* Washing Machine Door Bezel */}
              <div className="relative w-80 h-80 rounded-full bg-slate-950 border-[16px] border-slate-800 shadow-2xl flex items-center justify-center overflow-hidden z-10 group">
                
                {/* Outer bezel chrome highlight */}
                <div className="absolute inset-0 rounded-full border-4 border-slate-700 opacity-60"></div>
                
                {/* Inside the wash chamber: spinning water/soap currents */}
                <div className="absolute inset-0 bg-gradient-to-tr from-washi-900 via-indigo-900 to-cyan-900 z-0"></div>
                
                {/* Spinning water lines and bubble droplets (UClean Machine Visual Mockup) */}
                <div className="absolute inset-0 opacity-40 animate-spin-slow z-10 flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="100" cy="100" r="80" stroke="url(#drumGrad)" strokeWidth="6" strokeDasharray="30 20 40 10" />
                    <circle cx="100" cy="100" r="60" stroke="url(#drumGrad)" strokeWidth="4" strokeDasharray="10 30 20 40" />
                    <circle cx="100" cy="100" r="40" stroke="url(#drumGrad)" strokeWidth="2" strokeDasharray="40 20" />
                    
                    <defs>
                      <linearGradient id="drumGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#06b6d4" />
                        <stop offset="50%" stopColor="#3b62ff" />
                        <stop offset="100%" stopColor="#c7d7ff" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                {/* Subtext overlay in center of the drum */}
                <div className="relative z-20 flex flex-col items-center justify-center text-center p-6 bg-slate-950/60 backdrop-blur-sm w-44 h-44 rounded-full border border-white/10 group-hover:scale-105 transition-transform duration-300">
                  <span className="block font-display font-black text-3xl tracking-tight text-white leading-none">W-360</span>
                  <span className="block text-[8px] font-bold text-cyan-400 uppercase tracking-widest mt-1">Water Recycle</span>
                  <span className="block text-[9px] font-bold text-white/50 mt-1 uppercase">100% Sanitized</span>
                </div>

                {/* Glass reflections overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 z-30 pointer-events-none transform -translate-y-full group-hover:translate-y-full transition-transform duration-1000"></div>

              </div>
            </div>

            {/* Right Column (4 Benefits) */}
            <div className="col-span-4 space-y-8 text-left">
              {rightPillars.map((item, idx) => (
                <div 
                  key={idx} 
                  className={`p-6 rounded-2xl border transition-all duration-300 shadow-sm hover:shadow-md hover:translate-x-1 flex items-start space-x-4 text-left group ${
                    theme === 'light' 
                      ? 'bg-white border-slate-200/60 text-slate-800' 
                      : 'bg-slate-900/40 border-slate-855 text-slate-100'
                  }`}
                >
                  {/* Circular Icon */}
                  <div className={`p-3 rounded-xl border shrink-0 mr-4 ${
                    theme === 'light' 
                      ? 'bg-slate-50 border-slate-150 text-slate-700' 
                      : 'bg-slate-950/50 border-slate-800 text-slate-300'
                  }`}>
                    {item.icon}
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="font-display font-extrabold text-base group-hover:text-washi-600 transition-colors">
                      {item.title}
                    </h4>
                    <p className={`text-xs leading-normal font-semibold transition-colors ${
                      theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                    }`}>
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Responsive Mobile / Tablet Layout for Why Washiable */}
          <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 mb-12">
            {pillars.map((item, idx) => (
              <div 
                key={idx} 
                className={`p-6 rounded-2xl border transition-all duration-300 shadow-sm flex items-start space-x-4 text-left ${
                  theme === 'light' 
                    ? 'bg-white border-slate-200/60 text-slate-800' 
                    : 'bg-slate-900/40 border-slate-800 text-slate-100'
                }`}
              >
                {/* Circular Icon */}
                <div className={`p-3 rounded-xl border shrink-0 ${
                  theme === 'light' 
                    ? 'bg-slate-50 border-slate-200 text-slate-750' 
                    : 'bg-slate-950/50 border-slate-800 text-slate-300'
                }`}>
                  {item.icon}
                </div>

                <div className="space-y-1">
                  <h4 className="font-display font-extrabold text-sm sm:text-base">
                    {item.title}
                  </h4>
                  <p className={`text-xs leading-normal font-semibold ${
                    theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                  }`}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 6: App Download Banner (UClean Screenshot 5 Integration) */}
      <section className="py-12 md:py-20 relative z-10 px-4">
        <div className={`max-w-6xl mx-auto rounded-[2.5rem] p-8 sm:p-12 md:p-16 relative overflow-hidden shadow-2xl transition-all duration-500 ${
          theme === 'light'
            ? 'bg-gradient-to-br from-washi-900 to-slate-900 text-white'
            : 'bg-gradient-to-br from-slate-950 via-[#0b0f19] to-slate-950 border border-slate-850 text-white'
        }`}>
          {/* Grids and dots overlays */}
          <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none"></div>
          <div className="absolute -top-10 -left-10 w-48 h-48 bg-washi-500/20 rounded-full blur-[60px] pointer-events-none"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* Left: Mobile App Mockups (UClean App details) */}
            <div className="lg:col-span-5 flex justify-center space-x-4 relative">
              {/* Mockup screen 1 */}
              <div className="w-48 aspect-[9/18] bg-slate-950 rounded-[2rem] border-4 border-slate-850 p-2 shadow-2xl animate-float" style={{ animationDelay: '0s' }}>
                <div className="h-full bg-[#f8fafc] rounded-[1.6rem] overflow-hidden text-slate-800 p-3 flex flex-col justify-between text-left relative">
                  <div>
                    {/* Top status */}
                    <div className="flex justify-between items-center text-[8px] font-bold text-slate-400 mb-2 border-b pb-1">
                      <span>WashiApp v1.0</span>
                      <span>Active Hub</span>
                    </div>
                    {/* Main banner */}
                    <div className="bg-washi-600 rounded-xl p-2 text-white text-[10px] font-extrabold mb-3">
                      <span className="block text-[8px] text-white/70">WASHIABLE TRUCKER</span>
                      <span className="block mt-0.5">Bhubaneswar Live</span>
                    </div>

                    {/* Active Order list */}
                    <span className="block text-[8px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Previous Orders</span>
                    <div className="space-y-1.5">
                      <div className="bg-slate-100 rounded-lg p-1.5 flex items-center justify-between border">
                        <div>
                          <span className="block text-[8px] font-bold leading-none">Hotel Linen</span>
                          <span className="text-[7px] text-slate-500 leading-none">240 kg • Complete</span>
                        </div>
                        <span className="text-[7px] font-bold text-emerald-600">Reorder</span>
                      </div>
                      <div className="bg-slate-100 rounded-lg p-1.5 flex items-center justify-between border">
                        <div>
                          <span className="block text-[8px] font-bold leading-none"> scrubs</span>
                          <span className="text-[7px] text-slate-500 leading-none">120 kg • In-transit</span>
                        </div>
                        <span className="text-[7px] font-bold text-amber-500">Track</span>
                      </div>
                    </div>
                  </div>
                  <span className="text-[7px] text-slate-400 font-bold block text-center uppercase tracking-widest border-t pt-1">Free Pickup & Drop</span>
                </div>
              </div>

              {/* Mockup screen 2 (Build cart) */}
              <div className="w-48 aspect-[9/18] bg-slate-950 rounded-[2rem] border-4 border-slate-850 p-2 shadow-2xl animate-float hidden sm:block" style={{ animationDelay: '2.5s' }}>
                <div className="h-full bg-[#f8fafc] rounded-[1.6rem] overflow-hidden text-slate-800 p-3 flex flex-col justify-between text-left relative">
                  <div>
                    <div className="flex justify-between items-center text-[8px] font-bold text-slate-400 mb-2 border-b pb-1">
                      <span>Cart Details</span>
                      <span>₹38/Kg B2B</span>
                    </div>

                    <span className="block text-[9px] font-extrabold mb-2 text-washi-900">Select Laundry Items</span>
                    
                    {/* Item builder */}
                    <div className="space-y-1.5 text-[8px]">
                      <div className="flex justify-between items-center border-b pb-1.5">
                        <div>
                          <span className="block font-bold">Standard Bed Linens</span>
                          <span className="text-slate-400">Flat laundry by kg</span>
                        </div>
                        <span className="font-bold text-washi-600">✓ Selected</span>
                      </div>
                      <div className="flex justify-between items-center border-b pb-1.5">
                        <div>
                          <span className="block font-bold">Bath Linens / Towels</span>
                          <span className="text-slate-400">Softened batch wash</span>
                        </div>
                        <span className="font-bold text-washi-600">✓ Selected</span>
                      </div>
                      <div className="flex justify-between items-center border-b pb-1.5">
                        <div>
                          <span className="block font-bold">Banquet / Chef Uniforms</span>
                          <span className="text-slate-400">Dry Clean option</span>
                        </div>
                        <span className="text-slate-400 hover:text-washi-600 font-semibold cursor-pointer">+ Add Item</span>
                      </div>
                    </div>

                  </div>
                  <button className="bg-washi-600 text-white rounded-lg py-1.5 text-[9px] font-bold text-center w-full shadow-sm shadow-washi-600/20">
                    Schedule Pickup
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Copy & store buttons (B2B Refined) */}
            <div className="lg:col-span-7 text-left space-y-6">
              <h3 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl leading-tight">
                Digital Linen Management <br />
                <span className="bg-gradient-to-r from-washi-400 to-cyan-300 bg-clip-text text-transparent">
                  Built for Commercial Enterprises
                </span>
              </h3>
              
              <p className="text-slate-300 text-base font-semibold leading-relaxed max-w-xl">
                Get real-time delivery logs, digital weight tickets, automatic GST-compliant billing, and direct account coordination. Washiable's enterprise web portal brings absolute predictability to your linen supply chain.
              </p>

              {/* B2B CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button 
                  onClick={() => setView('booking')}
                  className="bg-washi-600 hover:bg-washi-700 text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-washi-600/10 active:scale-95 transition-all text-base flex items-center justify-center space-x-2"
                >
                  <span>Request a Demo</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                
                <a 
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById('contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-slate-900/80 hover:bg-slate-900 hover:text-white text-slate-300 border border-slate-800 font-bold px-8 py-4 rounded-2xl active:scale-95 transition-all text-base flex items-center justify-center"
                >
                  <span>Schedule Consultation</span>
                </a>

                <a 
                  href="https://wa.me/919833012345?text=Hello%20Washiable%20I%20want%20to%20speak%20to%20a%20sales%20representative"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-4 rounded-2xl active:scale-95 transition-all text-base flex items-center justify-center space-x-2 shadow-lg shadow-emerald-600/15"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>Contact Sales</span>
                </a>
              </div>

              {/* Sub-bar detail */}
              <div className="pt-4 border-t border-white/10 text-xs font-bold text-slate-400 uppercase tracking-widest">
                Dedicated Bhubaneswar Plant Plant Operations • ISO 9001:2015 Compliant
              </div>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
}

export default WhyWashiable;
