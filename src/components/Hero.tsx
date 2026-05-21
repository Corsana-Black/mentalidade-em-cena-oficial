import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Hero = () => {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const tagRef = useRef<HTMLSpanElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const cornerTLRef = useRef<HTMLDivElement>(null);
  const cornerBRRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
          duration: 1.2,
        },
      });

      // ACT I — Cinematic reveal sequence
      tl.from(tagRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
      })
        .from(
          titleRef.current?.querySelectorAll(".hero-word") || [],
          {
            y: 80,
            opacity: 0,
            stagger: 0.08,
            duration: 1.2,
            ease: "power3.out",
          },
          "-=0.5"
        )
        .from(
          dividerRef.current,
          {
            scaleX: 0,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .from(
          subtitleRef.current,
          {
            y: 40,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.5"
        )
        // Decorative corners fade in
        .from(
          [cornerTLRef.current, cornerBRRef.current],
          {
            opacity: 0,
            scale: 0.8,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.6"
        );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="hero-section"
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#0D0D12]"
    >
      {/* Background Texture Layer */}
      <div
        className="absolute inset-0 z-0 opacity-15 grayscale mix-blend-overlay"
        style={{
          backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDexV9mNoNnF8i40K578tXiFnqiClpawNbhOZcUtOkLpjo4e1VDQC6ADj0-DjlSpZcRppN1_CP8BSzo_ieAAC09MuOoxm2T7dNVbaa-eBW_Pb4g-5zzpYGsqBTsjqaxUBBwgJCkCQrjsCBdoNmH6NaqFOd13XYP8nvx8KNLxx22w327r80itUTMdzLoeIi5q7U9vHA4UZEY_xUBBz5fT2MELHOcVOOuos9kl4CqkRhnBg-zhHGRSwA8tXWmRbHx0dCk34xXvRM0rQ')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      ></div>

      {/* Radial Glow */}
      <div className="absolute z-10 hero-glow w-full h-full pointer-events-none"></div>

      {/* Vertical Background Text (Signature Component) */}
      <div className="absolute right-12 top-0 bottom-0 flex flex-col justify-center items-center opacity-[0.03] select-none pointer-events-none whitespace-nowrap overflow-hidden hidden md:flex">
        <span className="font-headline text-[12rem] leading-none transform rotate-90">CINEMATOGRAPHIC</span>
      </div>

      {/* Content Container */}
      <div className="relative z-20 w-full max-w-6xl px-6 sm:px-12 flex flex-col items-center text-center">
        {/* Corner Accents - Hidden on very small mobile for a cleaner aesthetic */}
        <div ref={cornerTLRef} className="absolute -top-12 -left-2 sm:-left-4 corner-accent border-t border-l opacity-40 hidden sm:block"></div>
        <div className="absolute -top-12 -right-2 sm:-right-4 corner-accent border-t border-r opacity-40 hidden sm:block"></div>
        <div className="absolute -bottom-12 -left-2 sm:-left-4 corner-accent border-b border-l opacity-40 hidden sm:block"></div>
        <div className="absolute -bottom-12 -right-2 sm:-right-4 corner-accent border-b border-r opacity-40 hidden sm:block"></div>

        {/* Badge */}
        <div ref={tagRef} className="mb-6 md:mb-8 px-4 sm:px-6 py-1.5 border border-[#E6C364]/40 rounded-full">
          <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-[#E6C364] font-label">Editorial Cinematográfico</span>
        </div>

        {/* Title Section */}
        <h1 ref={titleRef} className="font-headline text-4xl sm:text-7xl md:text-9xl tracking-tighter leading-none mb-6 select-none flex flex-col md:block">
          <span className="hero-word text-[#FAF8F5]">Mentalidade</span>
          <span className="hero-word italic text-[#C9A84C] text-2xl sm:text-5xl md:text-7xl my-2 md:my-0 md:inline mx-4">em</span>
          <span className="hero-word gold-shimmer">Cena</span>
        </h1>

        {/* Divider */}
        <div ref={dividerRef} className="w-20 sm:w-24 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent mb-6 md:mb-8"></div>

        {/* Subtitle */}
        <p ref={subtitleRef} className="max-w-2xl text-sm sm:text-base md:text-lg text-[#d0c5b2] font-light leading-relaxed tracking-wide">
          Transformando filmes, séries, animes e doramas em lições poderosas de <span className="text-[#FAF8F5] font-medium">empreendedorismo</span> e <span className="text-[#FAF8F5] font-medium">carreira</span>.
        </p>

      </div>
    </section>
  );
};

export default Hero;
