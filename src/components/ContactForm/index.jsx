import React, { useState } from 'react';
import { Send, Phone, Mail, Building, MapPin, CheckCircle } from 'lucide-react';

function ContactForm({ theme }) {
  const [formData, setFormData] = useState({
    name: '',
    companyName: '',
    businessType: 'Hotel',
    monthlyVolume: '500 - 2,000 kg',
    email: '',
    phone: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const businessTypes = ['Hotel', 'Hospital', 'Hostel', 'Restaurant', 'Commercial Facility', 'Other'];
  const volumeTiers = ['< 500 kg', '500 - 2,000 kg', '2,000 - 5,000 kg', '5,000+ kg'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.companyName.trim()) newErrors.companyName = "Company name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit Indian phone number";
    }
    if (!formData.message.trim()) newErrors.message = "Requirements description is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Simulate API submit
      setSuccess(true);
      setFormData({
        name: '',
        companyName: '',
        businessType: 'Hotel',
        monthlyVolume: '500 - 2,000 kg',
        email: '',
        phone: '',
        message: ''
      });
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 relative z-10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className={`rounded-[2.5rem] border shadow-xl overflow-hidden flex flex-col lg:flex-row items-stretch transition-colors duration-500 ${
          theme === 'light' 
            ? 'bg-white border-slate-200/60 text-slate-800' 
            : 'bg-slate-900/60 border-slate-850 text-slate-200 shadow-2xl'
        }`}>
          
          {/* Contact Details Pane (Left on desktop) */}
          <div className="lg:w-[420px] bg-washi-900 text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden text-left">
            <div className="absolute inset-0 grid-bg opacity-5 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-washi-600/20 rounded-full blur-[60px] pointer-events-none"></div>

            <div className="relative z-10 space-y-8">
              <div>
                <span className="text-xs font-bold text-washi-400 uppercase tracking-widest">Connect with Us</span>
                <h3 className="font-display font-extrabold text-3xl mt-2 leading-tight">Get a Custom B2B Quote</h3>
                <p className="text-slate-400 text-sm font-medium mt-3 leading-relaxed">
                  Have unique laundry volumes, custom logistics constraints, or need dedicated delivery schedules in Bhubaneswar? Speak directly to our enterprise partnerships team.
                </p>
              </div>

              {/* Direct Info */}
              <div className="space-y-6 pt-4 text-sm font-semibold">
                
                <div className="flex items-start space-x-4">
                  <div className="bg-white/5 p-2 rounded-xl text-washi-400 border border-white/5 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400 uppercase tracking-wider font-bold">Call / WhatsApp Support</span>
                    <span className="text-base font-extrabold block mt-0.5 text-white">+91 98330 12345</span>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-white/5 p-2 rounded-xl text-washi-400 border border-white/5 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400 uppercase tracking-wider font-bold">Corporate Sales Email</span>
                    <span className="text-base font-extrabold block mt-0.5 text-white">partnerships@washiable.in</span>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-white/5 p-2 rounded-xl text-washi-400 border border-white/5 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400 uppercase tracking-wider font-bold">Bhubaneswar Plant & Office</span>
                    <span className="text-xs font-medium block mt-1 text-slate-300 leading-normal">
                      Level 2, DLF Cybercity, Patia, Bhubaneswar, Odisha 751024
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* SLA Note */}
            <div className="relative z-10 pt-8 border-t border-white/5 mt-8 text-xs text-slate-400 leading-relaxed">
              We process custom commercial laundry requests under strict non-disclosure agreements. Your operational and logistics data is kept completely secure.
            </div>

          </div>

          {/* Form Pane (Right on desktop) */}
          <div className={`flex-grow p-8 sm:p-12 text-left flex flex-col justify-center transition-colors duration-500 ${
            theme === 'light' ? 'bg-white' : 'bg-slate-900/10'
          }`}>
            
            {success ? (
              <div className="space-y-6 max-w-md mx-auto text-center py-12 animate-fade-in-up">
                <div className="bg-emerald-50 p-4 rounded-full w-20 h-20 flex items-center justify-center text-emerald-600 mx-auto border border-emerald-100 shadow-inner animate-pulse">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h4 className="font-display font-extrabold text-2xl">Proposal Request Received!</h4>
                  <p className="text-slate-500 text-sm font-semibold">
                    Our Commercial Accounts Director will review your B2B requirements and get back to you within 3 business hours.
                  </p>
                </div>
                <button
                  onClick={() => setSuccess(false)}
                  className="bg-washi-600 hover:bg-washi-700 text-white font-bold px-8 py-3 rounded-xl active:scale-95 transition-all text-sm shadow-md"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h4 className="font-display font-extrabold text-2xl">Request a Consultation</h4>
                  <p className={`text-sm font-medium mt-1 ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>Submit your facility details to speak with our sales procurement managers.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="flex flex-col">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Anand Iyer"
                      className={`w-full px-4 py-3.5 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-washi-500/20 transition-all ${
                        theme === 'light' 
                          ? 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white' 
                          : 'bg-slate-950/40 border-slate-800 text-slate-205 focus:bg-slate-950'
                      } ${errors.name ? 'border-rose-400' : ''}`}
                    />
                    {errors.name && <span className="text-rose-500 text-xs font-bold mt-1">{errors.name}</span>}
                  </div>

                  {/* Company Name */}
                  <div className="flex flex-col">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Company / Enterprise Name</label>
                    <input 
                      type="text" 
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      placeholder="e.g. Grand Palace Hotel"
                      className={`w-full px-4 py-3.5 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-washi-500/20 transition-all ${
                        theme === 'light' 
                          ? 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white' 
                          : 'bg-slate-950/40 border-slate-800 text-slate-205 focus:bg-slate-950'
                      } ${errors.companyName ? 'border-rose-400' : ''}`}
                    />
                    {errors.companyName && <span className="text-rose-500 text-xs font-bold mt-1">{errors.companyName}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Business Type Selector */}
                  <div className="flex flex-col">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Business Type</label>
                    <select
                      name="businessType"
                      value={formData.businessType}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3.5 rounded-xl border text-sm font-bold focus:outline-none focus:ring-2 focus:ring-washi-500/20 ${
                        theme === 'light' 
                          ? 'bg-slate-50 border-slate-200 text-slate-800' 
                          : 'bg-slate-950/40 border-slate-850 text-slate-100'
                      }`}
                    >
                      {businessTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  {/* Monthly Volume Selector */}
                  <div className="flex flex-col">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Monthly Laundry Volume</label>
                    <select
                      name="monthlyVolume"
                      value={formData.monthlyVolume}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3.5 rounded-xl border text-sm font-bold focus:outline-none focus:ring-2 focus:ring-washi-500/20 ${
                        theme === 'light' 
                          ? 'bg-slate-50 border-slate-200 text-slate-800' 
                          : 'bg-slate-950/40 border-slate-850 text-slate-100'
                      }`}
                    >
                      {volumeTiers.map(tier => (
                        <option key={tier} value={tier}>{tier}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div className="flex flex-col">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Corporate Email</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. procurement@grandpalace.com"
                      className={`w-full px-4 py-3.5 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-washi-500/20 transition-all ${
                        theme === 'light' 
                          ? 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white' 
                          : 'bg-slate-950/40 border-slate-800 text-slate-205 focus:bg-slate-950'
                      } ${errors.email ? 'border-rose-400' : ''}`}
                    />
                    {errors.email && <span className="text-rose-500 text-xs font-bold mt-1">{errors.email}</span>}
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Phone Number</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm select-none">+91</span>
                      <input 
                        type="text" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="99201XXXXX"
                        maxLength={10}
                        className={`w-full pl-14 pr-4 py-3.5 rounded-xl border text-sm font-bold tracking-wider focus:outline-none focus:ring-2 focus:ring-washi-500/20 transition-all ${
                          theme === 'light' 
                            ? 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white' 
                            : 'bg-slate-950/40 border-slate-800 text-slate-205 focus:bg-slate-950'
                        } ${errors.phone ? 'border-rose-400' : ''}`}
                      />
                    </div>
                    {errors.phone && <span className="text-rose-500 text-xs font-bold mt-1">{errors.phone}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {/* Message */}
                  <div className="flex flex-col">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Linen Specifications & SLA Requirements</label>
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="e.g. We require daily pickup of 300 Double Bed Sheets and 600 Bath Towels. Do you provide RFID chip tracking and custom billing splits?"
                      rows={4}
                      className={`w-full px-4 py-3.5 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-washi-500/20 transition-all ${
                        theme === 'light' 
                          ? 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white' 
                          : 'bg-slate-950/40 border-slate-800 text-slate-205 focus:bg-slate-950'
                      } ${errors.message ? 'border-rose-400' : ''}`}
                    />
                    {errors.message && <span className="text-rose-500 text-xs font-bold mt-1">{errors.message}</span>}
                  </div>
                </div>

                <button 
                  type="submit"
                  className="bg-washi-900 hover:bg-slate-850 text-white font-bold w-full py-4 rounded-xl shadow-lg hover:shadow-xl active:scale-[0.98] transition-all flex items-center justify-center space-x-2 text-sm mt-2"
                >
                  <span>Submit SLA Proposal Request</span>
                  <Send className="w-4 h-4" />
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}

export default ContactForm;
