import React, { useState, useRef, useEffect } from 'react';
import { Phone, ShieldAlert, CheckCircle, User, LogOut, ChevronDown, Flame, Menu, X } from 'lucide-react';
import rightLogo from '../assets/images/right-logo.jpeg';
import { UserSession } from './LoginModal';

// Genuine, fully accurate brand logo SVGs in their official colors
const RealFacebookLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={`${className} transition-transform hover:scale-115`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="12" fill="#1877F2" />
    <path d="M14 12h-2v7h-3v-7H8V9.5h1V8c0-2 1-3 3-3h2v2.5h-1.5c-.8 0-1 .2-1 1v1H14L14 12z" fill="#FFFFFF" />
  </svg>
);

const RealInstagramLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={`${className} transition-transform hover:scale-115`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="ig-grad-navbar" cx="30%" cy="107%" r="130%" fx="30%" fy="107%">
        <stop offset="0.0" stopColor="#FED576" />
        <stop offset="0.25" stopColor="#F47D34" />
        <stop offset="0.5" stopColor="#E03767" />
        <stop offset="0.75" stopColor="#B42D8E" />
        <stop offset="1.0" stopColor="#6C3BAC" />
      </radialGradient>
    </defs>
    <rect width="24" height="24" rx="6.5" fill="url(#ig-grad-navbar)" />
    <rect x="5.5" y="5.5" width="13" height="13" rx="3.5" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
    <circle cx="12" cy="12" r="2.75" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
    <circle cx="15.75" cy="8.25" r="0.75" fill="#FFFFFF" />
  </svg>
);

const RealTwitterLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={`${className} transition-transform hover:scale-115`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Real X Logo representing the modern branding */}
    <rect width="24" height="24" rx="5.5" fill="#000000" />
    <path d="M16.5 6h1.5l-3.3 3.8L18 18h-3l-2.3-3.1L10 18H8.5l3.5-4L8.5 6h3l2.1 2.8L16.5 6zm-.5 10.8h.8L11.3 7.2h-.9L16 16.8z" fill="#FFFFFF" />
  </svg>
);

const RealWhatsAppLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={`${className} transition-transform hover:scale-115`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="12" fill="#25D366" />
    <path fillRule="evenodd" clipRule="evenodd" d="M12.011 4.791c-3.791 0-6.877 3.085-6.877 6.877 0 1.309.369 2.533 1.002 3.582L5.19 20h4.869c1.011.587 2.181.925 3.432.925 3.791 0 6.877-3.085 6.877-6.877 0-3.792-3.086-6.878-6.877-6.878zm3.266 9.2c-.156.44-.768.818-1.252.907-.333.061-.764.111-2.203-.489-1.843-.768-3.03-2.646-3.123-2.77-.091-.122-.705-.953-.705-1.819 0-.865.442-1.288.619-1.467.142-.144.372-.217.599-.217.075 0 .144.004.205.008.18.008.272.018.39.296.148.35.506 1.232.55 1.325.044.092.075.2.012.323-.061.124-.093.202-.185.308-.093.107-.194.238-.277.321-.089.096-.182.201-.08.38.103.179.458.756.982 1.225.676.607 1.246.797 1.423.886.177.09.28.075.383-.044.103-.12.443-.52.56-.701.119-.181.237-.151.397-.09.161.061 1.017.481 1.19.569.174.088.291.13.332.202.041.076-.007.38-.163.818z" fill="#FFFFFF" />
  </svg>
);

interface NavbarProps {
  currentPage: 'home' | 'about' | 'services' | 'customer-service' | 'admin';
  setCurrentPage: (page: 'home' | 'about' | 'services' | 'customer-service' | 'admin') => void;
  user: UserSession | null;
  onLogout: () => void;
  onOpenLogin: () => void;
}

