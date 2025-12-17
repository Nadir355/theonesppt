'use client'

import { useState, useEffect } from 'react'

export default function Slide9() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-full h-screen bg-[#0a0a0a]" />;

  const techCategories = [
    {
      title: "User Interface",
      techs: ["React.js", "Tailwind CSS", "shadcn/ui", "Lucide Icons"],
      icon: "🎨",
      accent: "from-blue-500/20"
    },
    {
      title: "Core Infrastructure",
      techs: ["Next.js (App Router)", "Prisma ORM", "Neon (PostgreSQL)", "Vercel Hosting"],
      icon: "⚙️",
      accent: "from-indigo-500/20"
    },
    {
      title: "Logic & Intelligence",
      techs: ["Gemini 1.5 Flash AI", "Inngest (Cron Jobs)", "Serverless Functions", "Automated Crawling"],
      icon: "⚡",
      accent: "from-purple-500/20"
    }
  ];

  return (
    <div className="w-full min-h-screen md:h-screen bg-[#0a0a0a] flex items-center justify-center p-4 md:p-8 text-white overflow-x-hidden relative font-sans">
      
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[40%] h-[40%] bg-blue-600/5 blur-[100px] md:blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-[40%] h-[40%] bg-indigo-600/5 blur-[100px] md:blur-[120px] rounded-full"></div>
      </div>

      <div className="z-10 w-full max-w-5xl py-10 md:py-0">
        
        {/* Header Section */}
        <div className="mb-8 md:mb-12 text-center md:text-left">
          <p className="text-blue-500 text-[10px] md:text-[11px] font-black tracking-[0.4em] uppercase mb-1.5 opacity-80">
            07 — Deep Dive
          </p>
          <h2 className="text-3xl md:text-[2.75rem] font-black tracking-tighter leading-none">
            Implementation <span className="text-blue-600 italic font-serif">Details</span>
          </h2>
          <div className="h-1 w-20 bg-blue-600 mx-auto md:mx-0 mt-3 rounded-full shadow-[0_0_10px_rgba(37,99,235,0.5)]"></div>
        </div>

        {/* Tech Detail Cards - Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-5 mb-8 md:mb-10">
          {techCategories.map((cat, i) => (
            <div key={i} className={`bg-gradient-to-br ${cat.accent} to-transparent border border-white/10 rounded-2xl p-4 md:p-5 lg:p-6 backdrop-blur-md group hover:border-blue-500/40 transition-all duration-300`}>
              <div className="flex items-center md:block gap-4 mb-3 md:mb-4">
                <div className="text-2xl group-hover:scale-110 transition-transform origin-left shrink-0">
                  {cat.icon}
                </div>
                <h3 className="text-[12px] md:text-sm font-black text-white uppercase tracking-widest md:border-b md:border-white/5 md:pb-2 md:mt-2">
                  {cat.title}
                </h3>
              </div>
              
              <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-2.5 gap-x-2">
                {cat.techs.map((t, idx) => (
                  <li key={idx} className="flex items-center gap-2 md:gap-3 group/item">
                    <div className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-blue-600 shrink-0"></div>
                    <span className="text-[11px] md:text-[13px] text-gray-400 group-hover/item:text-white transition-colors truncate">
                      {t}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        

        {/* Automation Highlight - Mobile Responsive */}
        <div className="bg-white/[0.02] border border-white/5 p-4 md:p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="hidden xs:block p-2 bg-blue-600/20 rounded-lg text-blue-400 font-mono text-[10px] font-bold shrink-0">
              CRON
            </div>
            <div>
              <h4 className="text-[13px] md:text-sm font-bold">Automation Engine</h4>
              <p className="text-[11px] md:text-[12px] text-gray-500 leading-tight">Inngest handles weekly industry insight gathering & database sync.</p>
            </div>
          </div>
          <div className="shrink-0 px-4 py-1.5 rounded-full border border-blue-500/30 text-[9px] md:text-[10px] font-black uppercase tracking-widest text-blue-400 animate-pulse bg-blue-500/5">
            Active Workflow
          </div>
        </div>

      </div>
    </div>
  )
}