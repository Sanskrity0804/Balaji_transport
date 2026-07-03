import React from 'react';
import { X, Mail, ExternalLink, Sparkles } from 'lucide-react';

interface EmailClientModalProps {
  isOpen: boolean;
  onClose: () => void;
  email?: string;
}

export default function EmailClientModal({ isOpen, onClose, email = 'info@balajitransportcompany.in' }: EmailClientModalProps) {
  if (!isOpen) return null;

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
  const outlookUrl = `https://outlook.live.com/owa/?path=/mail/action/compose&to=${encodeURIComponent(email)}`;
  const mailtoUrl = `mailto:${email}`;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity" 
        onClick={onClose}
      />
      
      {/* Modal Card */}
      <div className="bg-white rounded-3xl border border-zinc-150 shadow-2xl relative max-w-md w-full overflow-hidden z-10 animate-in fade-in zoom-in duration-200">
        
        {/* Banner header decoration */}
        <div className="bg-gradient-to-r from-[#1E3A8A] to-[#1e40af] p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-2 rounded-xl">
              <Mail className="w-5 h-5 text-[#F97316]" />
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider">Send Official Mail</h3>
              <p className="text-[10px] text-zinc-300 font-bold">{email}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 transition-all cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content body */}
        <div className="p-6 space-y-4">
          <p className="text-xs text-zinc-500 font-bold leading-relaxed">
            Choose your preferred platform below to compose and send your requirements to <span className="text-[#1E3A8A] font-black">{email}</span>.
          </p>

          <div className="space-y-3 pt-2">
            
            {/* OFFICIAL WEBMAIL LOGIN */}
            <a 
              href="https://webmail.balajitransportcompany.in"
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="flex items-center justify-between p-3.5 bg-gradient-to-r from-[#1E3A8A]/5 to-[#F97316]/5 hover:from-[#1E3A8A]/10 hover:to-[#F97316]/10 border border-zinc-200/80 rounded-2xl transition-all cursor-pointer group active:scale-98"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#1E3A8A] flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                  <Mail className="w-4 h-4 text-[#F97316]" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-black text-[#1E3A8A] block">Corporate Webmail Gateway</span>
                  <span className="text-[10px] text-zinc-500 font-bold">Secure login page for info@balajitransportcompany.in</span>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[#1E3A8A] group-hover:text-[#F97316] transition-colors" />
            </a>
            
            {/* GMAIL WEB */}
            <a 
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="flex items-center justify-between p-3.5 bg-[#EA4335]/5 hover:bg-[#EA4335]/10 border border-[#EA4335]/15 rounded-2xl transition-all cursor-pointer group active:scale-98"
            >
              <div className="flex items-center gap-3">
                {/* Custom Gmail Color Palette Icon */}
                <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center shadow-xs border border-zinc-100 group-hover:scale-105 transition-transform">
                  <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2z" fill="#EA4335" />
                    <path d="M22 6l-10 7L2 6" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="text-left">
                  <span className="text-xs font-extrabold text-zinc-800 block">Open inside Gmail Web</span>
                  <span className="text-[10px] text-[#EA4335] font-bold">Direct compose in browser tab</span>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-zinc-400 group-hover:text-[#EA4335] transition-colors" />
            </a>

            {/* OUTLOOK WEB */}
            <a 
              href={outlookUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="flex items-center justify-between p-3.5 bg-[#0078D4]/5 hover:bg-[#0078D4]/10 border border-[#0078D4]/15 rounded-2xl transition-all cursor-pointer group active:scale-98"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center shadow-xs border border-zinc-100 group-hover:scale-105 transition-transform">
                  <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2z" fill="#0078D4" />
                    <path d="M12 5l8 4.5V18l-8-4V5z" fill="#005A9E" />
                    <path d="M12 5L4 9.5V18l8-4V5z" fill="#106EBE" />
                  </svg>
                </div>
                <div className="text-left">
                  <span className="text-xs font-extrabold text-zinc-800 block">Open inside Outlook Web</span>
                  <span className="text-[10px] text-[#0078D4] font-bold">Live, Outlook or Hotmail login</span>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-zinc-400 group-hover:text-[#0078D4] transition-colors" />
            </a>

            {/* DEFAULT MAIL */}
            <a 
              href={mailtoUrl}
              onClick={onClose}
              className="flex items-center justify-between p-3.5 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 rounded-2xl transition-all cursor-pointer group active:scale-98"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center shadow-xs border border-zinc-100 group-hover:scale-105 transition-transform">
                  <Mail className="w-4 h-4 text-zinc-650" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-extrabold text-zinc-800 block">Default Email Application</span>
                  <span className="text-[10px] text-zinc-500 font-bold">Apple Mail, Windows Mail or Mobile app</span>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-zinc-400 group-hover:text-zinc-650 transition-colors" />
            </a>

          </div>

          <div className="bg-amber-50/50 border border-amber-200/50 rounded-2xl p-3 flex gap-2 pt-3.5 mt-2">
            <Sparkles className="w-4 h-4 text-[#F97316] shrink-0" />
            <p className="text-[9px] text-amber-800 font-semibold leading-relaxed">
              <strong>Official Communication:</strong> Always ensure you are mailing us from your registered email to process transit quotes quickly. No custom account credentials are required to use this tool.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
