'use client'

import { useState, useEffect } from 'react'

export default function Slide11() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-full h-screen bg-[#0a0a0a]" />;

  return (
    <div className="w-full h-screen bg-[#0a0a0a] flex items-center justify-center p-4 md:p-6 text-white overflow-hidden relative font-sans text-center">
      
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] bg-blue-600/5 blur-[100px] rounded-full"></div>
      </div>

      <div className="z-10 w-full max-w-4xl py-2">
        
        {/* Updated Logo Branding */}
        <div className="mb-6 md:mb-8 flex justify-center">
          <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-[0_0_25px_rgba(255,255,255,0.05)] transition-transform hover:scale-110 duration-500">
            <span className="text-3xl md:text-4xl filter drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
              ☝🏻
            </span>
          </div>
        </div>

        {/* Main Title - Compact Spacing */}
        <div className="mb-4 md:mb-6">
          <p className="text-blue-500 text-[9px] md:text-[10px] font-black tracking-[0.4em] uppercase mb-3 opacity-80">
            Final Summary
          </p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[0.95] mb-4">
            The Ones <br />
            <span className="text-blue-600 italic font-serif">AI Career Coach</span>
          </h2>
          <div className="h-1 w-16 bg-blue-600 mx-auto rounded-full shadow-[0_0_10px_rgba(37,99,235,0.5)]"></div>
        </div>

        {/* Core Statements */}
        <div className="space-y-3 md:space-y-4 max-w-xl mx-auto px-4">
          <p className="text-sm md:text-lg font-medium text-gray-300 leading-tight">
            An end-to-end <span className="text-white font-bold">AI-powered solution</span> for comprehensive career preparation.
          </p>
          
          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {["Innovative", "User-Friendly", "Future-Focused"].map((tag, i) => (
              <span key={i} className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[9px] md:text-[10px] font-black uppercase tracking-widest text-blue-400">
                {tag}
              </span>
            ))}
          </div>

          <p className="text-[11px] md:text-[14px] text-gray-400 italic mt-6 border-t border-white/5 pt-6 leading-snug max-w-md mx-auto">
            "Empowering individuals to become <span className="text-blue-500 font-bold not-italic">career-ready</span> with the power of Intelligence."
          </p>
        </div>

        {/* Final Button */}
        <div className="mt-8 md:mt-10">
           <button className="px-6 py-2.5 bg-white text-black font-black text-[10px] uppercase tracking-[0.25em] rounded-full transition-all hover:bg-blue-600 hover:text-white shadow-[0_0_20px_rgba(255,255,255,0.1)]">
             Thank You
           </button>
        </div>

      </div>
    </div>
  )
}