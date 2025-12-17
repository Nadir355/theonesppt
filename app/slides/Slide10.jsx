'use client'

import { useState, useEffect } from 'react'

export default function Slide10() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-full h-screen bg-[#0a0a0a]" />;

  const futureGoals = [
    {
      title: "AI Career Chatbot",
      desc: "Personalized 24/7 career assistant for instant guidance and query resolution.",
      icon: "🤖",
      tag: "Intelligence"
    },
    {
      title: "Deep Integration",
      desc: "Live sync with LinkedIn and major job portal APIs for real-time tracking.",
      icon: "🔗",
      tag: "Ecosystem"
    },
    {
      title: "Voice Intelligence",
      desc: "AI-powered voice interviews to simulate real-world speech patterns.",
      icon: "🎙️",
      tag: "Innovation"
    },
    {
      title: "Mobile Ecosystem",
      desc: "Dedicated iOS & Android applications for quick prep and instant alerts.",
      icon: "📱",
      tag: "Access"
    }
  ];

  return (
    <div className="w-full min-h-screen md:h-screen bg-[#0a0a0a] flex items-center justify-center p-4 md:p-8 text-white overflow-x-hidden relative font-sans">
      
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-blue-600/5 blur-[100px] rounded-full"></div>
      </div>

      <div className="z-10 w-full max-w-5xl py-10 md:py-0">
        
        {/* Header Section */}
        <div className="mb-8 md:mb-14 text-center md:text-left">
          <p className="text-blue-500 text-[10px] md:text-[11px] font-black tracking-[0.4em] uppercase mb-2 opacity-80">
            08 — Future Roadmap
          </p>
          <h2 className="text-3xl md:text-[2.75rem] font-black tracking-tighter leading-none italic">
            Strategic <span className="text-blue-600 not-italic">Enhancements</span>
          </h2>
          <div className="h-1 w-20 bg-blue-600 mx-auto md:mx-0 mt-4 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.4)]"></div>
        </div>

        {/* Roadmap Grid - Responsive Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 lg:gap-5 mb-10">
          {futureGoals.map((item, i) => (
            <div key={i} className="group relative bg-white/[0.03] border border-white/10 p-4 md:p-5 rounded-2xl hover:bg-white/[0.06] hover:border-blue-500/40 transition-all duration-300 flex md:flex-col items-start gap-4 md:gap-0">
              <div className="flex items-center justify-between w-full md:mb-3">
                <div className="text-2xl group-hover:scale-110 transition-transform shrink-0">{item.icon}</div>
                <span className="text-[8px] md:text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded bg-blue-600/10 text-blue-400 border border-blue-500/20">
                  {item.tag}
                </span>
              </div>
              <div className="text-left">
                <h3 className="text-[14px] md:text-lg font-bold text-white mb-1 md:mb-2 group-hover:text-blue-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-[11px] md:text-[13px] text-gray-400 leading-relaxed md:pr-4">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        

        {/* Vision Statement - Responsive Size */}
        <div className="mt-8 text-center border-t border-white/5 pt-8">
          <p className="text-[10px] md:text-xs text-gray-500 uppercase tracking-[0.2em] md:tracking-[0.3em] italic">
            "Evolutionizing the bridge between <span className="text-white">Education</span> and <span className="text-blue-500">Employment</span>"
          </p>
        </div>

      </div>
    </div>
  )
}