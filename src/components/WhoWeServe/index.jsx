import React from 'react';
import { Building2, HeartPulse, GraduationCap, UtensilsCrossed, ShieldAlert } from 'lucide-react';

function WhoWeServe({ theme }) {
  const sectors = [
    {
      title: "Hotels & Resorts",
      description: "Comprehensive linen management including premium bed sheets, bath towels, spa linens, guest laundry, and banquet table covers. Fast 24-hour SLA.",
      icon: <Building2 className="w-6 h-6 text-washi-600" />,
      tag: "Hospitality"
    },
    {
      title: "Hospitals & Medical Centers",
      description: "Hospital-grade thermal disinfection and batch-washing for surgical scrubs, patient gowns, doctor coats, and ward bedding under strict sanitation protocols.",
      icon: <HeartPulse className="w-6 h-6 text-rose-500" />,
      tag: "Healthcare"
    },
    {
      title: "Hostels & PG Networks",
      description: "High-volume contract laundry services for educational hostels and corporate co-living chains. Individual bag tracking with zero cross-contamination.",
      icon: <GraduationCap className="w-6 h-6 text-indigo-500" />,
      tag: "Education & Co-living"
    },
    {
      title: "Restaurants & Cafes",
      description: "Specialized grease and turmeric stain extraction for chef coats, kitchen aprons, fabric napkins, and fine-dining tablecloths. Consistent crisp ironing.",
      icon: <UtensilsCrossed className="w-6 h-6 text-amber-500" />,
      tag: "Food & Beverage"
    },
    {
      title: "Commercial Facilities",
      description: "Reliable batch laundry contract solutions for luxury fitness clubs, wellness spas, corporate parks, and industrial staff uniform networks.",
      icon: <ShieldAlert className="w-6 h-6 text-teal-500" />,
      tag: "Enterprise"
    }
  ];

  return (
    <section id="who-we-serve" className="py-16 md:py-24 relative z-10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-washi-600 uppercase tracking-widest bg-washi-100/70 border border-washi-200/50 px-3.5 py-1.5 rounded-full inline-block mb-4">
            Enterprise Sectors
          </span>
          <h2 className={`font-display font-extrabold text-3xl sm:text-4xl tracking-tight transition-colors duration-500 ${
            theme === 'light' ? 'text-washi-900' : 'text-white'
          }`}>
            Commercial Sectors We Serve
          </h2>
          <p className={`mt-4 font-medium text-base sm:text-lg transition-colors duration-500 ${
            theme === 'light' ? 'text-slate-650' : 'text-slate-350'
          }`}>
            Washiable provides customized contract-based laundry logistics tailored to the strict operational schedules of major Bhubaneswar industries.
          </p>
        </div>

        {/* 5-Column Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {sectors.map((sector, idx) => (
            <div 
              key={idx}
              className={`backdrop-blur-sm p-6 rounded-3xl border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between text-left group relative ${
                theme === 'light' 
                  ? 'bg-white border-slate-200/60 text-slate-800' 
                  : 'bg-slate-900/40 border-slate-800/80 text-slate-100'
              }`}
            >
              <div>
                {/* Visual Icon Header */}
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 border transition-all duration-300 group-hover:scale-110 ${
                  theme === 'light' 
                    ? 'bg-slate-50 border-slate-200' 
                    : 'bg-slate-950/50 border-slate-850'
                }`}>
                  {sector.icon}
                </div>

                {/* Subtag */}
                <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                  {sector.tag}
                </span>

                {/* Title */}
                <h3 className={`font-display font-bold text-lg mb-2.5 transition-colors ${
                  theme === 'light' ? 'text-washi-900 group-hover:text-washi-600' : 'text-white group-hover:text-washi-400'
                }`}>
                  {sector.title}
                </h3>

                {/* Description */}
                <p className={`text-xs leading-relaxed font-semibold transition-colors ${
                  theme === 'light' ? 'text-slate-500 font-medium' : 'text-slate-400'
                }`}>
                  {sector.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WhoWeServe;
