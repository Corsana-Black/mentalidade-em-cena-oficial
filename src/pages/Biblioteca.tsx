import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from "@/components/Header";
import { BookOpen } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function Biblioteca() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".archive-anim", {
      y: 40,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: "power3.out",
    });
  }, { scope: containerRef });

  const categories = [
    {
      title: "Estratégia",
      description: "Foco em tomada de decisão, Loop OODA e execução.",
      link: "/?category=Estratégia" 
    },
    {
      title: "Liderança",
      description: "Gestão de equipes, cultura e o preço do protagonismo.",
      link: "/?category=Liderança"
    },
    {
      title: "Comportamento",
      description: "Psicologia do fundador, crenças limitantes e mentalidade.",
      link: "/?category=Comportamento"
    },
    {
      title: "Vendas",
      description: "Engenharia de pitch, tração e posicionamento de mercado.",
      link: "/?category=Vendas"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0D0D12] text-[#FAF8F5] transition-colors duration-300 relative overflow-x-hidden" ref={containerRef}>
      {/* Noise Texture */}
      <svg className="pointer-events-none fixed isolate z-50 w-full h-full opacity-[0.05] mix-blend-overlay">
        <filter id="bib-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#bib-noise)" />
      </svg>
      
      <Header />
      
      <div className="mx-auto max-w-5xl px-4 sm:px-6 md:px-8 relative z-10 pt-32 pb-24">
        <div className="archive-anim mb-16 flex flex-col items-center gap-5 text-center">
          <div className="h-16 w-16 bg-[#C9A84C]/10 rounded-full flex items-center justify-center border border-[#C9A84C]/30 shadow-[0_0_30px_rgba(201,168,76,0.15)]">
            <BookOpen className="h-8 w-8 text-[#C9A84C]" />
          </div>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#FAF8F5] mt-4">
            O Acervo de Inteligência
          </h1>
          <p className="text-[#FAF8F5]/60 max-w-2xl mx-auto font-light text-sm sm:text-base md:text-lg italic mt-2" style={{ fontFamily: "'Inter', sans-serif" }}>
            Arquivos de estratégia e liderança. O conhecimento tático do Mentalidade em Cena está totalmente catalogado e aberto aqui.
          </p>
          <div className="h-[1px] w-24 bg-[#C9A84C]/40 my-6 mx-auto"></div>
        </div>

        {/* Grid de Categorias Sem Trava de Usuário */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-16">
          {categories.map((cat, index) => (
            <div 
              key={index} 
              className="archive-anim bg-[#111118] border border-[#C9A84C]/10 rounded-2xl md:rounded-[2.5rem] p-6 sm:p-8 md:p-12 relative overflow-hidden flex flex-col justify-between group hover:border-[#C9A84C]/30 transition-colors duration-500 shadow-2xl"
            >
              <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#C9A84C]/20 to-transparent"></div>
              
              <div className="mb-10">
                <h3 className="text-2xl sm:text-3xl font-bold font-serif text-[#FAF8F5] mb-4 group-hover:text-[#C9A84C] transition-colors duration-500">
                  {cat.title}
                </h3>
                <p className="text-[#FAF8F5]/60 text-sm sm:text-base leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {cat.description}
                </p>
              </div>

              <Link 
                to={cat.link}
                className="inline-flex items-center justify-center w-full bg-[#0D0D12] hover:bg-[#C9A84C] border border-[#C9A84C]/20 hover:border-[#C9A84C] text-[#FAF8F5] hover:text-[#0D0D12] text-xs font-bold tracking-[0.2em] uppercase py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-[1.03]"
                style={{ transitionTimingFunction: "cubic-bezier(0.25, 0.46, 0.45, 0.94)" }}
              >
                Explorar Arquivos
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
