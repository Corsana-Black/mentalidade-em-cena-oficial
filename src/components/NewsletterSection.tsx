import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";

const NewsletterSection = () => {
  return (
    <section className="relative py-24 bg-[#0D0D12] border-t border-[#C9A84C]/10 overflow-hidden">
      {/* Glow sutil de fundo para dar profundidade */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(201,168,76,0.05)_0%,_transparent_70%)] pointer-events-none" />

      <div className="max-w-[750px] mx-auto px-6 text-center relative z-10">
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-[#C9A84C]/5 border border-[#C9A84C]/20">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9A84C]">Exclusivo</span>
        </div>
        
        <h2 className="font-serif text-4xl md:text-5xl text-[#FAF8F5] mb-6 tracking-tight">
          Receba Mentoria Cinematográfica
        </h2>
        
        <p className="text-zinc-500 text-lg mb-10 font-sans leading-relaxed">
          Análises semanais de filmes, séries e animes com lições práticas de empreendedorismo direto no seu e-mail.
        </p>

        <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
          <div className="relative flex-1 group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-600 transition-colors group-focus-within:text-[#C9A84C]" />
            <Input 
              type="email" 
              placeholder="seu@email.com" 
              className="h-14 pl-12 bg-[#111118] border-zinc-800 text-white rounded-2xl focus:border-[#C9A84C]/50 focus:ring-0 transition-all"
            />
          </div>
          <Button className="h-14 px-8 bg-[#C9A84C] text-[#0D0D12] hover:bg-[#b0923e] font-bold rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-lg shadow-[#C9A84C]/10">
            Inscrever
          </Button>
        </form>
      </div>
    </section>
  );
};

export default NewsletterSection;