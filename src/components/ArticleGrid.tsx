import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ArticleCard from "@/components/ArticleCard";
import { Library } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ArticleGridProps {
  articles: any[];
}

const ArticleGrid = ({ articles }: ArticleGridProps) => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Only animate cards — header title is always visible
      const cards = sectionRef.current?.querySelectorAll(".vitrine-card");
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.15,
            ease: "power3.out",
            clearProps: "all",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    },
    { scope: sectionRef, dependencies: [articles] }
  );

  return (
    <section
      ref={sectionRef}
      id="vitrine-premium"
      className="relative mx-auto max-w-screen-2xl px-4 sm:px-8 md:px-16 py-12 md:py-24"
    >

      {/* ── Section Header — always visible, no animation ── */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-20 gap-6">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <span className="font-label text-[0.65rem] tracking-[0.2em] uppercase text-[#C9A84C] border border-[#C9A84C]/30 px-3 py-1 rounded-full bg-[#C9A84C]/5">
              Exclusivo
            </span>
            <div className="flex items-center gap-2 px-3 py-1 bg-[#1B1B20] rounded-full border border-[#4D4637]/30">
              <span className="w-1.5 h-1.5 bg-[#E6C364] rounded-full animate-pulse"></span>
              <span className="font-label text-[0.65rem] tracking-wider uppercase text-[#D0C5B2]">Curadoria Ativa</span>
            </div>
          </div>
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-headline text-[#FAF8F5] tracking-tighter leading-[1.1]">
            A Vitrine <br /> Premium
          </h1>
        </div>

        <div className="max-w-md">
          <p className="text-[#D0C5B2] text-base md:text-lg leading-relaxed italic">
            Uma curadoria meticulosa de narrativas visuais e ensaios técnicos desenhados para a elite digital. Explore a convergência entre arte e performance.
          </p>
        </div>
      </div>

      {/* ── Cards Grid ── */}
      {articles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-12">
          {articles.map((a, i) => (
            <div key={a.id} className={`vitrine-card ${i === 3 ? 'md:col-span-2' : ''}`}>
              <ArticleCard article={a} index={i} isFeatured={i === 3} />
            </div>
          ))}
        </div>
      ) : (
        <div className="py-28 text-center animate-fade-in border border-dashed border-[#C9A84C]/[0.1] rounded-[3rem] bg-[#111118]/50 relative overflow-hidden shadow-xl">
          {/* Noise overlay for empty state */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E")`,
            }}
          />
          <div className="relative z-10 flex flex-col items-center gap-4">
            <div className="w-14 h-14 rounded-full border border-[#C9A84C]/15 flex items-center justify-center bg-[#C9A84C]/[0.03]">
              <Library className="h-5 w-5 text-[#C9A84C]/30" />
            </div>
            <p className="text-base text-zinc-500 font-sans font-light tracking-wide">
              Novas análises cinematográficas em breve.
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default ArticleGrid;
