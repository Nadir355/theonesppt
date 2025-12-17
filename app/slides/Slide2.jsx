'use client'

import { useState, useEffect } from 'react'

export default function Slide2() {
  const contents = [
    "Introduction",
    "Literature Review",
    "Core Objectives",
    "Screen Shots Overview",
    "System Architecture",
    "The Inggest System",
    "Implementation Details",
    "Strategic Enhancements",
    "Implementation Details",
    "Conclusion",
    "Live Demo & Q&A",
  ];

  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-full h-screen bg-[#0a0a0a]" />;

  return (
    <div className="w-full min-h-screen md:h-screen bg-[#0a0a0a] flex items-center justify-center p-4 md:p-6 text-white overflow-hidden relative font-sans">
      
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-5%] left-[-5%] w-[40%] h-[40%] bg-blue-600/10 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] bg-indigo-600/10 blur-[100px] rounded-full"></div>
      </div>

      {/* Mask & Scrollbar CSS */}
      <style>{`
        .scroll-mask {
          mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent);
        }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>

      <div className="z-10 w-full max-w-5xl flex flex-col h-[90vh]">
        
        {/* Header - Scaled for better fit */}
        <div className="text-center mb-6 md:mb-8 shrink-0">
          <p className="text-blue-500 text-[10px] md:text-xs font-black tracking-[0.5em] uppercase mb-2 opacity-80">
            Roadmap
          </p>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-4 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent leading-none">
            Table of <span className="text-blue-600">Contents</span>
          </h1>
          <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full shadow-[0_0_15px_rgba(37,99,235,0.6)]"></div>
        </div>

        {/* 12 Items List - Responsive Grid & Compact Padding */}
        <div className="flex-1 overflow-y-auto hide-scrollbar scroll-mask py-8 px-2 md:px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            {contents.map((item, index) => (
              <div 
                key={index} 
                className="group flex items-center bg-white/[0.03] border border-white/5 backdrop-blur-xl p-3 md:p-4 rounded-xl hover:bg-blue-600/10 hover:border-blue-500/40 transition-all duration-300"
              >
                {/* Number Icon - Compact */}
                <div className="flex flex-col items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-lg bg-white/5 border border-white/10 mr-4 group-hover:border-blue-500/50 transition-all">
                  <span className="text-blue-500 font-mono text-base md:text-lg font-black">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Text - Responsive sizes */}
                <span className="text-[14px] md:text-lg font-bold tracking-tight text-gray-300 group-hover:text-white transition-colors">
                  {item}
                </span>

                {/* Dot */}
                <div className="ml-auto">
                   <div className="w-1.5 h-1.5 md:w-2 md:h-2 border border-blue-500 rounded-full group-hover:bg-blue-500 shadow-[0_0_8px_#2563eb] transition-all"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Hint */}
        <div className="text-center pt-4 opacity-30 text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-bold shrink-0">
          Scroll to explore 12 sections
        </div>
      </div>
    </div>
  )
}