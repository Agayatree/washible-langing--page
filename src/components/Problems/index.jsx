import React, { useState } from 'react';
import { AlertCircle, CheckCircle, Clock, ShieldAlert, BadgeAlert, Award, FileSpreadsheet, RefreshCw } from 'lucide-react';

function Problems() {
  const [activeTab, setActiveTab] = useState('delays');

  const comparisons = {
    delays: {
      problemTitle: "Constant Delays",
      problemDesc: "Linen stays trapped for 4-5 days. Housekeeping gets stalled, rooms cannot be checked-in, and guest ratings plummet.",
      solutionTitle: "Strict 24-Hour TAT",
      solutionDesc: "We run specialized double shifts and logistics vehicles dedicated to your account. On-time delivery isn't an option, it's our SLA guarantee.",
      icon: <Clock className="w-6 h-6" />
    },
    quality: {
      problemTitle: "Inconsistent Wash Quality",
      problemDesc: "Turmeric stains remain, linens get a dull yellow tint, and harsh, unmetered chemicals burn fabric threads, decreasing linen lifespan by 40%.",
      solutionTitle: "Premium Automated Dosage",
      solutionDesc: "We use smart chemical dosing pumps, soft-water filters, and fabric-safe enzyme detergents that extract stains while maintaining thread count and color brightness.",
      icon: <Award className="w-6 h-6" />
    },
    vendors: {
      problemTitle: "Unreliable & Ghosting Vendors",
      problemDesc: "Local dhobis don't pick up on rainy days, items get lost without accountability, and invoicing is manually scribbled on carbon copies.",
      solutionTitle: "Fully Digitized Dashboard",
      solutionDesc: "Every bag is weighed-in with digital receipts. Linens are RFID-tagged or batch-tracked. Download automatic digital invoices and track deliveries in real-time.",
      icon: <FileSpreadsheet className="w-6 h-6" />
    }
  };

  return (
    <section id="problems" className="py-16 md:py-24 bg-slate-900 text-white relative z-10 rounded-[3rem] mx-4 my-8 overflow-hidden shadow-2xl scroll-mt-24">
      {/* Decorative blurred accents */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-washi-600/30 rounded-full blur-[80px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-700/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-washi-400 uppercase tracking-widest bg-washi-500/10 border border-washi-500/20 px-3.5 py-1.5 rounded-full inline-block mb-4">
            Solving Core Inefficiencies
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
            Traditional B2B Laundry is Broken
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            Commercial operations require timing and predictability. Standard vendors fail under pressure. Here is how we bridge the gap.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex justify-center space-x-2 sm:space-x-4 mb-12 overflow-x-auto pb-2 no-scrollbar">
          {Object.keys(comparisons).map((key) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`px-5 py-3 rounded-2xl font-bold text-sm tracking-wide transition-all duration-200 whitespace-nowrap flex items-center space-x-2.5 ${
                activeTab === key
                  ? 'bg-washi-600 text-white shadow-lg shadow-washi-600/20'
                  : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {comparisons[key].icon}
              <span className="capitalize">{key === 'vendors' ? 'Unreliable Vendors' : key === 'quality' ? 'Poor Quality' : 'Delays'}</span>
            </button>
          ))}
        </div>

        {/* Comparative Split Box */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Left: The Old Way (Problem) */}
          <div className="bg-slate-950/60 border border-white/5 p-8 rounded-[2rem] flex flex-col justify-between text-left group hover:border-red-500/25 transition-colors duration-300">
            <div>
              <div className="inline-flex items-center space-x-2 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[10px] font-bold tracking-wider px-3 py-1 rounded-full mb-6 uppercase">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>The Headache: Traditional Vendors</span>
              </div>
              <h3 className="font-display font-extrabold text-2xl mb-4 text-white">
                {comparisons[activeTab].problemTitle}
              </h3>
              <p className="text-slate-400 text-base font-medium leading-relaxed">
                {comparisons[activeTab].problemDesc}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex items-center space-x-3 text-rose-400">
              <BadgeAlert className="w-5 h-5 shrink-0" />
              <span className="text-xs font-bold uppercase tracking-wider">Causes operational delays and unhappy clients</span>
            </div>
          </div>

          {/* Right: The New Way (Washiable Solution) */}
          <div className="bg-gradient-to-br from-washi-600 to-indigo-800 border border-washi-500/25 p-8 rounded-[2rem] flex flex-col justify-between text-left group shadow-xl shadow-washi-600/10 hover:shadow-washi-600/20 transition-all duration-300">
            <div>
              <div className="inline-flex items-center space-x-2 bg-white/10 border border-white/15 text-cyan-300 text-[10px] font-bold tracking-wider px-3 py-1 rounded-full mb-6 uppercase">
                <CheckCircle className="w-3.5 h-3.5 text-cyan-300" />
                <span>The Standard: Washiable Network</span>
              </div>
              <h3 className="font-display font-extrabold text-2xl mb-4 text-white">
                {comparisons[activeTab].solutionTitle}
              </h3>
              <p className="text-white/80 text-base font-medium leading-relaxed">
                {comparisons[activeTab].solutionDesc}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center space-x-3 text-cyan-300">
              <RefreshCw className="w-5 h-5 shrink-0 animate-spin-slow" />
              <span className="text-xs font-bold uppercase tracking-wider">Smooth, seamless, guaranteed automated operations</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Problems;
