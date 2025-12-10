"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function AboutSection() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const items = el.querySelectorAll("h2, h3, p");
          gsap.fromTo(
            items,
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.08, duration: 0.7, ease: "power3.out" }
          );
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.18 });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-white py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Le Groupe
          </h2>
          <h3 className="text-2xl md:text-3xl font-semibold text-gray-700 mb-6">
            N°1 du BTP et des infrastructures stratégiques
          </h3>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            Depuis 1971, ERB accompagne la transformation du territoire
            national et contribue au rayonnement sur le continent africain.
            Partout où le pays avance, ERB est présente pour bâtir les
            infrastructures qui soutiennent son essor et renforcent son
            intégration régionale.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            Le Groupe réalise des projets à forte valeur stratégique et
            symbolique ainsi que des infrastructures, pensées pour durer,
            connectées aux besoins du présent et aux ambitions du futur.
          </p>
          <p className="text-xl font-semibold text-gray-800 mt-8">
            Ready For 2030, and beyond
          </p>
        </div>
      </div>
    </section>
  );
}

