'use client'

import { useState, useEffect } from 'react'

export default function Slide12() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-full h-screen bg-[#0a0a0a]" />;

  return (
    <div className="w-full min-h-screen md:h-screen bg-[#0a0a0a] flex items-center justify-center p-4 md:p-8 text-white overflow-x-hidden relative font-sans">
      
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full"></div>
      </div>

      <div className="z-10 w-full max-w-5xl py-6 md:py-0">
        
        {/* Header Section */}
        <div className="mb-8 md:mb-10 text-center md:text-left">
          <p className="text-blue-500 text-[10px] md:text-[11px] font-black tracking-[0.4em] uppercase mb-1.5 opacity-80">
            Final Session
          </p>
          <h2 className="text-3xl md:text-[2.75rem] font-black tracking-tighter leading-none italic">
            Live Demo <span className="text-blue-600 not-italic">& Q&A</span>
          </h2>
          <div className="h-1 w-20 bg-blue-600 mx-auto md:mx-0 mt-3 rounded-full"></div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          
          {/* Demo Side - Simulated Terminal/UI */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative bg-[#0d0d0d] border border-white/10 rounded-2xl overflow-hidden aspect-video flex flex-col shadow-2xl">
              <div className="bg-white/5 px-4 py-2 border-b border-white/10 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
                </div>
                <div className="text-[10px] text-gray-500 font-mono ml-4 tracking-widest">APP_PREVIEW.EXE</div>
              </div>
              <div className="flex-grow flex flex-col items-center justify-center p-6 space-y-4">
                <div className="text-4xl">☝🏻</div>
                <p className="text-xs text-blue-400 font-mono animate-pulse">Waiting for interaction...</p>
                <button className="px-6 py-2 border border-blue-500/50 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 transition-colors">
                  Launch Demo
                </button>
              </div>
            </div>
          </div>

          {/* Q&A Side */}
          <div className="flex flex-col space-y-4">
            <div className="bg-white/[0.03] border border-white/10 p-5 rounded-2xl flex items-center gap-4 group hover:border-blue-500/30 transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center text-2xl shrink-0">❓</div>
              <div>
                <h4 className="text-sm font-bold text-white mb-1">Open Discussion</h4>
                <p className="text-[12px] text-gray-400">Feel free to ask about the AI logic, tech stack, or roadmap.</p>
              </div>
            </div>

            <div className="bg-white/[0.03] border border-white/10 p-5 rounded-2xl flex items-center gap-4 group hover:border-blue-500/30 transition-all">
              <div className="w-12 h-12 rounded-xl bg-indigo-600/20 flex items-center justify-center text-2xl shrink-0">💻</div>
              <div>
                <h4 className="text-sm font-bold text-white mb-1">Live Walkthrough</h4>
                <p className="text-[12px] text-gray-400">Step-by-step navigation through the core AI career dashboard.</p>
              </div>
            </div>
            
            {/* Visual Indicator for Bottom Spacing */}
            <div className="pt-4 flex justify-center md:justify-start">
               <div className="px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/5 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-ping"></div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-blue-400">Systems Operational</span>
               </div>
            </div>
          </div>

        </div>

        

        {/* Footer Note */}
        <div className="mt-10 md:mt-12 text-center md:text-left opacity-40">
           <p className="text-[10px] md:text-xs font-medium tracking-[0.2em] uppercase">
             The Ones — Intelligence for Future Careers
           </p>
        </div>

      </div>
    </div>
  )
}