export default function Navbar({ currentPage, setCurrentPage, user, onLogout, onOpenLogin }: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleNav = (page: 'home' | 'about' | 'services' | 'customer-service' | 'admin') => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Warning Ribbon & Social Platforms bar - Highly visible, trust-building */}
      <div className="bg-amber-50 border-b border-amber-100 text-[#1E3A8A] text-xs py-2.5 px-4 shadow-2xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 font-medium">
          <div className="flex items-center gap-1.5 justify-center">
            <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0" />
            <span className="text-[11px] sm:text-xs">
              <strong>FRAUD ALERT:</strong> We take payments <strong>only</strong> in our company's registered current account.
            </span>
          </div>
          
          {/* Social Network Links */}
          <div className="flex items-center gap-3 justify-center">
            <span className="text-zinc-200 hidden md:inline">|</span>
            <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider hidden sm:inline">Official handles:</span>
            <div className="flex items-center gap-3">
              <a 
                href="https://www.facebook.com/balajitransportcompanydelhi" 
                target="_blank" 
                rel="noreferrer" 
                className="transition-transform hover:scale-105"
                title="Facebook"
              >
                <RealFacebookLogo />
              </a>
              <a 
                href="https://www.instagram.com/accounts/login/?next=%2Fbalaji_transport_company%2F&source=omni_redirect" 
                target="_blank" 
                rel="noreferrer" 
                className="transition-transform hover:scale-105"
                title="Instagram"
              >
                <RealInstagramLogo />
              </a>
              <a 
                href="https://x.com/BTCTPT" 
                target="_blank" 
                rel="noreferrer" 
                className="transition-transform hover:scale-105"
                title="Twitter"
              >
                <RealTwitterLogo />
              </a>
              <a 
                href="https://api.whatsapp.com/send/?phone=919355548597&text&type=phone_number&app_absent=0" 
                target="_blank" 
                rel="noreferrer" 
                className="transition-transform hover:scale-105 flex items-center justify-center"
                title="WhatsApp Direct Support"
              >
                <RealWhatsAppLogo />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-zinc-100 shadow-xs transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between">
          
          {/* Logo / Brand Name */}
          <div 
            className="flex items-center cursor-pointer" 
            onClick={() => handleNav('home')}
          >
            <div className="bg-[#F97316] p-1 rounded-xl shadow-xs border border-orange-600/10 flex items-center justify-center">
              <img 
                src={rightLogo} 
                alt="Balaji Transport Logo" 
                className="h-10 w-10 sm:h-12 sm:w-12 object-contain bg-[#F97316] rounded-lg"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Explicitly defined Nav Links */}
          <div className="hidden lg:flex items-center gap-8 text-xs font-bold uppercase tracking-wider">
            <button 
              onClick={() => handleNav('home')} 
              className={`transition-colors cursor-pointer py-1 relative ${
                currentPage === 'home' 
                  ? 'text-[#F97316] font-extrabold' 
                  : 'text-zinc-500 hover:text-[#F97316]'
              }`}
            >
              <span>HOME</span>
              {currentPage === 'home' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F97316] rounded-full" />
              )}
            </button>
            <button 
              onClick={() => handleNav('about')} 
              className={`transition-colors cursor-pointer py-1 relative ${
                currentPage === 'about' 
                  ? 'text-[#F97316] font-extrabold' 
                  : 'text-zinc-500 hover:text-[#F97316]'
              }`}
            >
              <span>ABOUT US</span>
              {currentPage === 'about' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F97316] rounded-full" />
              )}
            </button>
            <button 
              onClick={() => handleNav('services')} 
              className={`transition-colors cursor-pointer py-1 relative ${
                currentPage === 'services' 
                  ? 'text-[#F97316] font-extrabold' 
                  : 'text-zinc-500 hover:text-[#F97316]'
              }`}
            >
              <span>SERVICES</span>
              {currentPage === 'services' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F97316] rounded-full" />
              )}
            </button>
            <button 
              onClick={() => handleNav('customer-service')} 
              className={`transition-colors cursor-pointer py-1 relative ${
                currentPage === 'customer-service' 
                  ? 'text-[#F97316] font-extrabold' 
                  : 'text-zinc-500 hover:text-[#F97316]'
              }`}
            >
              <span>CUSTOMER SERVICE</span>
              {currentPage === 'customer-service' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F97316] rounded-full" />
              )}
            </button>
          </div>

          {/* Action / Quick Contact */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+919355548597"
              className="hidden xl:flex items-center gap-2 text-[#1E3A8A] hover:text-[#F97316] bg-[#1E3A8A]/5 px-4 py-2 rounded-xl text-xs font-bold transition-all"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>+91 93555 48597</span>
            </a>

            {/* Client authentication logic */}
            {user && (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 bg-[#1E3A8A]/5 hover:bg-[#1E3A8A]/10 border border-[#1E3A8A]/10 px-3.5 py-2 rounded-xl text-xs font-extrabold text-[#1E3A8A] transition-all cursor-pointer"
                >
                  {user.avatar ? (
                    <img 
                      src={user.avatar} 
                      alt={user.name} 
                      className="w-5 h-5 rounded-full object-cover border border-[#F97316]/50"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-5 h-5 rounded-full bg-[#1E3A8A] text-white flex items-center justify-center text-[10px] uppercase font-bold">
                      {user.name.charAt(0)}
                    </div>
                  )}
                  <span className="max-w-[80px] sm:max-w-[120px] truncate">{user.name}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-250 ${dropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Account Settings / Session Dropdown */}
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-zinc-150 py-3 z-50 text-left">
                    <div className="px-4 py-2 border-b border-zinc-100 mb-2">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[9px] uppercase font-bold tracking-wider text-[#F97316] bg-orange-50 px-2 py-0.5 rounded border border-orange-200">
                          {user.provider === 'google' ? 'Google Account' : 'Email Active'}
                        </span>
                        <span className="text-[9px] uppercase font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100 flex items-center gap-0.5">
                          Verified Verified
                        </span>
                      </div>
                      <p className="text-xs font-black text-[#1E3A8A] truncate mt-1">{user.name}</p>
                      <p className="text-[10px] text-zinc-400 font-bold truncate">{user.email}</p>
                    </div>

                    <div className="px-2 space-y-1">
                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          handleNav('customer-service');
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-bold text-zinc-600 hover:text-[#1E3A8A] hover:bg-zinc-50 rounded-lg transition-all text-left cursor-pointer"
                      >
                        <User className="w-4 h-4 text-zinc-400" />
                        <span>Corporate Account Profile</span>
                      </button>

                      {user.isAdmin && (
                        <button
                          onClick={() => {
                            setDropdownOpen(false);
                            handleNav('admin');
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 text-xs font-black text-amber-600 hover:bg-amber-50 rounded-lg transition-all text-left cursor-pointer"
                        >
                          <Flame className="w-4 h-4 text-amber-500 animate-pulse" />
                          <span>Balaji Operations Console</span>
                        </button>
                      )}

                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          onLogout();
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50 rounded-lg transition-all text-left cursor-pointer"
                      >
                        <LogOut className="w-4 h-4 text-red-500" />
                        <span>Sign Out Workspace</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
            
            <button
              onClick={() => handleNav('customer-service')}
              className="bg-[#F97316] hover:bg-[#ea580c] text-white font-bold px-3 sm:px-6 py-2.5 rounded-xl shadow-xs cursor-pointer transition-all duration-150 text-xs uppercase tracking-wider shrink-0"
            >
              <span className="hidden sm:inline">Get Booking Quote</span>
              <span className="sm:hidden">Get Quote</span>
            </button>

            {/* Hamburger Button for Mobile/Tablet screens */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden flex items-center justify-center p-2 rounded-xl text-zinc-650 hover:text-[#F97316] hover:bg-zinc-50 border border-zinc-200/60 hover:scale-105 active:scale-95 transition-all duration-150 cursor-pointer shrink-0"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5 text-[#F97316]" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Dropdown Panel with list layout of all function paths */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-zinc-150 bg-white/95 backdrop-blur-md shadow-lg transition-all duration-300 absolute left-0 right-0 z-40 max-h-screen overflow-y-auto">
          <div className="px-4 pt-3 pb-6 space-y-1.5">
            <button 
              onClick={() => handleNav('home')} 
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-between cursor-pointer ${
                currentPage === 'home' 
                  ? 'bg-orange-50 text-[#F97316]' 
                  : 'text-zinc-600 hover:bg-zinc-50 hover:text-[#F97316]'
              }`}
            >
              <span>Home</span>
              <span className={`w-1.5 h-1.5 rounded-full ${currentPage === 'home' ? 'bg-[#F97316]' : 'bg-transparent'}`} />
            </button>
            <button 
              onClick={() => handleNav('about')} 
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-between cursor-pointer ${
                currentPage === 'about' 
                  ? 'bg-orange-50 text-[#F97316]' 
                  : 'text-zinc-600 hover:bg-zinc-50 hover:text-[#F97316]'
              }`}
            >
              <span>About Us</span>
              <span className={`w-1.5 h-1.5 rounded-full ${currentPage === 'about' ? 'bg-[#F97316]' : 'bg-transparent'}`} />
            </button>
            <button 
              onClick={() => handleNav('services')} 
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-between cursor-pointer ${
                currentPage === 'services' 
                  ? 'bg-orange-50 text-[#F97316]' 
                  : 'text-zinc-600 hover:bg-zinc-50 hover:text-[#F97316]'
              }`}
            >
              <span>Services</span>
              <span className={`w-1.5 h-1.5 rounded-full ${currentPage === 'services' ? 'bg-[#F97316]' : 'bg-transparent'}`} />
            </button>
            <button 
              onClick={() => handleNav('customer-service')} 
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-between cursor-pointer ${
                currentPage === 'customer-service' 
                  ? 'bg-orange-50 text-[#F97316]' 
                  : 'text-zinc-600 hover:bg-zinc-50 hover:text-[#F97316]'
              }`}
            >
              <span>Customer Service</span>
              <span className={`w-1.5 h-1.5 rounded-full ${currentPage === 'customer-service' ? 'bg-[#F97316]' : 'bg-transparent'}`} />
            </button>

            {user?.isAdmin && (
              <button 
                onClick={() => handleNav('admin')} 
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-between cursor-pointer ${
                  currentPage === 'admin' 
                    ? 'bg-amber-50 text-amber-600' 
                    : 'text-zinc-605 hover:bg-zinc-50'
                }`}
              >
                <span>Console (Admin Only)</span>
                <Flame className="w-4 h-4 text-amber-500 animate-pulse" />
              </button>
            )}

            <div className="pt-4 mt-4 border-t border-zinc-100 px-4 space-y-4">
              <a
                href="tel:+919355548597"
                className="flex items-center gap-3 text-[#1E3A8A] hover:text-[#F97316] text-xs font-bold transition-all"
              >
                <div className="w-9 h-9 rounded-xl bg-[#1E3A8A]/5 flex items-center justify-center text-[#1E3A8A] shrink-0">
                  <Phone className="h-4 w-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-zinc-400 font-mono font-bold uppercase tracking-wider">Quick Hotline Support</span>
                  <span className="font-extrabold text-zinc-700">+91 93555 48597</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
