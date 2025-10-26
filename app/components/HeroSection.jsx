'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const slides = [
  {
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&h=1080&fit=crop&q=90',
    alt: 'Nigerian students in a classroom'
  },
];

  useEffect(() => {
    if (!isPlaying) return;
    
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [isPlaying, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${slide.image})`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/95 via-emerald-900/85 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-transparent to-transparent"></div>
          </div>
        ))}
      </div>

      <div className="relative h-full flex items-center z-10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
          <div className="max-w-4xl space-y-8">
            <div className="space-y-4">
              <h2 className="text-cream/90 text-xl sm:text-2xl font-light tracking-widest uppercase animate-slide-up">
                Welcome to Excellence
              </h2>
              <h1 className="text-4xl sm:text-6xl lg:text-8xl font-black text-cream leading-tight animate-slide-up-delay-1" style={{textShadow: '0 4px 20px rgba(0,0,0,0.5)'}}>
                KINGS KIDS
              </h1>
              <div className="h-2 w-32 bg-gradient-to-r from-cream via-emerald-300 to-transparent animate-slide-up-delay-2"></div>
            </div>

            <p className="text-2xl sm:text-4xl font-bold text-emerald-200 tracking-wide animate-slide-up-delay-2 drop-shadow-lg">
              WE ARE EXCELLENT, DISCIPLINED & SECURED
            </p>

            <p className="text-base sm:text-lg lg:text-xl text-cream/95 max-w-3xl leading-relaxed animate-slide-up-delay-3 drop-shadow-md font-light">
              Kings Kids Comprehensive Secondary School is a distinguished institution in Upper Meniru, Enugu, 
              renowned for its dedication to academic excellence and holistic development through rigorous curriculum, 
              innovative teaching methods, and strong focus on extracurricular activities.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-6 animate-slide-up-delay-4">
              <Link
                href="/admission"
                className="group relative px-10 py-5 bg-cream text-emerald-900 font-bold text-lg rounded-xl overflow-hidden transition-all duration-300 transform hover:scale-105 hover:shadow-2xl text-center"
              >
                <span className="relative z-10">APPLY NOW</span>
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-100 to-cream transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
              </Link>

              <Link
                href="/about"
                className="group px-10 py-5 bg-emerald-700/80 backdrop-blur-sm text-cream font-bold text-lg rounded-xl transition-all duration-300 transform hover:scale-105 hover:bg-emerald-600 hover:shadow-2xl border-2 border-cream/50 hover:border-cream text-center"
              >
                VISIT US
              </Link>

              <Link
                href="/admission"
                className="group px-10 py-5 bg-transparent text-cream font-bold text-lg rounded-xl transition-all duration-300 transform hover:scale-105 hover:bg-emerald-800/50 backdrop-blur-sm border-2 border-cream hover:shadow-2xl text-center"
              >
                ENQUIRE
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 sm:bottom-12 left-6 sm:left-12 z-20 flex items-center gap-4">
        <button
          onClick={togglePlay}
          className="p-3 sm:p-4 bg-emerald-800/70 hover:bg-emerald-700 text-cream rounded-full transition-all backdrop-blur-md shadow-xl hover:scale-110"
          aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
        >
          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
        </button>

        <div className="flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                index === currentSlide 
                  ? 'bg-cream w-12 h-3 shadow-lg' 
                  : 'bg-cream/40 hover:bg-cream/70 w-3 h-3'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <button
        onClick={prevSlide}
        className="hidden sm:flex absolute left-6 top-1/2 -translate-y-1/2 p-4 bg-emerald-800/60 hover:bg-emerald-700/90 text-cream rounded-full transition-all backdrop-blur-md z-20 shadow-xl hover:scale-110"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-7 h-7" />
      </button>

      <button
        onClick={nextSlide}
        className="hidden sm:flex absolute right-6 top-1/2 -translate-y-1/2 p-4 bg-emerald-800/60 hover:bg-emerald-700/90 text-cream rounded-full transition-all backdrop-blur-md z-20 shadow-xl hover:scale-110"
        aria-label="Next slide"
      >
        <ChevronRight className="w-7 h-7" />
      </button>

      <style jsx>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-slide-up {
          animation: slide-up 0.8s ease-out;
        }
        
        .animate-slide-up-delay-1 {
          animation: slide-up 0.8s ease-out 0.2s backwards;
        }
        
        .animate-slide-up-delay-2 {
          animation: slide-up 0.8s ease-out 0.4s backwards;
        }
        
        .animate-slide-up-delay-3 {
          animation: slide-up 0.8s ease-out 0.6s backwards;
        }
        
        .animate-slide-up-delay-4 {
          animation: slide-up 0.8s ease-out 0.8s backwards;
        }
      `}</style>
    </div>
  );
}