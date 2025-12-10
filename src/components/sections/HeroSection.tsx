"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function HeroSection() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const title = el.querySelector(".hero-title");
            gsap.fromTo(
              title,
              { y: 20, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" }
            );
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="groupe"
      className="relative min-h-screen flex items-end text-white"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/Hero.jpeg')",
          }}
        />
      </div>

      {/* Geometric Pattern Overlay - Diamond/Grid Pattern */}
      <div className="absolute inset-0 z-[1] opacity-[0.15]">
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id="diagonal-grid"
              x="0"
              y="0"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <line
                x1="0"
                y1="0"
                x2="60"
                y2="60"
                stroke="white"
                strokeWidth="0.3"
                opacity="0.6"
              />
              <line
                x1="60"
                y1="0"
                x2="0"
                y2="60"
                stroke="white"
                strokeWidth="0.3"
                opacity="0.6"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#diagonal-grid)" />
        </svg>
      </div>

      {/* Content - Positioned at bottom left */}
      <div className="container mx-auto px-8 md:px-12 pb-16 md:pb-24 lg:pb-32 relative z-10">
        <div className="max-w-5xl">
         

          {/* Large bold text - "d'infrastructures stratégiques" - spans 2 lines */}
          <h2 className="hero-title   ml-6 md:mb-18 leading-[1.2] text-white">
          Plus de 50 ans
          <br />
            d'infrastructures stratégiques
            <br />
            au service de nos clients et partenaires

          </h2>

          {/* Medium text - "au service..." - spans 2 lines */}
        
        </div>
      </div>

      {/* Scroll Indicator - positioned at bottom left */}
      <div className="absolute bottom-6 md:bottom-8 left-6 md:left-12 z-10 flex items-center gap-3">
        <div className="w-13 h-13 md:w-15 md:h-15 border border-white rounded-full flex items-center justify-center">
          <svg
            className="w-3 h-3 md:w-4 md:h-4 text-white animate-bounce"
            fill="none"
            stroke="#ffa900"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
        <span className="text-white text-xs md:text-sm font-medium tracking-wide">
          Le Groupe
        </span>
      </div>
    </section>
  );
}
