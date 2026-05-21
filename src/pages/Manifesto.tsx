import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';

export default function Manifesto() {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0D0D12] text-[#FAF8F5] transition-colors duration-300 ease-in-out relative overflow-hidden">
      {/* Noise Texture */}
      <svg className="pointer-events-none fixed isolate z-50 opacity-[0.04] mix-blend-soft-light" width="100%" height="100%">
        <filter id="pedestal-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#pedestal-noise)" />
      </svg>
      <Header />

      <main className="relative z-10 pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        {/* Botão de Voltar Estratégico */}
        <div className="max-w-4xl mx-auto mb-8">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-[#C9A84C] hover:text-[#FAF8F5] transition-colors font-medium"
          >
            <ArrowLeft size={20} />
            <span>Voltar para o Portal</span>
          </Link>
        </div>

        <div className="max-w-4xl mx-auto p-4 sm:p-8 md:p-12 rounded-2xl md:rounded-[2.5rem] border border-[#C9A84C]/20 bg-[#111118] shadow-2xl relative overflow-hidden">
          {/* Inner glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[radial-gradient(ellipse_at_top_right,rgba(201,168,76,0.1)_0%,transparent_70%)] pointer-events-none" />

          <p className="text-sm font-bold tracking-widest uppercase mb-4 font-['Inter'] text-[#C9A84C] relative z-10">O Manifesto</p>
          <h1 className="text-3xl md:text-5xl font-bold mb-8 leading-tight font-['Playfair_Display'] text-[#FAF8F5] relative z-10">
            O Realismo Esperançoso:<br />
            <span className="text-[#C9A84C]">A Gestão sem Palco.</span>
          </h1>

          <div className="space-y-6 text-[#D0C5B2] text-lg leading-relaxed relative z-10 font-['Inter']">
            <p>O mercado atual está adoecido pela ilusão do palco. Uma geração inteira de líderes foi condicionada a acreditar que o sucesso é um espetáculo indolor, onde o objetivo principal é a métrica de vaidade, o aplauso fácil e a fuga do desconforto.</p>

            <p>Nós rejeitámos esse guião.</p>

            <p>A maior tragédia da gestão moderna é a crença de que a pressão é um erro do sistema, quando, na verdade, é o motor da metamorfose. Quem foge da dor do crescimento, estagna na ilusão da segurança.</p>

            <div className="my-6 md:my-12 p-4 sm:p-8 rounded-2xl sm:rounded-3xl border-l-4 border-[#C9A84C] bg-[#C9A84C]/[0.04]">
              <h2 className="text-2xl font-bold mb-4 text-[#FAF8F5] font-['Playfair_Display']">A Lição do Mandacaru</h2>
              <p className="mb-4">No sertão do Nordeste brasileiro, existe o maior arquétipo de alta gestão e antifragilidade já desenhado pela natureza: o Mandacaru. Ele não chora a ausência de chuva. Ele não se vitimiza pela escassez do ambiente. Ele usa a extrema pressão climática e a aridez do solo para reter água, criar espinhos de proteção e, no pico da seca, dar a flor mais bela da caatinga.</p>
              <p>O Mandacaru não sobrevive <em className="italic">apesar</em> do caos. Ele prospera <em className="italic">através</em> dele.</p>
            </div>

            <p>Essa é a essência do <strong className="text-[#FAF8F5]">Mentalidade em Cena</strong>. Não somos motivacionais. Não vendemos atalhos. Nós destilamos o Soro da Realidade.</p>

            <blockquote className="my-6 md:my-12 text-xl sm:text-2xl md:text-3xl font-light italic leading-snug text-[#C9A84C] font-['Playfair_Display']">
              "O otimista é um tolo. O pessimista, um chato. Bom mesmo é ser um realista esperançoso."<br />
              <span className="text-sm font-bold uppercase tracking-widest text-zinc-500 mt-4 block font-['Inter']">— Ariano Suassuna</span>
            </blockquote>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6 md:my-12">
              <div className="p-6 rounded-2xl border border-white/5 bg-[#0D0D12]/50">
                <h3 className="font-bold text-[#FAF8F5] mb-2 font-['Playfair_Display'] text-xl">O Otimista (O Tolo)</h3>
                <p className="text-sm text-[#D0C5B2]">Ignora os dados. Acredita que o negócio vai prosperar apenas porque trabalha muito, cego à granada que já caiu no centro da sala de reuniões.</p>
              </div>
              <div className="p-6 rounded-2xl border border-white/5 bg-[#0D0D12]/50">
                <h3 className="font-bold text-[#FAF8F5] mb-2 font-['Playfair_Display'] text-xl">O Pessimista (O Chato)</h3>
                <p className="text-sm text-[#D0C5B2]">Fica paralisado pelos dados. Confunde a dor natural do crescimento com o colapso estrutural. Interrompe a metamorfose a meio.</p>
              </div>
              <div className="p-6 rounded-2xl border border-[#C9A84C]/40 bg-[#C9A84C]/[0.04]">
                <h3 className="font-bold mb-2 text-[#C9A84C] font-['Playfair_Display'] text-xl">O Realista Esperançoso</h3>
                <p className="text-sm text-[#FAF8F5]">Olha para a realidade nua e crua. Usa o <em>OODA Loop</em> para processar o caos. Lê a dor como um dado, protege a sua equipa e toma a decisão no escuro.</p>
              </div>
            </div>

            <p>Se procura holofotes e soluções mágicas, está no portal errado.</p>

            <p>Mas se é o líder que aceita atirar-se sobre a granada para proteger a sua equipa. Se entende que o verdadeiro poder opera nas sombras, longe do palco corporativo. E se está disposto a olhar para o seu painel de dados e não parar quando a dor do crescimento chegar...</p>

            <p className="text-xl font-bold text-[#FAF8F5] mt-8 font-['Playfair_Display']">Bem-vindo à trincheira. O filme está apenas a começar.</p>
          </div>
        </div>
      </main>
    </div>
  );
}