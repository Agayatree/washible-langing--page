import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Calculator, ShieldAlert, Sparkles } from 'lucide-react';

function BookingPortal({ setView, theme }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    companyName: '',
    businessType: 'Hotel',
    gstin: '',
    laundryVolume: 150, // in kg per day
    frequency: 'Daily',
    city: 'Bhubaneswar',
    address: '',
    pinCode: '',
    contactName: '',
    mobileNumber: '',
    email: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const businessTypes = ['Hotel', 'Hospital', 'Hostel', 'Restaurant', 'Corporate PG', 'Other'];
  const indianCities = ['Bhubaneswar'];

  // Pricing constants (Indian Rupee B2B rates)
  const RATE_PER_KG = 38; // ₹38/kg standard B2B
  const TRADITIONAL_RATE = 52; // ₹52/kg traditional vendor average with hidden losses

  // Calculate estimated costs and savings
  const calculateCosts = () => {
    const dailyVolume = formData.laundryVolume;
    let multiplier = 30; // Monthly
    if (formData.frequency === 'Alternate Days') multiplier = 15;
    if (formData.frequency === 'Bi-weekly') multiplier = 8;

    const monthlyWashiable = dailyVolume * RATE_PER_KG * multiplier;
    const monthlyTraditional = dailyVolume * TRADITIONAL_RATE * multiplier;
    const savings = monthlyTraditional - monthlyWashiable;

    return {
      monthlyWashiable: monthlyWashiable.toLocaleString('en-IN'),
      savings: savings.toLocaleString('en-IN')
    };
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateStep = () => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.companyName.trim()) newErrors.companyName = "Company name is required";
    }
    if (step === 3) {
      if (!formData.address.trim()) newErrors.address = "Pickup address is required";
      if (!formData.pinCode.trim()) {
        newErrors.pinCode = "PIN Code is required";
      } else if (!/^\d{6}$/.test(formData.pinCode)) {
        newErrors.pinCode = "Invalid 6-digit PIN Code";
      }
    }
    if (step === 4) {
      if (!formData.contactName.trim()) newErrors.contactName = "Contact name is required";
      if (!formData.mobileNumber.trim()) {
        newErrors.mobileNumber = "Mobile number is required";
      } else if (!/^[6-9]\d{9}$/.test(formData.mobileNumber)) {
        newErrors.mobileNumber = "Enter a valid 10-digit Indian mobile number";
      }
      if (!formData.email.trim()) {
        newErrors.email = "Email is required";
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = "Enter a valid email address";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep()) {
      // Simulate submission
      setSubmitted(true);
    }
  };

  const { monthlyWashiable, savings } = calculateCosts();

  return (
    <section className="py-8 md:py-16 relative z-10 max-w-4xl mx-auto px-4">
      
      {/* Back button to main page */}
      <button 
        onClick={() => setView('landing')}
        className={`inline-flex items-center space-x-2 transition-colors font-semibold text-sm mb-6 ${
          theme === 'light' ? 'text-slate-500 hover:text-washi-600' : 'text-slate-400 hover:text-washi-400'
        }`}
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Landing Page</span>
      </button>

      {/* Main card panel */}
      {!submitted ? (
        <div className={`rounded-[2.5rem] border shadow-xl overflow-hidden text-left flex flex-col md:flex-row items-stretch min-h-[580px] transition-colors duration-500 ${
          theme === 'light' 
            ? 'bg-white border-slate-200/60 text-slate-800' 
            : 'bg-slate-900/60 border-slate-850 text-slate-200'
        }`}>
          
          {/* Stepper Progress & Estimates sidebar (Left on desktop) */}
          <div className="md:w-80 bg-slate-900 text-white p-8 flex flex-col justify-between relative overflow-hidden">
            {/* Background grids */}
            <div className="absolute inset-0 grid-bg opacity-5 pointer-events-none"></div>
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-washi-500/10 rounded-full blur-[40px] pointer-events-none"></div>

            <div className="relative z-10 space-y-8">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-washi-400 uppercase">Onboarding Portal</span>
                <h3 className="font-display font-extrabold text-2xl mt-1">Book Pickup</h3>
              </div>

              {/* Progress Steps Indicators */}
              <div className="space-y-4">
                {[
                  { num: 1, label: "Company Profile" },
                  { num: 2, label: "Laundry Volume" },
                  { num: 3, label: "Pickup Address" },
                  { num: 4, label: "Contact Details" }
                ].map((s) => (
                  <div key={s.num} className="flex items-center space-x-3.5">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border transition-all duration-300 ${
                      step === s.num
                        ? 'bg-washi-500 border-washi-500 text-white shadow-md shadow-washi-500/25 scale-110'
                        : step > s.num
                        ? 'bg-emerald-500 border-emerald-500 text-white'
                        : 'bg-white/5 border-white/10 text-slate-400'
                    }`}>
                      {step > s.num ? <Check className="w-4 h-4" /> : s.num}
                    </div>
                    <span className={`text-xs font-bold uppercase tracking-wider ${
                      step === s.num ? 'text-white' : 'text-slate-500'
                    }`}>
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Estimator Widget (Step 2 and onwards) */}
            <div className="relative z-10 pt-8 border-t border-white/5 mt-8 space-y-4 text-left">
              <div className="flex items-center space-x-2 text-washi-400">
                <Calculator className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Contract Estimator</span>
              </div>
              
              <div>
                <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Indicative Monthly Investment</span>
                <span className="font-display font-extrabold text-3xl text-white">₹{monthlyWashiable}*</span>
                <span className="block text-[9px] text-slate-500 font-bold leading-none mt-1">Estimated savings of ~₹{savings}/month*</span>
              </div>

              <div className="bg-washi-500/10 border border-washi-500/20 p-3.5 rounded-2xl flex flex-col space-y-2 text-[11px] text-left">
                <div className="flex items-start space-x-2">
                  <Sparkles className="w-4 h-4 text-washi-400 shrink-0 mt-0.5" />
                  <p className="text-slate-300 font-medium leading-normal">
                    *Indicative calculation based on volume tiers. Washiable operates under contract-based customized B2B pricing.
                  </p>
                </div>
                <div className="text-[10px] text-slate-400 border-t border-white/5 pt-1.5 font-semibold leading-normal">
                  Contact sales to receive a binding SLA proposal tailored to your specific linen profiles.
                </div>
              </div>
            </div>

          </div>

          {/* Form Content area (Right on desktop) */}
          <div className={`flex-grow p-8 sm:p-12 flex flex-col justify-between transition-colors duration-500 ${
            theme === 'light' ? 'bg-white' : 'bg-slate-900/10'
          }`}>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* STEP 1: Company Profile */}
              {step === 1 && (
                <div className="space-y-5 animate-fade-in-up">
                  <div>
                    <h4 className={`font-display font-extrabold text-2xl ${
                      theme === 'light' ? 'text-washi-900' : 'text-white'
                    }`}>Let's create your profile</h4>
                    <p className={`text-sm font-medium mt-1 ${
                      theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                    }`}>Introduce your enterprise to get clean commercial terms.</p>
                  </div>

                  <div className="space-y-4 pt-2">
                    {/* Company Name */}
                    <div className="flex flex-col text-left">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Company / Institution Name</label>
                      <input 
                        type="text" 
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleInputChange}
                        placeholder="e.g. Grand Palace Hotel"
                        className={`w-full px-4 py-3.5 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-washi-500/20 transition-all ${
                          theme === 'light' 
                            ? 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white' 
                            : 'bg-slate-950/40 border-slate-800 text-slate-200 focus:bg-slate-950'
                        } ${errors.companyName ? 'border-rose-400' : ''}`}
                      />
                      {errors.companyName && <span className="text-rose-500 text-xs font-bold mt-1.5">{errors.companyName}</span>}
                    </div>

                    {/* Business Type */}
                    <div className="flex flex-col text-left">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Business Sector</label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {businessTypes.map(type => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, businessType: type }))}
                            className={`py-3 px-2 rounded-xl text-xs font-bold text-center border transition-all ${
                              formData.businessType === type
                                ? 'bg-washi-600 text-white border-washi-600 shadow-sm'
                                : theme === 'light'
                                ? 'bg-slate-50 text-slate-600 hover:bg-slate-100 border-slate-200/50'
                                : 'bg-slate-950/30 text-slate-350 hover:bg-slate-950/60 border-slate-800'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* GSTIN */}
                    <div className="flex flex-col text-left">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        GSTIN Number <span className="text-slate-400">(Optional)</span>
                      </label>
                      <input 
                        type="text" 
                        name="gstin"
                        value={formData.gstin}
                        onChange={handleInputChange}
                        placeholder="e.g. 21AAAAA1111A1Z1"
                        maxLength={15}
                        className={`w-full px-4 py-3.5 rounded-xl border text-sm font-semibold tracking-wider uppercase focus:outline-none focus:ring-2 focus:ring-washi-500/20 transition-all ${
                          theme === 'light' 
                            ? 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white' 
                            : 'bg-slate-950/40 border-slate-800 text-slate-100 focus:bg-slate-950'
                        }`}
                      />
                      <span className="text-[10px] text-slate-400 font-bold mt-1.5 leading-normal">
                        Provide GSTIN during trials to get tax-deductible GST billing later.
                      </span>
                    </div>

                  </div>
                </div>
              )}

              {/* STEP 2: Laundry Volume & Live Cost Estimate */}
              {step === 2 && (
                <div className="space-y-5 animate-fade-in-up">
                  <div>
                    <h4 className={`font-display font-extrabold text-2xl ${
                      theme === 'light' ? 'text-washi-900' : 'text-white'
                    }`}>Laundry Volume</h4>
                    <p className={`text-sm font-medium mt-1 ${
                      theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                    }`}>Estimate your daily volume to locks in custom automated pricing tiers.</p>
                  </div>

                  <div className="space-y-6 pt-2">
                    
                    {/* Volume Slider */}
                    <div className="flex flex-col text-left">
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Estimated Volume (kg per day)</label>
                        <span className={`border px-3 py-1 rounded-lg text-sm font-extrabold ${
                          theme === 'light'
                            ? 'bg-washi-50 text-washi-600 border-washi-200/50'
                            : 'bg-washi-950/50 text-washi-400 border-washi-800/80'
                        }`}>
                          {formData.laundryVolume} kg/day
                        </span>
                      </div>
                      
                      <input 
                        type="range" 
                        name="laundryVolume"
                        min="30"
                        max="1000"
                        step="10"
                        value={formData.laundryVolume}
                        onChange={handleInputChange}
                        className={`w-full h-2 rounded-lg appearance-none cursor-pointer accent-washi-600 focus:outline-none py-3 ${
                          theme === 'light' ? 'bg-slate-100' : 'bg-slate-800'
                        }`}
                      />
                      
                      <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1.5">
                        <span>30 kg (Small Hostel/Cafe)</span>
                        <span>1000 kg+ (Mega Hotel/Chain)</span>
                      </div>
                    </div>

                    {/* Frequency */}
                    <div className="flex flex-col text-left">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5">Preferred Pickup Frequency</label>
                      <div className="grid grid-cols-3 gap-2.5">
                        {['Daily', 'Alternate Days', 'Bi-weekly'].map(freq => (
                          <button
                            key={freq}
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, frequency: freq }))}
                            className={`py-3.5 px-2.5 rounded-xl text-xs font-bold text-center border transition-all ${
                              formData.frequency === freq
                                ? 'bg-washi-600 text-white border-washi-600 shadow-sm'
                                : theme === 'light'
                                ? 'bg-slate-50 text-slate-600 hover:bg-slate-100 border-slate-200/50'
                                : 'bg-slate-950/30 text-slate-350 hover:bg-slate-950/60 border-slate-850'
                            }`}
                          >
                            {freq}
                          </button>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* STEP 3: Location Details */}
              {step === 3 && (
                <div className="space-y-5 animate-fade-in-up">
                  <div>
                    <h4 className={`font-display font-extrabold text-2xl ${
                      theme === 'light' ? 'text-washi-900' : 'text-white'
                    }`}>Pickup Location</h4>
                    <p className={`text-sm font-medium mt-1 ${
                      theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                    }`}>Specify your commercial facility coordinate details.</p>
                  </div>

                  <div className="space-y-4 pt-2">
                    
                    {/* Active City Dropdown */}
                    <div className="flex flex-col text-left">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Commercial City Hub</label>
                      <select
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3.5 rounded-xl border text-sm font-bold focus:outline-none focus:ring-2 focus:ring-washi-500/20 ${
                          theme === 'light' 
                            ? 'bg-slate-50 border-slate-200 text-slate-800' 
                            : 'bg-slate-950/40 border-slate-850 text-slate-100'
                        }`}
                      >
                        {indianCities.map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    {/* Address Textarea */}
                    <div className="flex flex-col text-left">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Complete Pickup Address</label>
                      <textarea 
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="e.g. Plot No. 124, Sector 5, Infocity Road, Patia"
                        rows={3}
                        className={`w-full px-4 py-3.5 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-washi-500/20 transition-all ${
                          theme === 'light' 
                            ? 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white' 
                            : 'bg-slate-950/40 border-slate-850 text-slate-200 focus:bg-slate-950'
                        } ${errors.address ? 'border-rose-400' : ''}`}
                      />
                      {errors.address && <span className="text-rose-500 text-xs font-bold mt-1.5">{errors.address}</span>}
                    </div>

                    {/* PIN Code */}
                    <div className="flex flex-col text-left">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">6-Digit PIN Code</label>
                      <input 
                        type="text" 
                        name="pinCode"
                        value={formData.pinCode}
                        onChange={handleInputChange}
                        placeholder="e.g. 751024"
                        maxLength={6}
                        className={`w-full px-4 py-3.5 rounded-xl border text-sm font-bold focus:outline-none focus:ring-2 focus:ring-washi-500/20 transition-all ${
                          theme === 'light' 
                            ? 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white' 
                            : 'bg-slate-950/40 border-slate-850 text-slate-200 focus:bg-slate-950'
                        } ${errors.pinCode ? 'border-rose-400' : ''}`}
                      />
                      {errors.pinCode && <span className="text-rose-500 text-xs font-bold mt-1.5">{errors.pinCode}</span>}
                    </div>

                  </div>
                </div>
              )}

              {/* STEP 4: Contact details */}
              {step === 4 && (
                <div className="space-y-5 animate-fade-in-up">
                  <div>
                    <h4 className={`font-display font-extrabold text-2xl ${
                      theme === 'light' ? 'text-washi-900' : 'text-white'
                    }`}>Contact Details</h4>
                    <p className={`text-sm font-medium mt-1 ${
                      theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                    }`}>Specify contact routes for scheduling pickups.</p>
                  </div>

                  <div className="space-y-4 pt-2">
                    
                    {/* Contact Name */}
                    <div className="flex flex-col text-left">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Account Manager Name</label>
                      <input 
                        type="text" 
                        name="contactName"
                        value={formData.contactName}
                        onChange={handleInputChange}
                        placeholder="e.g. Rahul Sharma"
                        className={`w-full px-4 py-3.5 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-washi-500/20 transition-all ${
                          theme === 'light' 
                            ? 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white' 
                            : 'bg-slate-950/40 border-slate-850 text-slate-200 focus:bg-slate-950'
                        } ${errors.contactName ? 'border-rose-400' : ''}`}
                      />
                      {errors.contactName && <span className="text-rose-500 text-xs font-bold mt-1.5">{errors.contactName}</span>}
                    </div>

                    {/* Mobile Number */}
                    <div className="flex flex-col text-left">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Contact Mobile Number</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm select-none">+91</span>
                        <input 
                          type="text" 
                          name="mobileNumber"
                          value={formData.mobileNumber}
                          onChange={handleInputChange}
                          placeholder="9876543210"
                          maxLength={10}
                          className={`w-full pl-14 pr-4 py-3.5 rounded-xl border text-sm font-bold tracking-wider focus:outline-none focus:ring-2 focus:ring-washi-500/20 transition-all ${
                            theme === 'light' 
                              ? 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white' 
                              : 'bg-slate-950/40 border-slate-850 text-slate-200 focus:bg-slate-950'
                          } ${errors.mobileNumber ? 'border-rose-400' : ''}`}
                        />
                      </div>
                      {errors.mobileNumber && <span className="text-rose-500 text-xs font-bold mt-1.5">{errors.mobileNumber}</span>}
                    </div>

                    {/* Corporate Email */}
                    <div className="flex flex-col text-left">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Corporate Email Address</label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. procurement@grandpalace.com"
                        className={`w-full px-4 py-3.5 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-washi-500/20 transition-all ${
                          theme === 'light' 
                            ? 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white' 
                            : 'bg-slate-950/40 border-slate-850 text-slate-200 focus:bg-slate-950'
                        } ${errors.email ? 'border-rose-400' : ''}`}
                      />
                      {errors.email && <span className="text-rose-500 text-xs font-bold mt-1.5">{errors.email}</span>}
                    </div>

                  </div>
                </div>
              )}

            </form>

            {/* Stepper Buttons footer */}
            <div className={`flex items-center justify-between border-t pt-6 mt-8 ${
              theme === 'light' ? 'border-slate-100' : 'border-slate-850'
            }`}>
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handlePrev}
                  className={`px-6 py-3 rounded-xl border font-bold text-sm active:scale-95 transition-all duration-200 ${
                    theme === 'light'
                      ? 'border-slate-300 text-slate-600 hover:border-slate-400 bg-white'
                      : 'border-slate-800 text-slate-300 hover:border-slate-700 bg-slate-950/40'
                  }`}
                >
                  Previous Step
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setView('landing')}
                  className={`px-6 py-3 rounded-xl border font-bold text-sm active:scale-95 transition-all duration-200 ${
                    theme === 'light'
                      ? 'border-slate-200 text-slate-500 hover:border-slate-300 bg-white'
                      : 'border-slate-800 text-slate-450 hover:border-slate-700 bg-slate-950/40'
                  }`}
                >
                  Cancel
                </button>
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="bg-washi-600 hover:bg-washi-700 text-white font-bold px-7 py-3 rounded-xl shadow-md shadow-washi-600/10 active:scale-95 transition-all flex items-center space-x-1.5 text-sm"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-7 py-3.5 rounded-xl shadow-md shadow-emerald-600/10 active:scale-95 transition-all flex items-center space-x-1.5 text-sm"
                >
                  <span>Schedule Trial Pickup</span>
                  <Check className="w-4 h-4" />
                </button>
              )}
            </div>

          </div>

        </div>
      ) : (
        /* SUCCESS CONFIRMATION PAGE */
        <div className={`rounded-[2.5rem] border shadow-xl p-8 sm:p-12 md:p-16 text-center max-w-2xl mx-auto space-y-6 animate-fade-in-up transition-colors duration-500 ${
          theme === 'light'
            ? 'bg-white border-slate-200/60 text-slate-800'
            : 'bg-[#0b0f19]/90 border-slate-850 text-slate-250'
        }`}>
          
          <div className="bg-emerald-50 p-4 rounded-full w-20 h-20 flex items-center justify-center text-emerald-600 mx-auto border border-emerald-100 shadow-inner animate-pulse">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h3 className={`font-display font-extrabold text-3xl ${
              theme === 'light' ? 'text-washi-900' : 'text-white'
            }`}>Pickup Trial Scheduled!</h3>
            <p className={`text-base font-semibold ${
              theme === 'light' ? 'text-slate-500' : 'text-slate-400'
            }`}>
              Thank you for trusting Washiable. Your commercial account request is confirmed.
            </p>
          </div>

          {/* Details list */}
          <div className={`p-6 rounded-3xl border text-left space-y-3.5 text-sm font-medium ${
            theme === 'light'
              ? 'bg-slate-50 border-slate-200/50 text-slate-800'
              : 'bg-slate-950/40 border-slate-850 text-slate-300'
          }`}>
            <div className={`flex justify-between border-b pb-2.5 ${theme === 'light' ? 'border-slate-200/50' : 'border-slate-800'}`}>
              <span className="text-slate-400">Client:</span>
              <span className={`font-bold ${theme === 'light' ? 'text-slate-800' : 'text-white'}`}>{formData.companyName} ({formData.businessType})</span>
            </div>
            <div className={`flex justify-between border-b pb-2.5 ${theme === 'light' ? 'border-slate-200/50' : 'border-slate-800'}`}>
              <span className="text-slate-400">Hub City:</span>
              <span className={`font-bold ${theme === 'light' ? 'text-slate-800' : 'text-white'}`}>{formData.city}</span>
            </div>
            <div className={`flex justify-between border-b pb-2.5 ${theme === 'light' ? 'border-slate-200/50' : 'border-slate-800'}`}>
              <span className="text-slate-400">Trial Weight Volume:</span>
              <span className={`font-bold ${theme === 'light' ? 'text-slate-800' : 'text-white'}`}>{formData.laundryVolume} kg / {formData.frequency}</span>
            </div>
            <div className="flex justify-between pb-1">
              <span className="text-slate-400">Contact Route:</span>
              <span className="font-bold text-washi-600">+91 {formData.mobileNumber}</span>
            </div>
          </div>

          <div className={`p-4 rounded-2xl flex items-start space-x-3 text-left border ${
            theme === 'light'
              ? 'bg-amber-50/70 border-amber-200/50 text-slate-600'
              : 'bg-amber-950/15 border-amber-900/30 text-slate-350'
          }`}>
            <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <span className={`block font-bold text-xs uppercase tracking-wider mb-0.5 ${
                theme === 'light' ? 'text-amber-800' : 'text-amber-400'
              }`}>What Happens Next?</span>
              <p className="text-xs leading-normal">
                Our Commercial Accounts Manager is checking truck route slots in <span className="font-bold">{formData.city}</span>. We will call or WhatsApp you at +91 {formData.mobileNumber} within <span className="font-bold">2 hours</span> to confirm.
              </p>
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-3">
            <button
              onClick={() => {
                setSubmitted(false);
                setStep(1);
                setFormData({
                  companyName: '',
                  businessType: 'Hotel',
                  gstin: '',
                  laundryVolume: 150,
                  frequency: 'Daily',
                  city: 'Bhubaneswar',
                  address: '',
                  pinCode: '',
                  contactName: '',
                  mobileNumber: '',
                  email: ''
                });
              }}
              className={`px-6 py-3.5 rounded-xl border font-bold text-sm w-full sm:w-auto active:scale-95 transition-all duration-200 ${
                theme === 'light'
                  ? 'border-slate-200 text-slate-600 hover:border-slate-300 bg-white'
                  : 'border-slate-800 text-slate-300 hover:border-slate-700 bg-slate-900'
              }`}
            >
              Book Another Account
            </button>
            <button
              onClick={() => setView('landing')}
              className="bg-washi-600 hover:bg-washi-700 text-white font-bold px-8 py-3.5 rounded-xl shadow-md shadow-washi-600/10 active:scale-95 transition-all w-full sm:w-auto text-sm"
            >
              Back to Home
            </button>
          </div>

        </div>
      )}

    </section>
  );
}

export default BookingPortal;
