'use client'
import { useState, useEffect } from 'react'

// Importing all 12 slides
import Slide1 from './slides/Slide1'
import Slide2 from './slides/Slide2'
import Slide3 from './slides/Slide3'
import Slide4 from './slides/Slide4'
import Slide5 from './slides/Slide5'
import Slide6 from './slides/Slide6'
import Slide7 from './slides/Slide7'
import Slide8 from './slides/Slide8'
import Slide9 from './slides/Slide9'
import Slide10 from './slides/Slide10'
import Slide11 from './slides/Slide11'
import Slide12 from './slides/Slide12'

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(1)
  const totalSlides = 12

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        setCurrentSlide((prev) => Math.min(prev + 1, totalSlides))
      }
      if (e.key === 'ArrowLeft') {
        setCurrentSlide((prev) => Math.max(prev - 1, 1))
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Helper function to render the current slide
  const renderSlide = () => {
    switch (currentSlide) {
      case 1: return <Slide1 />
      case 2: return <Slide2 />
      case 3: return <Slide3 />
      case 4: return <Slide4 />
      case 5: return <Slide5 />
      case 6: return <Slide6 />
      case 7: return <Slide7 />
      case 8: return <Slide8 />
      case 9: return <Slide9 />
      case 10: return <Slide10 />
      case 11: return <Slide11 />
      case 12: return <Slide12 />
      default: return <Slide1 />
    }
  }

  return (
    <div className="relative overflow-hidden h-screen w-screen bg-[#0a0a0a]">
      {/* Slide Content with smooth Fade-in effect */}
      <div className="h-full w-full transition-opacity duration-500 ease-in-out">
        {renderSlide()}
      </div>

      {/* Modern Gray Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10">
        <div 
          className="h-full bg-gray-400 transition-all duration-500 ease-out shadow-[0_0_10px_rgba(255,255,255,0.2)]" 
          style={{ width: `${(currentSlide / totalSlides) * 100}%` }}>
        </div>
      </div>

      {/* Bottom Counter (Minimalist) */}
      <div className="absolute bottom-4 right-6 text-gray-600 font-mono text-[10px] tracking-widest uppercase">
        {currentSlide.toString().padStart(2, '0')} / {totalSlides}
      </div>

      {/* Invisible Navigation Zones */}
      <div 
        className="absolute inset-y-0 left-0 w-16 cursor-w-resize z-50" 
        onClick={() => setCurrentSlide(p => Math.max(p - 1, 1))}
      />
      <div 
        className="absolute inset-y-0 right-0 w-16 cursor-e-resize z-50" 
        onClick={() => setCurrentSlide(p => Math.min(p + 1, totalSlides))}
      />
    </div>
  )
}