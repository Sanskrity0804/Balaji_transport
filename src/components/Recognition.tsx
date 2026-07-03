import React from 'react';
import { ShieldCheck, Landmark, Check, AlertTriangle, FileText, Smartphone, Building, User, Calendar, MapPin, Briefcase, Award } from 'lucide-react';

export default function Recognition() {
  const basicInfo = [
    { label: "Nature of Business", value: "Service Provider", icon: <Briefcase className="w-4 h-4 text-[#F97316]" /> },
    { label: "Additional Business", value: "Supplier", icon: <Building className="w-4 h-4 text-[#F97316]" /> },
    { label: "Company CEO", value: "P.D. Gupta", icon: <User className="w-4 h-4 text-[#F97316]" /> },
    { label: "Year of Establishment", value: "1990", icon: <Calendar className="w-4 h-4 text-[#F97316]" /> },
    { label: "Legal Status of Firm", value: "Partnership Firm", icon: <FileText className="w-4 h-4 text-[#F97316]" /> },
    { label: "Annual Turnover", value: "Rs. 50 Lakh - 1 Crore", icon: <Landmark className="w-4 h-4 text-[#F97316]" /> },
    { label: "Total Number of Employees", value: "Upto 10 People", icon: <User className="w-4 h-4 text-[#F97316]" /> },
    { label: "Infrastructure / Location Type", value: "COMMERCIAL", icon: <ShieldCheck className="w-4 h-4 text-[#F97316]" /> },
  ];

  const keyFactors = [
    "A wide range of services",
    "Quality focused approach",
    "Transparent deals",
    "Reputed position in the market"
  ];

  return (
    <section id="about-us-section" className="bg-white py-20 relative overflow-hidden text-[#1E3A8A]">
      {/* Subtle Background elements */}
      <div className="absolute top-1/4 left-1/4 -z-10 w-[500px] h-[500px] bg-[#F97316]/3 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-10 right-10 -z-10 w-[400px] h-[400px] bg-[#1E3A8A]/4 rounded-full blur-3xl opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10 font-sans">
        
        {/* Header section with brand credentials */}
        <div className="flex flex-col items-center text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs uppercase font-extrabold tracking-widest text-[#F97316]">
            ESTABLISHED IN 1990
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            About Balaji Transport Company
          </h2>
          <div className="w-12 h-1 rounded-full bg-[#1E3A8A] mx-auto" />
          <p className="text-xs sm:text-sm text-zinc-500 font-medium">
            Over three decades of trust, high-quality shifting services, and commercial machinery transport matches across India.
          </p>
        </div>

        {/* Corporate Profile Columnist Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start max-w-6xl mx-auto">
          
          {/* Main Story & Core Values (Left side) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-extrabold text-[#1E3A8A] flex items-center gap-2">
                <Award className="w-5 h-5 text-[#F97316]" />
                Our Corporate Profile
              </h3>
              <p className="text-xs sm:text-sm text-zinc-650 leading-relaxed font-semibold">
                We, <strong>Balaji Transport Company</strong>, from 1995 are offering high-quality Transport and Goods Moving Services. Our offered services range consists of premium closed Container Services, Full Truck Load (FTL) Services, and expert logistics solutions. All offered services are completed using top-grade resources under the guidance of industry experts. Apart from this, these services are well-known due to their proper execution, excellent output, low price, and high client satisfaction.
              </p>
              <p className="text-xs sm:text-sm text-zinc-650 leading-relaxed font-semibold">
                Our team of dedicated professionals are backed by in-depth process knowledge due to which, they are able to provide the transport and goods moving services as per the specific requirements of our customers. Owing to the collective efforts of our team members and latest technology implementation, we have been able to achieve an enviable position in the realm.
              </p>
              <p className="text-xs sm:text-sm text-zinc-650 leading-relaxed font-extrabold border-l-3 border-[#F97316] pl-4 italic">
                "Under the headship of our mentor Mr. P K Gupta, our organization is moving ahead in this cutting-edge competition. He, with his motivational and inspiring approaches, helps us to cater to the demands of our valued customers."
              </p>
            </div>

            {/* Why Us? & Quality Assurance sub blocks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-zinc-100">
              <div className="space-y-3">
                <span className="text-[11px] font-bold text-[#F97316] uppercase tracking-wider block">Why Us?</span>
                <p className="text-xs text-zinc-600 font-medium leading-relaxed">
                  We are offering the best quality transport and goods moving services in the market at the very leading price. We always follow the customer-centric approach in our deals and render transportation exactly tailored to the client’s needs.
                </p>
                <div className="space-y-1.5 pt-1">
                  {keyFactors.map((factor, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-bold text-[#1E3A8A]">
                      <div className="w-4 h-4 rounded-full bg-[#F97316]/10 flex items-center justify-center text-[10px] text-[#F97316]">✓</div>
                      <span>{factor}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <span className="text-[11px] font-bold text-[#1E3A8A] uppercase tracking-wider block">Quality Assurance</span>
                <p className="text-xs text-zinc-600 font-medium leading-relaxed">
                  Our quality approved transport and goods moving services have always assisted us in upholding a suitable position for ourselves in this market. Furthermore, all activities related to transit are strictly monitored and headed by our skilled managers and administrators, enabling us to achieve the determined aim of the organization securely.
                </p>
              </div>
            </div>
          </div>

          {/* Registry & Basic Information Bento (Right side) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F8FAFC] border border-zinc-200/60 p-6 sm:p-8 rounded-3xl space-y-6">
              
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#F97316] block">REGISTRATION & STATS</span>
                <h3 className="text-base font-extrabold text-[#1E3A8A]">
                  Basic Corporate Information
                </h3>
                <p className="text-[11px] text-zinc-500 font-medium">
                  Official commercial business details filed with relevant Indian corporate registrar.
                </p>
              </div>

              {/* Verified Details list styled clean like a bank report */}
              <div className="space-y-3.5">
                {basicInfo.map((info, idx) => (
                  <div key={idx} className="flex justify-between items-center py-2.5 border-b border-zinc-200/40 last:border-0 gap-4 text-xs">
                    <div className="flex items-center gap-2.5 text-zinc-500 font-medium">
                      {info.icon}
                      <span>{info.label}</span>
                    </div>
                    <span className="font-bold text-[#1E3A8A] text-right">
                      {info.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Registered Address Plate */}
              <div className="bg-white border border-zinc-150 p-4 rounded-2xl space-y-2">
                <div className="flex items-center gap-2 text-[10px] font-extrabold text-[#F97316]">
                  <MapPin className="w-4 h-4 text-[#F97316]" />
                  <span>REGISTERED OFFICE ADDRESS</span>
                </div>
                <p className="text-xs text-zinc-650 font-bold leading-relaxed">
                  43, SUNSHINE COMPLEX, MEENA MARKET, OPP. METRO PILLER NO. 109, DILSHAD GARDEN, DELHI- 110095
                </p>
              </div>

            </div>

            {/* Anti Fraud Warning - Crucial to retain safety checks */}
            <div className="bg-amber-50/50 border border-amber-200/80 p-5 rounded-2xl space-y-3">
              <div className="flex gap-2 items-center text-amber-850 font-extrabold text-xs uppercase tracking-wider">
                <AlertTriangle className="h-4.5 w-4.5 text-amber-600 shrink-0" />
                <span>Safeguarding Client Bookings</span>
              </div>
              <p className="text-[11px] text-amber-900 leading-relaxed font-medium">
                Verify transit details only using our official booking gateway channels. Payments are restricted solely to the corporate bank current account under the direct name of <strong>Balaji Transport Company</strong>.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
