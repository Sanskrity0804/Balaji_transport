import React, { useState } from 'react';
import { ShieldCheck, MapPin, Phone, Mail, AlertTriangle } from 'lucide-react';
import rightLogo from '../assets/images/right-logo.jpeg';
import EmailClientModal from './EmailClientModal';
import { getCachedAdminCredentials } from '../lib/adminAuth';

interface FooterProps {
  setCurrentPage: (page: 'home' | 'about' | 'services' | 'customer-service' | 'admin') => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (page: 'home' | 'about' | 'services' | 'customer-service' | 'admin') => {
    setCurrentPage(page);
    scrollToTop();
  };

  return (
    <footer className="bg-[#1E3A8A] text-[#F8FAFC] border-t border-zinc-800 pt-16 pb-12 relative overflow-hidden font-sans">
      {/* Background visual detail */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#F97316]/5 rounded-full blur-3xl pointer-events-none select-none opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Column 1: Company Profile Logo */}
          <div className="md:col-span-4 space-y-4">
            <div 
              className="flex items-center cursor-pointer" 
              onClick={() => handleNav('home')}
            >
              <div className="bg-[#F97316] p-1 rounded-xl shadow-xs border border-white/10 flex items-center justify-center">
                <img 
                  src={rightLogo} 
                  alt="Balaji Transport Logo" 
                  className="h-10 w-10 object-contain bg-[#F97316] rounded-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <p className="text-xs text-zinc-300 font-medium leading-relaxed max-w-sm">
              An ISO certified national logistics operator and household moving partner. We prioritize security, direct transit options, and transparent pricing structures without intermediate agencies.
            </p>
            <div className="bg-amber-500/10 border border-amber-500/25 rounded-xl p-3.5 flex gap-2.5 max-w-sm">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <p className="text-[10px] sm:text-[11px] text-amber-200 leading-relaxed font-medium">
                <strong>FRAUD PREVENTION:</strong> We strictly do not coordinate via unregistered brokers. Only confirm booking through our single direct line: <strong>+91 93555 48597</strong>.
              </p>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs uppercase font-extrabold text-[#F97316] tracking-wider">
              Corporate Pages
            </h4>
            <div className="flex flex-col gap-3 text-xs font-bold text-zinc-300">
              <button 
                onClick={() => handleNav('home')}
                className="text-left hover:text-[#F97316] transition-colors cursor-pointer capitalize"
              >
                Home Terminal
              </button>
              <button 
                onClick={() => handleNav('about')}
                className="text-left hover:text-[#F97316] transition-colors cursor-pointer"
              >
                About Us (Profile)
              </button>
              <button 
                onClick={() => handleNav('services')}
                className="text-left hover:text-[#F97316] transition-colors cursor-pointer"
              >
                Service Catalog (24 Lanes)
              </button>
              <button 
                onClick={() => handleNav('customer-service')}
                className="text-left hover:text-[#F97316] transition-colors cursor-pointer"
              >
                Customer Service & Booking
              </button>
            </div>
          </div>

          {/* Column 3: Contact details snapshot */}
          <div className="md:col-span-5 space-y-4">
            <h4 className="text-xs uppercase font-extrabold text-[#F97316] tracking-wider">
              Registered Head Office
            </h4>
            <div className="space-y-3.5 text-xs font-medium text-zinc-350">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  43, Sunshine Complex, Meena Market, Opp. Metro Pillar No. 109, Dilshad Garden, Delhi - 110095
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F97316] shrink-0" />
                <span>Hotline Support: +91 93555 48597</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F97316] shrink-0" />
                <span>Official Mail: <button onClick={(e) => { e.preventDefault(); setEmailModalOpen(true); }} className="hover:underline hover:text-white transition-colors cursor-pointer text-left font-semibold">info@balajitransportcompany.in</button></span>
              </div>
              <div className="flex items-center gap-1.5 pt-2 font-sans">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#F97316] bg-[#F97316]/10 px-2 py-0.5 rounded border border-[#F97316]/35 inline-block">
                  ✓ Verified GST & Registration Stats Inside
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="pt-8 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-bold text-[#F8FAFC]/55">
          <p className="font-medium text-zinc-500">
            © 2026 Balaji Transport Company. Registered Domestic Motor Carrier. All Rights Reserved.
          </p>
          <div className="flex gap-4 items-center">
            <span className="hover:underline text-rose-400/80">Anti-Fraud Protection Protocol</span>
            <span>•</span>
            <span className="text-zinc-500 hover:text-white transition-colors cursor-pointer" onClick={scrollToTop}>
              Return to Top ↑
            </span>
          </div>
        </div>

      </div>
      <EmailClientModal 
        isOpen={emailModalOpen} 
        onClose={() => setEmailModalOpen(false)} 
        email={getCachedAdminCredentials().email}
      />
    </footer>
  );
}
