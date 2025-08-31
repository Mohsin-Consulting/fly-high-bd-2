"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { useEffect, useState } from "react";

export default function ParallaxMotivation() {
  const { t } = useLanguage();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-[50vh] overflow-hidden">
      {/* Parallax Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('data:image/svg+xml,${encodeURIComponent(`
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
              <defs>
                <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style="stop-color:#87CEEB;stop-opacity:1" />
                  <stop offset="100%" style="stop-color:#4682B4;stop-opacity:1" />
                </linearGradient>
              </defs>
              <!-- Sky -->
              <rect width="1200" height="800" fill="url(#skyGrad)"/>
              <!-- Clouds -->
              <ellipse cx="200" cy="150" rx="60" ry="30" fill="white" opacity="0.8"/>
              <ellipse cx="180" cy="140" rx="40" ry="20" fill="white" opacity="0.8"/>
              <ellipse cx="220" cy="140" rx="35" ry="18" fill="white" opacity="0.8"/>
              <ellipse cx="800" cy="100" rx="80" ry="40" fill="white" opacity="0.7"/>
              <ellipse cx="770" cy="90" rx="50" ry="25" fill="white" opacity="0.7"/>
              <ellipse cx="830" cy="90" rx="45" ry="23" fill="white" opacity="0.7"/>
              <!-- Airplane -->
              <g transform="translate(600,200)">
                <path d="M0,0 L40,0 L45,-5 L50,-5 L55,0 L60,0 L58,3 L55,5 L50,5 L45,5 L40,0 Z" fill="white"/>
                <path d="M20,-2 L35,-15 L40,-15 L25,-2 Z" fill="white"/>
                <path d="M20,2 L35,15 L40,15 L25,2 Z" fill="white"/>
                <path d="M50,0 L65,-8 L70,-8 L55,0 Z" fill="white"/>
              </g>
              <!-- Mountains -->
              <polygon points="0,600 200,400 400,500 600,350 800,450 1000,300 1200,400 1200,800 0,800" fill="#2E8B57" opacity="0.6"/>
              <polygon points="100,700 300,500 500,600 700,450 900,550 1100,400 1200,500 1200,800 0,800" fill="#228B22" opacity="0.7"/>
            </svg>
          `)})`,
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      />

      {/* Content Overlay */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="text-center text-white px-4 max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            {t("parallaxMotivationTitle")}
          </h2>
          <p className="text-xl md:text-2xl font-medium opacity-90 leading-relaxed">
            {t("parallaxMotivationSubtitle")}
          </p>

          {/* Call to Action Button */}
          <div className="mt-8">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg cursor-pointer">
              {t("bookConsultation")}
            </button>
          </div>
        </div>
      </div>

      {/* Gradient Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/20"></div>
    </section>
  );
}
