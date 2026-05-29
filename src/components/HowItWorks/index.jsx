import React from 'react';
import { CalendarRange, ShieldEllipsis, PackageCheck } from 'lucide-react';

function HowItWorks({ theme }) {
  const steps = [
    {
      step: "01",
      icon: <CalendarRange className="w-7 h-7 text-washi-600" />,
      title: "Schedule & Weigh-In",
      description: "Schedule your pickup via the booking panel. Our driver arrives with high-precision digital scales. Instantly receive a digital weigh-in invoice via WhatsApp/SMS."
    },
    {
      step: "02",
      icon: <ShieldEllipsis className="w-7 h-7 text-cyan-600" />,
      title: "Industrial Cleansing",
      description: "Linens enter batch processing using computer-metered eco-friendly detergents, soft-water filters, and 90°C thermal sanitization. Items are steam ironed and sorted."
    },
    {
      step: "03",
      icon: <PackageCheck className="w-7 h-7 text-indigo-600" />,
      title: "Doorstep Delivery",
      description: "Linens are bundle-wrapped in dust-proof plastic packaging, stacked by item type, and delivered back to your business premises in under 24 hours."
    }
  ];

  return (
    <section id="how-it-works" className="py-16 md:py-24 relative z-10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold text-washi-600 uppercase tracking-widest bg-washi-100/70 border border-washi-200/50 px-3.5 py-1.5 rounded-full inline-block mb-4 animate-float">
            Zero-Friction Workflow
          </span>
          <h2 className={`font-display font-extrabold text-3xl sm:text-4xl tracking-tight transition-colors duration-500 ${
            theme === 'light' ? 'text-washi-900' : 'text-white'
          }`}>
            How Washiable Streamlines Your Laundry
          </h2>
          <p className={`mt-4 font-medium text-base sm:text-lg transition-colors duration-500 ${
            theme === 'light' ? 'text-slate-600' : 'text-slate-350'
          }`}>
            A digitized, robust operations pipeline that runs continuously behind the scenes.
          </p>
        </div>

        {/* Timeline Sequence */}
        <div className="relative">
          
          {/* Connecting Line for desktop */}
          <div className={`hidden lg:block absolute top-1/2 left-20 right-20 h-0.5 -translate-y-8 z-0 transition-opacity duration-500 ${
            theme === 'light' 
              ? 'bg-gradient-to-r from-washi-200 via-cyan-200 to-indigo-200 opacity-100' 
              : 'bg-gradient-to-r from-slate-800 via-cyan-900/50 to-indigo-950/50 opacity-60'
          }`}></div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
            {steps.map((item, idx) => (
              <div 
                key={idx} 
                className={`backdrop-blur-sm p-8 rounded-3xl border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left group relative ${
                  theme === 'light' 
                    ? 'bg-white/70 border-slate-200/60 hover:bg-white text-slate-800' 
                    : 'bg-slate-900/40 border-slate-800/80 hover:bg-slate-900/65 text-slate-100'
                }`}
              >
                {/* Big Step Number Background */}
                <div className={`absolute top-4 right-6 font-display font-extrabold text-6xl pointer-events-none select-none transition-colors duration-500 ${
                  theme === 'light' 
                    ? 'text-slate-100/60 group-hover:text-washi-50' 
                    : 'text-slate-800/20 group-hover:text-slate-800/35'
                }`}>
                  {item.step}
                </div>

                {/* Icon box */}
                <div className={`p-4 rounded-2xl w-fit mb-6 transition-colors shadow-sm ${
                  theme === 'light' ? 'bg-slate-50 group-hover:bg-washi-5' : 'bg-slate-950/40 group-hover:bg-washi-950/20'
                }`}>
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className={`font-display font-extrabold text-xl mb-3 transition-colors ${
                  theme === 'light' ? 'text-washi-900 group-hover:text-washi-600' : 'text-white group-hover:text-washi-400'
                }`}>
                  {item.title}
                </h3>

                {/* Description */}
                <p className={`text-sm sm:text-base leading-relaxed font-medium transition-colors ${
                  theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                }`}>
                  {item.description}
                </p>

                {/* Step indicator footer dot */}
                <div className="mt-8 flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-washi-500 group-hover:scale-125 transition-transform duration-200"></span>
                  <span className={`text-xs font-bold transition-colors ${
                    theme === 'light' ? 'text-slate-400 group-hover:text-washi-500' : 'text-slate-500 group-hover:text-washi-400'
                  }`}>
                    Step {item.step} Completed
                  </span>
                </div>

              </div>
            ))}
          </div>

        </div>

        {/* Bottom CTA Helper */}
        <div className="mt-16 text-center">
          <p className={`font-medium text-sm transition-colors duration-500 ${
            theme === 'light' ? 'text-slate-500' : 'text-slate-400'
          }`}>
            Need custom pickup arrangements or bi-daily slots? We customize logistics SLAs for contract accounts.
          </p>
        </div>

      </div>
    </section>
  );
}

export default HowItWorks;
