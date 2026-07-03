import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, 
  ArrowRight, 
  ArrowLeft,
  CheckCircle, 
  MapPin, 
  Sparkles,
  Play,
  Pause,
  Truck,
  ShieldCheck
} from 'lucide-react';

// Import our custom-generated realistic transport images
import containerHighwayImg from '../assets/images/container_highway_1780746260832.png';
import moversTruckImg from '../assets/images/movers_truck_1780746279080.png';
import heavyTrailerImg from '../assets/images/heavy_trailer_1780746296343.png';

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaybackActive, setIsPlaybackActive] = useState(true);
  const [progress, setProgress] = useState(0);

  const transportSlides = [
    {
      title: "All-India Commercial Fleet",
      subtitle: "Full Truck Load & Containerized Lanes",
      image: containerHighwayImg,
      badge: "National Heavy Carriage",
      description: "High-volume containerized freight trailers moving industrial products securely across high-capacity corridors with real-time transit logs."
    },
    {
      title: "Domestic Shifting Carrier",
      subtitle: "Pristine Packers & Household Transport",
      image: moversTruckImg,
      badge: "Safe Home Relocation",
      description: "Specially equipped closed carriage fleet delivering households, cars, and premium goods under strict public verification protocols."
    },
    {
      title: "Industrial Machinery Low Bed",
      subtitle: "Specialized Long-Haul Machinery Logistics",
      image: heavyTrailerImg,
      badge: "Industrial ODC Logistics",
      description: "Low-bed multi-axle trailers designed for heavy industrial machinery, transformers, and heavy materials with zero agency leakages."
    }
  ];

  // Auto playback clock loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaybackActive) {
      timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setCurrentSlide((prevSlide) => (prevSlide + 1) % transportSlides.length);
            return 0;
          }
          return prev + 1.25; // Speed factor matching roughly 4 seconds per slide
        });
      }, 50);
    }
    return () => clearInterval(timer);
  }, [isPlaybackActive, transportSlides.length]);

  const handleNextSlide = () => {
    setProgress(0);
    setCurrentSlide((prev) => (prev + 1) % transportSlides.length);
  };

  const handlePrevSlide = () => {
    setProgress(0);
    setCurrentSlide((prev) => (prev - 1 + transportSlides.length) % transportSlides.length);
  };

  const handleSelectSlide = (idx: number) => {
    setProgress(0);
    setCurrentSlide(idx);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] to-white py-12 lg:py-20 border-b border-zinc-200/60 text-[#1E3A8A]">
      {/* Visual background accents */}
      <div className="absolute top-0 right-0 -z-10 w-[450px] h-[450px] bg-[#1E3A8A]/4 rounded-full blur-3xl opacity-30 select-none pointer-events-none" />
      <div className="absolute bottom-10 left-10 -z-10 w-[500px] h-[500px] bg-[#F97316]/3 rounded-full blur-3xl opacity-35 select-none pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: Values, Fraud warning, and verified details */}
          <div className="lg:col-span-6 space-y-8">
            
            {/* Super premium small badge */}
            <div className="inline-flex items-center gap-2 bg-[#1E3A8A]/5 border border-[#1E3A8A]/15 px-4 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#F97316] pulsing-glow" />
              <span className="text-xs sm:text-sm font-bold text-[#1E3A8A] tracking-wide uppercase font-sans">
                Verified Domestic Freight Carrier Since 2004
              </span>
            </div>

            {/* Aesthetic Title */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#1E3A8A] leading-1.15">
              Secure Cargo. <br />
              <span className="text-[#F97316]">Transparent Shifting.</span> <br />
              Delivered Anywhere.
            </h1>

            {/* Simplified copy */}
            <p className="text-sm sm:text-base text-zinc-650 font-semibold leading-relaxed max-w-2xl font-sans">
              Welcome to <strong>Balaji Transport Company</strong>. We run fully authenticated, high-reliability commercial trucks, safe packers & movers, and heavy machinery trailers. We coordinate your cargo directly without broker exploitation.
            </p>

            {/* HIGHLY ACCESSIBLE CRITICAL FRAUD NOTICE CARD */}
            <div className="bg-red-50/90 border border-red-200 rounded-3xl p-6 shadow-xs space-y-4 relative overflow-hidden">
              <div className="absolute -right-8 -bottom-8 text-red-100 opacity-60 select-none">
                <ShieldAlert className="w-28 h-28" />
              </div>
              <div className="flex items-start gap-4 z-15 relative">
                <div className="bg-red-600 text-white p-3 rounded-2xl shrink-0">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div className="space-y-1.5 font-sans">
                  <h3 className="text-sm sm:text-base font-extrabold text-red-900 uppercase tracking-wide">
                    Strict Public Safety Directive
                  </h3>
                  <p className="text-xs sm:text-sm text-red-800 font-semibold leading-relaxed">
                    Be alert against fake online agents pretending to coordinate for Balaji. We have <span className="underline decoration-red-700 bg-amber-100/80 px-1 font-bold text-red-950">ONLY ONE authorized booking number: +91 93555 48597</span>. 
                  </p>
                  <p className="text-[11px] text-red-750 font-medium mt-1">
                    *We strictly do not have other numbers, and all payments are taken solely in our registered company account.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick specifications grid */}
            <div className="pt-4 grid grid-cols-3 gap-6 font-sans">
              <div className="flex items-center gap-2.5">
                <CheckCircle className="h-5 w-5 text-[#3B82F6] shrink-0" />
                <div>
                  <span className="block text-xs text-zinc-400 font-bold uppercase tracking-wider">Payments</span>
                  <span className="block text-xs sm:text-sm font-extrabold text-[#1E3A8A]">100% Secure Account</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="h-5 w-5 text-[#3B82F6] shrink-0" />
                <div>
                  <span className="block text-xs text-zinc-400 font-bold uppercase tracking-wider">Fleet Range</span>
                  <span className="block text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Verified All India</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="h-5 w-5 text-[#3B82F6] shrink-0" />
                <div>
                  <span className="block text-xs text-zinc-400 font-bold uppercase tracking-wider">Coordination</span>
                  <span className="block text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Direct No Agent</span>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Interactive Animated Transport Showcase */}
          <div className="lg:col-span-6 relative mt-6 lg:mt-0 font-sans">
            
            {/* Top Badge ribbon decoration indicating direct transit movement */}
            <div className="absolute -top-3.5 left-6 sm:left-10 z-20 bg-[#1E3A8A] text-white text-xs font-extrabold px-4 py-2 rounded-full shadow-md flex items-center gap-1.5 uppercase tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
              Active Transport Status: Moving In Transit
            </div>

            <div className="bg-white rounded-3xl shadow-xl border border-zinc-100 p-4 sm:p-5 relative pt-10 overflow-hidden">
              
              {/* Main sliding photorealistic carrier viewport */}
              <div className="relative rounded-2xl overflow-hidden aspect-video bg-zinc-950 shadow-inner group">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full"
                  >
                    {/* Ken Burns zooming effect on the cargo image to give simulated motion feeling */}
                    <motion.img
                      src={transportSlides[currentSlide].image}
                      alt={transportSlides[currentSlide].title}
                      referrerPolicy="no-referrer"
                      initial={{ scale: 1.0 }}
                      animate={{ scale: 1.08 }}
                      transition={{ duration: 5, ease: "linear" }}
                      className="w-full h-full object-cover opacity-90 select-none grayscale-[5%] contrast-[105%]"
                    />
                    
                    {/* Dark gradient overlay to secure caption visibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/35 pointer-events-none" />

                    {/* Active moving overlay visual hint: slide reflection */}
                    <motion.div 
                      className="absolute inset-y-0 -left-1/4 w-1/12 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 select-none pointer-events-none"
                      animate={{ left: "125%" }}
                      transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 1 }}
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Navigation Overlays inside the slide viewport */}
                <div className="absolute top-3 left-3 bg-[#F97316]/95 text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-md tracking-wider flex items-center gap-1 shadow-sm backdrop-blur-xs">
                  <Truck className="w-3.5 h-3.5 animate-bounce" />
                  <span>{transportSlides[currentSlide].badge}</span>
                </div>

                <div className="absolute top-3 right-3 bg-black/50 text-white text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1.5 shadow-sm backdrop-blur-xs">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#F97316] animate-ping" />
                  <span>GPS Connected</span>
                </div>

                {/* Carousel previous / next action plates */}
                <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none">
                  <button
                    onClick={handlePrevSlide}
                    className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center transition pointer-events-auto backdrop-blur-xs border border-white/5 active:scale-95 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNextSlide}
                    className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center transition pointer-events-auto backdrop-blur-xs border border-white/5 active:scale-95 cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Bottom interactive slide caption block */}
                <div className="absolute bottom-3 inset-x-4 space-y-0.5 text-left text-white drop-shadow-md">
                  <span className="text-[10px] text-[#F97316] font-extrabold uppercase tracking-wide block">
                    {transportSlides[currentSlide].subtitle}
                  </span>
                  <h3 className="text-sm sm:text-base font-black leading-tight sm:leading-none uppercase tracking-wide">
                    {transportSlides[currentSlide].title}
                  </h3>
                </div>
              </div>

              {/* Progress and control panel matching premium automotive mechanics */}
              <div className="mt-4 flex items-center justify-between gap-4 py-1 border-b border-zinc-100 font-sans">
                {/* Slideshow playback tracker */}
                <button
                  onClick={() => setIsPlaybackActive(!isPlaybackActive)}
                  className="p-2 rounded-xl bg-[#1E3A8A]/5 hover:bg-[#1E3A8A]/10 text-[#1E3A8A] flex items-center justify-center transition cursor-pointer"
                  title={isPlaybackActive ? "Pause Autoplay" : "Resume Autoplay"}
                >
                  {isPlaybackActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                </button>

                {/* Interactive timing progress timeline rails */}
                <div className="flex-1 flex gap-1.5 items-center">
                  {transportSlides.map((_, idx) => {
                    const isActive = idx === currentSlide;
                    return (
                      <div 
                        key={idx}
                        onClick={() => handleSelectSlide(idx)}
                        className="flex-1 h-1.5 bg-zinc-100 rounded-full overflow-hidden cursor-pointer relative"
                      >
                        {isActive && isPlaybackActive ? (
                          <motion.div 
                            className="absolute inset-y-0 left-0 bg-[#F97316]"
                            style={{ width: `${progress}%` }}
                          />
                        ) : (
                          <div className={`absolute inset-0 ${isActive ? 'bg-[#F97316]' : 'bg-transparent'}`} />
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="text-[10px] font-bold text-zinc-400 select-none">
                  0{currentSlide + 1} / 0{transportSlides.length}
                </div>
              </div>

              {/* Dynamic interactive information console with key specs */}
              <div className="mt-4 p-4 bg-[#F8FAFC] border border-zinc-100 rounded-2xl text-left space-y-3 font-sans">
                <div className="flex items-center gap-2 text-[#1E3A8A] font-bold text-xs uppercase tracking-wider">
                  <ShieldCheck className="w-4.5 h-4.5 text-[#F97316] shrink-0" />
                  <span>Authorized Carrier Fleet Details</span>
                </div>
                
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-1.5"
                  >
                    <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                      {transportSlides[currentSlide].description}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <span className="text-[9px] font-extrabold bg-zinc-100 border border-zinc-200 text-[#1E3A8A] tracking-wider px-2 py-0.5 rounded-full uppercase">
                        ✓ GST Approved Logistics
                      </span>
                      <span className="text-[9px] font-extrabold bg-zinc-100 border border-zinc-200 text-[#1E3A8A] tracking-wider px-2 py-0.5 rounded-full uppercase">
                        ✓ 100% Verified Crew
                      </span>
                      <span className="text-[9px] font-extrabold bg-zinc-100 border border-zinc-200 text-[#1E3A8A] tracking-wider px-2 py-0.5 rounded-full uppercase">
                        ✓ Directly Owned Trucks
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>



            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
