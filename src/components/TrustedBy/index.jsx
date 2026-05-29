import { Building2, HeartPulse, GraduationCap, UtensilsCrossed, Sparkles, RefreshCw, Shirt, ArrowRight, MapPin } from 'lucide-react';

function TrustedBy({ theme }) {
  const services = [
    {
      title: "Dry Cleaning",
      subtext: "Eco-Friendly | Expert Stain Removal",
      description: "Custom premium solvents designed to extract grease, food stains, and deep turmeric from banquet clothes, curtains, and high-end guest suits.",
      features: ["Custom Softeners", "Turmeric stain extraction", "Fabric safe"],
      action: "Request Dry Clean Proposal"
    },
    {
      title: "Laundry By Volume",
      subtext: "Wash & Iron | Wash & Fold",
      description: "Our high-volume flat contract-based B2B wash-&-fold or wash-&-iron operations for hotel linens, hostel sheets, and commercial laundry.",
      features: ["Contract-Based Pricing", "RFID Batch Tagging", "Digital Weight Audit"],
      action: "Get Custom B2B Quote"
    },
    {
      title: "Premium Corporate Laundry",
      subtext: "Economical | Personalized B2B Care",
      description: "Dedicated batch processing for medical scrubs, chef coats, uniforms, and corporate linens with hospital-grade sanitization.",
      features: ["90°C Hot Sterilization", "Eco-Certified Chemicals", "Dust-Proof Bundle Pack"],
      action: "Book Corporate Trial"
    }
  ];

  const clients = [
    "Premium Hospitality Partners", "Leading Healthcare Facilities", "Educational Hostel Networks", 
    "Fine-Dining Restaurant Chains", "Corporate Commercial Parks", "Luxury Wellness Spas", 
    "Industrial Uniform Networks", "Institutional PG Hubs", "Multi-Location Enterprise Clients"
  ];

  return (
    <section id="industries" className="py-16 md:py-24 relative z-10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Ticker Row */}
        <div className="mb-20 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
            Trusted by Hospitality, Hostels & Healthcare Brands in Odisha
          </p>
          <div className={`relative w-full overflow-hidden py-4 border rounded-2xl shadow-sm transition-colors duration-500 ${
            theme === 'light' ? 'bg-white/40 border-slate-200/50' : 'bg-slate-900/30 border-slate-800/60'
          }`}>
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-transparent to-transparent z-10 pointer-events-none"></div>

            {/* Marquee Inner */}
            <div className="flex space-x-12 animate-marquee whitespace-nowrap min-w-full">
              {[...clients, ...clients].map((client, idx) => (
                <div key={idx} className={`flex items-center space-x-2 font-semibold text-sm sm:text-base tracking-medium ${
                  theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                }`}>
                  <span className="w-2.5 h-2.5 rounded-full bg-washi-400"></span>
                  <span>{client}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Our Services Section Header (UClean style) */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-washi-600 uppercase tracking-widest bg-washi-100/70 border border-washi-200/50 px-3.5 py-1.5 rounded-full inline-block mb-4">
            Easy Customer Choices
          </span>
          <h2 className={`font-display font-extrabold text-3xl sm:text-4xl tracking-tight transition-colors duration-500 ${
            theme === 'light' ? 'text-washi-900' : 'text-white'
          }`}>
            Our Commercial Services
          </h2>
          <p className={`mt-4 font-medium text-base sm:text-lg transition-colors duration-500 ${
            theme === 'light' ? 'text-slate-600' : 'text-slate-350'
          }`}>
            Choose the exact washing program your business requires. Predictable billing, digitized tracking.
          </p>
        </div>

        {/* Grid cards (UClean service card design combined with Washiable aesthetics) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((item, idx) => (
            <div 
              key={idx} 
              className={`backdrop-blur-sm p-8 rounded-[2rem] border shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between text-left group relative ${
                theme === 'light' 
                  ? 'bg-white border-slate-200/60 text-slate-800' 
                  : 'bg-slate-900/40 border-slate-800/80 text-slate-100'
              }`}
            >
              <div>
                
                {/* Visual Circle laundry icon mockup */}
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-slate-100 flex items-center justify-center border border-slate-200/45 group-hover:border-washi-500/20 transition-all">
                  
                  {/* Decorative swirling grid */}
                  <div className="absolute inset-0 grid-bg opacity-10"></div>
                  
                  {/* Circular laundry symbol frame (UClean screenshot 2 inspired) */}
                  <div className="relative z-10 w-20 h-20 rounded-full bg-washi-600/10 border-2 border-washi-600 flex items-center justify-center shadow-lg shadow-washi-600/5 group-hover:scale-110 transition-all">
                    {idx === 0 ? (
                      <Shirt className="w-8 h-8 text-washi-600" />
                    ) : idx === 1 ? (
                      <RefreshCw className="w-8 h-8 text-cyan-600 animate-spin-slow" />
                    ) : (
                      <Sparkles className="w-8 h-8 text-indigo-600" />
                    )}
                  </div>
                </div>

                {/* Subtext Tag */}
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-1">
                  {item.subtext}
                </span>
                
                {/* Title */}
                <h3 className={`font-display font-extrabold text-2xl mb-3 transition-colors ${
                  theme === 'light' ? 'text-washi-900 group-hover:text-washi-600' : 'text-white group-hover:text-washi-400'
                }`}>
                  {item.title}
                </h3>
                
                {/* Description */}
                <p className={`text-sm leading-relaxed mb-6 font-medium transition-colors ${
                  theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                }`}>
                  {item.description}
                </p>

                {/* Bullet Specifications */}
                <ul className="space-y-2 mb-6">
                  {item.features.map((spec, i) => (
                    <li key={i} className="flex items-center space-x-2 text-xs font-bold text-slate-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-washi-500"></span>
                      <span className="capitalize">{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Link (UClean style Learn More / Proposal) */}
              <div className={`pt-4 border-t mt-auto flex items-center justify-between ${
                theme === 'light' ? 'border-slate-100' : 'border-slate-800'
              }`}>
                <span className="text-xs font-bold text-washi-600 group-hover:underline">
                  {item.action}
                </span>
                <ArrowRight className="w-4 h-4 text-washi-600 group-hover:translate-x-1 transition-transform" />
              </div>

            </div>
          ))}
        </div>

        {/* UClean Screenshot 6 inspired Local Bhubaneswar Neighborhoods serving list */}
        <div className={`mt-20 pt-12 border-t text-center ${
          theme === 'light' ? 'border-slate-150' : 'border-slate-850'
        }`}>
          <h3 className={`font-display font-extrabold text-2xl mb-2 transition-colors ${
            theme === 'light' ? 'text-washi-900' : 'text-white'
          }`}>
            Commercial Regions We Serve in Bhubaneswar
          </h3>
          <p className="text-slate-400 text-xs font-semibold mb-8 uppercase tracking-widest">
            Daily door-to-door B2B logistics fleets operating continuously
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-5 gap-x-4 max-w-5xl mx-auto text-left">
            {[
              "Patia Sector", "Infocity Road", "IRC Village", "Jayadev Vihar",
              "Chandrasekharpur", "Nayapalli Hub", "Saheed Nagar", "Rasulgarh Zone",
              "Cuttack Road", "Janpath Corridor", "KIIT/KISS Area", "Unit-IX Area"
            ].map((loc, idx) => (
              <div key={idx} className="flex items-center space-x-2 text-sm font-semibold select-none group">
                <MapPin className="w-4 h-4 text-emerald-500 shrink-0 group-hover:scale-125 transition-transform" />
                <span className={`transition-colors ${
                  theme === 'light' ? 'text-slate-650 group-hover:text-washi-600' : 'text-slate-350 group-hover:text-washi-400'
                }`}>{loc}</span>
              </div>
            ))}
          </div>
        </div>


      </div>
    </section>
  );
}

export default TrustedBy;
