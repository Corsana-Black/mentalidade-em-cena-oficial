import { useState, useRef } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Send } from "lucide-react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".newsletter-anim", {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 85%",
      }
    });
  }, { scope: containerRef });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    try {
      const { error } = await supabase
        .from('newsletter')
        .insert([{ email }]);

      if (error) {
        if (error.code === '23505') {
          toast.error("Este e-mail já está inscrito!");
        } else {
          toast.error("Ocorreu um erro. Tente novamente.");
        }
      } else {
        toast.success("Bem-vindo ao acervo confidencial.");
        setEmail("");
      }
    } catch (err) {
      toast.error("Erro inesperado. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      ref={containerRef}
      className="relative overflow-hidden rounded-2xl md:rounded-[2.5rem] bg-[#0D0D12] border border-[#C9A84C]/20 p-6 sm:p-10 md:p-16 text-center shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
    >
      {/* SVG Turbulence Noise */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.05] pointer-events-none mix-blend-overlay">
        <filter id="noiseFilter">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>

      <div className="relative z-10 max-w-2xl mx-auto">
        <h3 className="newsletter-anim font-serif text-2xl md:text-4xl lg:text-5xl text-[#FAF8F5] mb-4 tracking-tight">
          Acesse o Inacessível
        </h3>
        <p className="newsletter-anim text-[#FAF8F5]/60 text-sm sm:text-base md:text-lg mb-6 md:mb-10 max-w-lg mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
          Receba ensaios profundos e análises táticas que não publicamos na superfície. Sem spam. Apenas cinema e alta performance.
        </p>

        <form onSubmit={handleSubmit} className="newsletter-anim flex flex-col md:flex-row gap-4 items-center justify-center max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Seu melhor e-mail"
            required
            disabled={isLoading}
            className="w-full h-14 bg-transparent border border-[#FAF8F5]/20 rounded-2xl px-6 text-[#FAF8F5] placeholder:text-[#FAF8F5]/40 focus:outline-none focus:border-[#C9A84C] transition-colors font-medium"
            style={{ fontFamily: "'Inter', sans-serif" }}
          />
          <Button 
            type="submit" 
            disabled={isLoading}
            className="w-full md:w-auto h-14 px-8 bg-[#C9A84C] text-[#0D0D12] hover:bg-[#b0923e] rounded-2xl font-bold tracking-wide transition-transform hover:scale-[1.03]"
            style={{ transitionTimingFunction: "cubic-bezier(0.25, 0.46, 0.45, 0.94)" }}
          >
            {isLoading ? (
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#C9A84C] border-t-[#0D0D12]" />
            ) : (
              <>
                <span>Inscrever</span>
                <Send className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Newsletter;
