'use client'

import { useState, useEffect } from 'react'

export default function Slide6() {
  const [mounted, setMounted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const screens = [
    { title: "AI Interview Interface", img: "/ss1.png", label: "Mock Session" },
    { title: "Resume Builder", img: "/ss2.png", label: "CV Generation" },
    { title: "Market Analytics", img: "/ss3.png", label: "Job Trends" },
    { title: "CV writing", img: "/ss4.png", label: "CV writing" }
  ];

  useEffect(() => {
    setMounted(true);
  }, []);

  const nextSlide = () => setCurrentIndex((prev) => (prev === screens.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentIndex((prev) => (prev === 0 ? screens.length - 1 : prev - 1));

  if (!mounted) return <div className="w-full h-screen bg-[#0a0a0a]" />;

  return (
    <div className="w-full h-screen bg-[#0a0a0a] flex items-center justify-center p-2 text-white overflow-hidden relative font-sans">
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[60%] h-[60%] bg-blue-600/[0.07] blur-[150px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-[60%] h-[60%] bg-indigo-600/[0.07] blur-[150px] rounded-full"></div>
      </div>

      <div className="z-10 w-full h-full flex flex-col max-w-[98%] max-h-[96%]">
        
        {/* Compact Top Bar - Keeps focus on image */}
        <div className="flex justify-between items-center mb-3 px-6">
          <div className="flex items-center gap-4">
             <span className="bg-blue-600 text-[10px] font-black px-2 py-0.5 rounded tracking-tighter">PREVIEW</span>
             <h2 className="text-2xl md:text-3xl font-black tracking-tighter uppercase text-white/90">
               {screens[currentIndex].title}
             </h2>
          </div>
          <div className="flex items-center gap-6">
             <div className="hidden md:flex flex-col items-end">
                <p className="text-blue-500 text-[9px] font-black tracking-[0.3em] uppercase">Phase 01</p>
                <p className="text-gray-500 text-[10px] font-mono uppercase tracking-widest">System Architecture</p>
             </div>
          </div>
        </div>

        {/* Max-Size Image Container */}
        <div className="relative flex-grow group w-full h-full overflow-hidden rounded-3xl border border-white/5 bg-black/40 backdrop-blur-sm">
          
          {screens.map((ss, i) => (
            <div 
              key={i}
              className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                i === currentIndex ? "opacity-100 scale-100" : "opacity-0 scale-[1.01] pointer-events-none"
              }`}
            >
              {/* The Image - Maximized for Clarity */}
              <img 
                src={ss.img} 
                alt={ss.title}
                className="w-full h-full object-contain brightness-105 contrast-[1.05]" // Boosts clarity and fits perfectly
                onError={(e) => { e.currentTarget.src = `https://placehold.co/1920x1080/000/fff?text=${ss.title}`; }}
              />
              
              {/* Subtle Corner Label */}
              <div className="absolute bottom-10 right-10 flex items-center gap-3">
                  <div className="h-0.5 w-8 bg-blue-600"></div>
                  <span className="text-[11px] font-black uppercase tracking-[0.4em] text-white/40">
                      {ss.label}
                  </span>
              </div>
            </div>
          ))}

          {/* Invisible Navigation Click-Zones */}
          <div className="absolute inset-y-0 left-0 w-1/6 cursor-w-resize z-20" onClick={prevSlide}></div>
          <div className="absolute inset-y-0 right-0 w-1/6 cursor-e-resize z-20" onClick={nextSlide}></div>

          {/* Large Floating Controls */}
          <button 
            onClick={prevSlide}
            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/60 hover:bg-blue-600 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center transition-all z-30 opacity-0 group-hover:opacity-100"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/60 hover:bg-blue-600 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center transition-all z-30 opacity-0 group-hover:opacity-100"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>

        {/* High-Tech Dot Progress Bar */}
        <div className="flex justify-center items-center gap-3 py-4">
          {screens.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`transition-all duration-500 rounded-full ${
                i === currentIndex 
                ? "w-10 h-1 bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,1)]" 
                : "w-2 h-1 bg-white/10 hover:bg-white/30"
              }`}
            />
          ))}
        </div>

      </div>
    </div>
  )
}