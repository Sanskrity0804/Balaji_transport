import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Services from './components/Services';
import Recognition from './components/Recognition';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import LoginModal, { UserSession } from './components/LoginModal';
import { Truck, Shield, Calendar, ArrowRight } from 'lucide-react';
import { auth, signOut, onAuthStateChanged, db } from './lib/firebase';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { isEmailAdmin, DEFAULT_ADMIN_EMAIL, DEFAULT_ADMIN_PASSWORD } from './lib/adminAuth';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'services' | 'customer-service' | 'admin'>('home');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [adminVersion, setAdminVersion] = useState(0); // force state refresh when admin config changes
  const [user, setUser] = useState<UserSession | null>(() => {
    try {
      const saved = localStorage.getItem('balaji_user_session');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Track and synchronize admin credentials from Firestore in real-time
  useEffect(() => {
    const docRef = doc(db, 'adminSettings', 'credentials');
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        const payload = {
          email: data.email || DEFAULT_ADMIN_EMAIL,
          password: data.password || DEFAULT_ADMIN_PASSWORD
        };
        localStorage.setItem('btc_admin_credentials', JSON.stringify(payload));
        setAdminVersion(prev => prev + 1);
        
        // Re-evaluate user session is-admin if logged in
        setUser(prevUser => {
          if (prevUser) {
            const isAdmin = isEmailAdmin(prevUser.email);
            const updated = { ...prevUser, isAdmin };
            try {
              localStorage.setItem('balaji_user_session', JSON.stringify(updated));
            } catch (e) {
              console.error(e);
            }
            return updated;
          }
          return null;
        });
      } else {
        // Initialize default admin config if not present
        setDoc(docRef, {
          email: DEFAULT_ADMIN_EMAIL,
          password: DEFAULT_ADMIN_PASSWORD
        }).catch(err => console.warn('Failed to initialize default admin settings:', err));
      }
    }, (error) => {
      console.warn('Admin settings onSnapshot listener error (gracefully fallback to cache):', error);
    });

    return () => unsubscribe();
  }, []);

  // Keep state synchronized with Firebase actual auth instance
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        const session: UserSession = {
          email: fbUser.email || '',
          name: fbUser.displayName || fbUser.email?.split('@')[0] || 'Authorized Client',
          avatar: fbUser.photoURL || undefined,
          provider: fbUser.providerData[0]?.providerId === 'google.com' ? 'google' : 'email',
          createdAt: new Date().toISOString(),
          isAdmin: isEmailAdmin(fbUser.email),
        };
        setUser(session);
        try {
          localStorage.setItem('balaji_user_session', JSON.stringify(session));
        } catch (e) {
          console.error(e);
        }
      } else {
        setUser(null);
        try {
          localStorage.removeItem('balaji_user_session');
        } catch (e) {
          console.error(e);
        }
      }
    });

    return () => unsubscribe();
  }, [adminVersion]);

  const handlePageChange = (page: 'home' | 'about' | 'services' | 'customer-service' | 'admin') => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoginSuccess = (session: UserSession) => {
    setUser(session);
    try {
      localStorage.setItem('balaji_user_session', JSON.stringify(session));
    } catch (e) {
      console.error(e);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      localStorage.removeItem('balaji_user_session');
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E3A8A] antialiased selection:bg-[#F97316] selection:text-white flex flex-col justify-between">
      <div>
        {/* Visual Navigation Bar */}
        <Navbar 
          currentPage={currentPage} 
          setCurrentPage={handlePageChange} 
          user={user}
          onLogout={handleLogout}
          onOpenLogin={() => setIsLoginModalOpen(true)}
        />

        <main className="relative overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              {currentPage === 'home' && (
                <div>
                  {/* Hero Area + Rate Estimator */}
                  <HeroSection />

                  {/* High impact Trust & Teaser row to cross-link other pages */}
                  <section className="bg-white py-16 border-b border-zinc-200/50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        
                        {/* Teaser 1: About */}
                        <div className="bg-[#F8FAFC] p-8 rounded-3xl border border-zinc-150 flex flex-col justify-between h-64 shadow-2xs hover:shadow-xs hover:border-zinc-300 transition-all group">
                          <div className="space-y-3">
                            <div className="w-10 h-10 rounded-xl bg-[#1E3A8A]/5 text-[#1E3A8A] flex items-center justify-center">
                              <Calendar className="w-5 h-5 text-[#1E3A8A]" />
                            </div>
                            <h3 className="text-base font-extrabold text-[#1E3A8A] group-hover:text-[#F97316] transition-colors font-sans">Established Since 1990</h3>
                            <p className="text-xs text-zinc-500 font-semibold leading-relaxed">
                              Over 30 years of certified reliability, transporting goods, ODC machinery, and industrial shippings safely across India under P.D. Gupta's direct mentorship.
                            </p>
                          </div>
                          <button 
                            onClick={() => handlePageChange('about')}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F97316] hover:underline cursor-pointer"
                          >
                            <span>Read Corporate Profile</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Teaser 2: Services */}
                        <div className="bg-[#F8FAFC] p-8 rounded-3xl border border-zinc-150 flex flex-col justify-between h-64 shadow-2xs hover:shadow-xs hover:border-zinc-300 transition-all group">
                          <div className="space-y-3">
                            <div className="w-10 h-10 rounded-xl bg-[#1E3A8A]/5 text-[#1E3A8A] flex items-center justify-center">
                              <Truck className="w-5 h-5 text-[#1E3A8A]" />
                            </div>
                            <h3 className="text-base font-extrabold text-[#1E3A8A] group-hover:text-[#F97316] transition-colors">24 Authentic Offerings</h3>
                            <p className="text-xs text-zinc-500 font-semibold leading-relaxed">
                              See our complete portfolio of transport lanes, heavy machinery low beds, commercial closed containers, and temperature controlled fleets.
                            </p>
                          </div>
                          <button 
                            onClick={() => handlePageChange('services')}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F97316] hover:underline cursor-pointer"
                          >
                            <span>Browse Direct Services Catalog</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Teaser 3: Support */}
                        <div className="bg-[#F8FAFC] p-8 rounded-3xl border border-zinc-150 flex flex-col justify-between h-64 shadow-2xs hover:shadow-xs hover:border-zinc-300 transition-all group">
                          <div className="space-y-3">
                            <div className="w-10 h-10 rounded-xl bg-[#1E3A8A]/5 text-[#1E3A8A] flex items-center justify-center">
                              <Shield className="w-5 h-5 text-[#1E3A8A]" />
                            </div>
                            <h3 className="text-base font-extrabold text-[#1E3A8A] group-hover:text-[#F97316] transition-colors font-sans">Secured Booking Queue</h3>
                            <p className="text-xs text-zinc-500 font-semibold leading-relaxed">
                              Log your cargo requests directly onto our verified terminal database to receive secure pricing and safe transport allotments.
                            </p>
                          </div>
                          <button 
                            onClick={() => handlePageChange('customer-service')}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F97316] hover:underline cursor-pointer"
                          >
                            <span>Log Booking Inquiry Now</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                      </div>
                    </div>
                  </section>
                </div>
              )}

              {currentPage === 'about' && (
                <Recognition />
              )}

              {currentPage === 'services' && (
                <Services onNavigateToQuote={() => handlePageChange('customer-service')} />
              )}

              {currentPage === 'customer-service' && (
                <ContactUs 
                  user={user}
                  onOpenLogin={() => setIsLoginModalOpen(true)}
                  onLogout={handleLogout}
                  onLoginSuccess={handleLoginSuccess}
                />
              )}

              {currentPage === 'admin' && (
                <AdminPanel 
                  user={user}
                  onOpenLogin={() => setIsLoginModalOpen(true)}
                  onNavigateToTab={handlePageChange}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Persistent global footer */}
      <Footer setCurrentPage={handlePageChange} />

      {/* Client Sign In Modal Overlay */}
      <AnimatePresence>
        {isLoginModalOpen && (
          <LoginModal 
            isOpen={isLoginModalOpen} 
            onClose={() => setIsLoginModalOpen(false)} 
            onLoginSuccess={handleLoginSuccess} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
