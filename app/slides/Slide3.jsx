'use client'

import { useState, useEffect } from 'react'

export default function Slide3() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-full h-screen bg-[#0a0a0a]" />;

  return (
    <div className="w-full h-screen bg-[#0a0a0a] flex items-center justify-center p-4 md:p-6 text-white overflow-hidden relative font-sans">
      
      {/* Background Atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-5%] left-[-5%] w-[40%] h-[40%] bg-blue-600/10 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] bg-indigo-600/10 blur-[100px] rounded-full"></div>
      </div>

      <div className="z-10 w-full max-w-5xl">
        
        {/* Section Label */}
        <div className="mb-6 md:mb-8">
          <div className="flex items-center gap-3 mb-2">
             <div className="h-[2px] w-6 bg-blue-600"></div>
             <p className="text-blue-500 text-[10px] md:text-xs font-black tracking-[0.4em] uppercase">
                01 — Introduction
             </p>
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter bg-gradient-to-r from-white via-white to-gray-500 bg-clip-text text-transparent leading-none">
            Empowering Careers <br className="hidden md:block" />
            with <span className="text-blue-600 underline decoration-blue-500/20 underline-offset-4">The Ones</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-stretch">
          
          {/* Main Problem Statement Card */}
          <div className="md:col-span-7 bg-white/5 border border-white/10 backdrop-blur-2xl p-6 md:p-8 rounded-2xl group hover:border-blue-500/30 transition-all">
            <h3 className="text-blue-500 text-[10px] md:text-xs font-black uppercase tracking-widest mb-4">The Challenge</h3>
            <p className="text-xl md:text-2xl lg:text-3xl font-bold leading-tight text-gray-200">
              "Job seekers struggle with <span className="text-white">interviews</span>, <span className="text-white">CVs</span>, and complex <span className="text-white">market trends</span>."
            </p>
          </div>

          {/* Solution Column */}
          <div className="md:col-span-5 flex flex-col gap-3 md:gap-4">
            {/* AI Assistant Card */}
            <div className="bg-blue-600/10 border border-blue-500/20 backdrop-blur-xl p-4 md:p-5 rounded-xl">
               <div className="flex items-center md:items-start gap-4">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-blue-600 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(37,99,235,0.5)]">
                    {/* FIXED SVG TAG BELOW */}
                    <svg 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="3" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                      className="w-4 h-4 md:w-5 md:h-5"
                    >
                      <path d="M12 2a10 10 0 1 0 10 10H12V2z"/>
                      <path d="M12 12L2.1 12.45"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-black text-white uppercase text-[10px] tracking-wider mb-1">Our Solution</h4>
                    <p className="text-gray-300 text-[12px] md:text-sm leading-snug">
                      <span className="font-bold text-white">The Ones</span> provides an AI assistant that simplifies the journey.
                    </p>
                  </div>
               </div>
            </div>

            {/* Platform Consolidation Card */}
            <div className="bg-[#111]/60 border border-white/5 backdrop-blur-xl p-4 md:p-5 rounded-xl border-l-4 border-l-blue-600">
               <h4 className="font-black text-blue-500 uppercase text-[9px] tracking-widest mb-1">Platform Power</h4>
               <p className="text-gray-400 text-[12px] md:text-sm leading-snug">
                 Multiple career tools unified into <span className="text-white font-bold">one platform.</span>
               </p>
            </div>
          </div>

        </div>

        {/* Status Bar */}
        <div className="mt-8 md:mt-10 flex items-center justify-between px-2">
          <div className="flex gap-1.5">
             <div className="w-1.5 h-1.5 rounded-full bg-blue-600 shadow-[0_0_8px_#2563eb]"></div>
             <div className="w-1.5 h-1.5 rounded-full bg-white/10"></div>
             <div className="w-1.5 h-1.5 rounded-full bg-white/10"></div>
          </div>
          <p className="text-[9px] font-mono text-gray-600 uppercase tracking-widest">
            Next: Literature Review
          </p>
        </div>

      </div>
    </div>
  )
}