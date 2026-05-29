import React from 'react';
import { Clock, ShieldCheck, Zap, Sparkles, Scale, RefreshCw } from 'lucide-react';

function Testimonials({ theme }) {
  const metrics = [
    {
      title: "Logistics Precision",
      metric: "24-Hour TAT",
      subtext: "Guaranteed SLA Turnaround",
      description: "Our dedicated Bhubaneswar logistics fleets and double-shift plants guarantee complete linen pick, wash, press, and return in 24 hours to keep room check-ins running smoothly.",
      icon: <Clock className="w-8 h-8 text-washi-600" />,
      tag: "Turnaround Time",
      colorClass: "bg-washi-600"
    },
    {
      title: "Batch Accountability",
      metric: "0% Item Loss",
      subtext: "RFID & Batch Tag tracking",
      description: "Every single bag is weighed and audited with digital receipts. We employ advanced RFID tagging and dedicated batch-washing to ensure zero item loss and zero cross-contamination.",
      icon: <RefreshCw className="w-8 h-8 text-cyan-600 animate-spin-slow" />,
      tag: "Logistics Audit",
      colorClass: "bg-cyan-600"
    },
    {
      title: "Fabric Longevity",
      metric: "35% Extended Lifespan",
      subtext: "Enzyme Dosing Technology",
      description: "Using soft-water filtration and computerized chemical dosing with fabric-safe bio-enzymes, Washiable extracts deep stains without degrading thread counts, extending linen lifespans by 35%.",
      icon: <Sparkles className="w-8 h-8 text-indigo-600" />,
      tag: "Quality Control",
      colorClass: "bg-indigo-600"
    }
  ];

  return (
    <section className="py-16 md:py-24 relative z-10 overflow-visible scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <span className="text-xs font-bold text-washi-600 uppercase tracking-widest bg-washi-100/70 border border-washi-200/50 px-3.5 py-1.5 rounded-full inline-block mb-4">
            Operational Audit
          </span>
          <h2 className={`font-display font-extrabold text-3xl sm:text-4xl tracking-tight transition-colors duration-500 ${
            theme === 'light' ? 'text-washi-900' : 'text-white'
          }`}>
            Enterprise Performance Metrics
          </h2>
          <p className={`mt-4 font-medium text-base sm:text-lg transition-colors duration-500 ${
            theme === 'light' ? 'text-slate-600' : 'text-slate-350'
          }`}>
            We measure our success by the stability, cost savings, and operational predictability we bring to your hospitality or healthcare business.
          </p>
        </div>

        {/* Metrics Grid (Preserving the premium overlapping visual design) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-20 gap-x-8 pt-8">
          {metrics.map((item, idx) => (
            <div 
              key={idx} 
              className={`backdrop-blur-sm p-8 rounded-[2rem] border shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 text-center flex flex-col justify-between relative group pt-16 ${
                theme === 'light' 
                  ? 'bg-white border-slate-200/60 text-slate-800' 
                  : 'bg-slate-900/40 border-slate-800/80 text-slate-100'
              }`}
            >
              
              {/* Overlapping Circular Badge Frame */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 select-none z-20">
                <div className={`w-24 h-24 rounded-full border-4 flex items-center justify-center shadow-xl transition-all duration-300 group-hover:scale-110 ${
                  theme === 'light' 
                    ? 'border-white bg-slate-950 shadow-slate-900/10' 
                    : 'border-slate-900 bg-slate-950 shadow-slate-950/40'
                } ${item.colorClass} text-white`}>
                  {item.icon}
                </div>
              </div>

              {/* Central Copy */}
              <div className="relative z-10 space-y-4">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                  {item.tag}
                </span>
                
                <h3 className={`font-display font-extrabold text-2xl mb-1 transition-colors ${
                  theme === 'light' ? 'text-washi-900 group-hover:text-washi-600' : 'text-white group-hover:text-washi-400'
                }`}>
                  {item.metric}
                </h3>
                
                <span className={`block text-xs font-bold uppercase tracking-wider ${
                  theme === 'light' ? 'text-washi-600' : 'text-cyan-400'
                }`}>
                  {item.subtext}
                </span>

                <p className={`text-xs leading-relaxed font-semibold transition-colors mt-4 ${
                  theme === 'light' ? 'text-slate-550' : 'text-slate-400'
                }`}>
                  {item.description}
                </p>
              </div>

              {/* Footer Audit Row */}
              <div className={`pt-6 border-t mt-8 flex items-center justify-center space-x-2 text-[10px] font-bold tracking-wider uppercase ${
                theme === 'light' ? 'border-slate-100 text-slate-400' : 'border-slate-850 text-slate-500'
              }`}>
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>SLA Verified Metric</span>
              </div>

            </div>
          ))}
        </div>

        {/* Coming Soon & B2B Confidentiality Notice */}
        <div className={`mt-20 p-6 rounded-3xl border text-center max-w-4xl mx-auto backdrop-blur-sm ${
          theme === 'light'
            ? 'bg-slate-50/50 border-slate-200/60 text-slate-600'
            : 'bg-slate-900/20 border-slate-800/80 text-slate-350'
        }`}>
          <p className="text-xs leading-relaxed font-medium">
            <span className="font-bold text-washi-500">Notice:</span> Official client audits, case studies, and verified corporate testimonials are **Coming Soon**. 
            Washiable operates under strict B2B non-disclosure agreements to protect the proprietary logistics data of our hospitality and medical clients. 
            Detailed compliance reports are available upon request during sales consultations.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Testimonials;
