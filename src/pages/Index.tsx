import { useState, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ArticleGrid from "@/components/ArticleGrid";
import ArticleCard from "@/components/ArticleCard";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";
import { categories, type Category } from "@/lib/articles";
import { Button } from "@/components/ui/button";
import { Eye, TrendingUp } from "lucide-react";
import { useEffect } from "react";
import { supabase } from "@/lib/supabase";
import type { Database } from "@/types/database.types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Index = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const activeCategory = categoryParam && categories.includes(categoryParam as Category) 
    ? (categoryParam as Category) 
    : "Todos";

  const [dbArticles, setDbArticles] = useState<Database['public']['Tables']['articles']['Row'][]>([]);

  useEffect(() => {
    if (categoryParam) {
      setTimeout(() => {
        const el = document.getElementById("articles");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 500);
    }
  }, [categoryParam]);

  // ── Supabase fetch (PRESERVED E APRIMORADO) ──
  useEffect(() => {
    const fetchArticles = async () => {
      // Teste direto solicitado pelo usuário
      const { data: testData, error: testError } = await supabase
        .from('articles')
        .select('*')
        .limit(3);
      console.log('TEST data:', testData);
      console.log('TEST error:', testError);
      console.log('SUPABASE URL:', import.meta.env.VITE_SUPABASE_URL);

      console.log('SUPABASE URL:', import.meta.env.VITE_SUPABASE_URL);
      let query = supabase.from('articles').select('*').order('created_at', { ascending: false });
      
      if (categoryParam && categories.includes(categoryParam as Category)) {
        query = query.eq('category', categoryParam);
      }
      
      const { data, error } = await query;
      console.log('articles fetch data:', data);
      console.log('articles fetch error:', error);
      if (!error && data) {
        setDbArticles(data);
      } else {
        setDbArticles([]);
      }
    };
    fetchArticles();
  }, [categoryParam]);

  const filtered = dbArticles;

  const latest = [...dbArticles].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).slice(0, 3);
  const popular = [...dbArticles].sort((a, b) => b.views - a.views).slice(0, 3);
  const top10 = [...dbArticles].sort((a, b) => b.views - a.views).slice(0, 10);

  // ── GSAP for secondary sections ──
  const sectionsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Animate section titles on scroll — cinematic fade-up
      const sectionTitles = sectionsRef.current?.querySelectorAll(".section-title");
      if (sectionTitles) {
        sectionTitles.forEach((title) => {
          gsap.from(title, {
            y: 40,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: title,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          });
        });
      }

      // Animate filter buttons — stagger entrance
      const filterBtns = sectionsRef.current?.querySelectorAll(".filter-btn");
      if (filterBtns && filterBtns.length > 0) {
        gsap.from(filterBtns, {
          y: 20,
          opacity: 0,
          stagger: 0.06,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: filterBtns[0],
            start: "top 90%",
            toggleActions: "play none none none",
          },
        });
      }

      // Animate sidebar
      const sidebar = sectionsRef.current?.querySelector(".sidebar-panel");
      if (sidebar) {
        gsap.from(sidebar, {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sidebar,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
      }

      // Stagger card entrances in editorial sections
      const editorialCards = sectionsRef.current?.querySelectorAll(".editorial-card");
      if (editorialCards && editorialCards.length > 0) {
        gsap.from(editorialCards, {
          y: 50,
          opacity: 0,
          stagger: 0.15,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: editorialCards[0],
            start: "top 80%",
            toggleActions: "play none none none",
          },
        });
      }
    },
    { scope: sectionsRef }
  );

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

      {/* ═══ ACT I: A Cena de Abertura ═══ */}
      <Hero />

      {/* ═══ MANIFESTO / CURADORIA ═══ */}
      <section className="py-16 md:py-32 px-4 sm:px-8 md:px-12 bg-[#0E0E13] overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
          <div className="md:col-span-5 relative">
            <div className="aspect-[4/5] bg-[#1b1b20] overflow-hidden relative group">
              <img
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
                alt="Mood shot of a vintage film projector in a dimly lit studio with golden dust particles in the air"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8QsgoqMEZ0u4L5y_V-dwx70qSQ57Vplidx59VKgFHA2467djSa7QVEKu4dSRSlcGG0ECOBgbqbUuEWvBZG601rQuacoFOE3lS5v3dc1px2sSootG7F9Cemg0G8x1G_R4glCqEwAe9xRoB6wdNxX5mmyBMViVTtxxrOEzfyGgQ9E-jtnymmsNNh-OcaP2Kr0aidFOgtctt-giRyy1SJLyRhAnv4tWsQgR5W0qcump3EjCZKQMd54cVkRvTx50S6oRIcFrpWUQP1g"
              />
              <div className="absolute inset-0 bg-[#131318]/40"></div>
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 border border-[#E6C364]/20 -z-10"></div>
          </div>
          <div className="md:col-span-7 pl-0 md:pl-12">
            <span className="text-[#E6C364] font-label text-xs tracking-widest uppercase mb-4 block">
              A Curadoria
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl text-[#FAF8F5] leading-tight mb-6 md:mb-8">
              Onde a Sétima Arte encontra a Maestria dos Negócios.
            </h2>
            <p className="text-[#d0c5b2] text-base md:text-lg leading-relaxed mb-8 md:mb-10 max-w-xl">
              Não assistimos para entreter, assistimos para dissecar. Cada frame esconde uma estratégia, cada diálogo é um pitch de vendas, e cada arco de personagem é uma lição de liderança. Bem-vindo ao Atelier da Mentalidade.
            </p>
            <Link to="/manifesto" className="flex items-center gap-4 group cursor-pointer">
              <span className="text-xs tracking-[0.2em] uppercase font-bold text-[#E6C364]">
                Ler o Manifesto
              </span>
              <div className="h-px w-8 bg-[#E6C364] group-hover:w-16 transition-all duration-500"></div>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ ACT II: A Vitrine Premium (Supabase) ═══ */}
      <ArticleGrid articles={dbArticles} />

      {/* ═══ ACT III: Seções Editoriais ═══ */}
      <div ref={sectionsRef}>
        {/* ── Últimas Lições ── */}
        <section className="mx-auto max-w-7xl px-4 py-20 md:px-6 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#C9A84C]/12 to-transparent" />
          <div className="section-title flex items-center gap-4 mb-12">
            <div className="flex items-center justify-center w-9 h-9 rounded-full border border-[#C9A84C]/15 bg-[#C9A84C]/[0.04]">
              <TrendingUp className="h-4 w-4 text-[#C9A84C]/60" />
            </div>
            <h2 className="font-['Playfair_Display'] text-2xl md:text-3xl font-bold text-[#FAF8F5]">
              Últimas Lições
            </h2>
            <div className="flex-1 h-[1px] bg-gradient-to-r from-[#C9A84C]/12 to-transparent ml-2 hidden md:block" />
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((a, i) => (
              <div key={a.id} className="editorial-card">
                <ArticleCard article={a} index={i} />
              </div>
            ))}
          </div>
        </section>

        {/* ── Destaques da Semana ── */}
        <section className="mx-auto max-w-7xl px-4 pb-20 md:px-6 relative">
          <div className="section-title flex items-center gap-4 mb-12">
            <div className="flex items-center justify-center w-9 h-9 rounded-full border border-[#C9A84C]/15 bg-[#C9A84C]/[0.04]">
              <span className="text-base">🔥</span>
            </div>
            <h2 className="font-['Playfair_Display'] text-2xl md:text-3xl font-bold text-[#FAF8F5]">
              Destaques da Semana
            </h2>
            <div className="flex-1 h-[1px] bg-gradient-to-r from-[#C9A84C]/12 to-transparent ml-2 hidden md:block" />
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((a, i) => (
              <ArticleCard key={a.id} article={a} index={i} />
            ))}
          </div>
        </section>

        {/* ── Todos os Artigos + Top 10 Sidebar ── */}
        <section id="articles" className="mx-auto max-w-7xl px-4 pb-24 md:px-6 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#C9A84C]/12 to-transparent" />
          <div className="grid gap-14 lg:grid-cols-[1fr_340px] pt-10">
            {/* Main grid with filters */}
            <div>
              <h2 className="section-title font-['Playfair_Display'] text-2xl md:text-3xl font-bold mb-10 text-[#FAF8F5]">
                Todos os Artigos
              </h2>
              <div className="mb-10 flex flex-wrap items-center gap-2.5">
                <Button
                  variant={activeCategory === "Todos" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSearchParams({})}
                  className={`filter-btn min-h-[44px] rounded-full px-6 text-[11px] font-sans font-semibold uppercase tracking-[0.18em] transition-all duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
                    activeCategory === "Todos"
                      ? "bg-[#C9A84C] text-[#0D0D12] hover:bg-[#C9A84C]/90 border-[#C9A84C] shadow-[0_2px_15px_rgba(201,168,76,0.2)]"
                      : "border-[#C9A84C]/10 text-zinc-400 hover:border-[#C9A84C]/30 hover:text-[#C9A84C] bg-transparent"
                  }`}
                >
                  Todos
                </Button>
                {categories.map((cat) => (
                  <Button
                    key={cat}
                    variant={activeCategory === cat ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSearchParams({ category: cat })}
                    className={`filter-btn min-h-[44px] rounded-full px-6 text-[11px] font-sans font-semibold uppercase tracking-[0.18em] transition-all duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
                      activeCategory === cat
                        ? "bg-[#C9A84C] text-[#0D0D12] hover:bg-[#C9A84C]/90 border-[#C9A84C] shadow-[0_2px_15px_rgba(201,168,76,0.2)]"
                        : "border-[#C9A84C]/10 text-zinc-400 hover:border-[#C9A84C]/30 hover:text-[#C9A84C] bg-transparent"
                    }`}
                  >
                    {cat}
                  </Button>
                ))}
              </div>
              <div className="grid gap-8 sm:grid-cols-2">
                {filtered.map((article, i) => (
                  <ArticleCard key={article.id} article={article} index={i} />
                ))}
              </div>
              {filtered.length === 0 && (
                <p className="py-20 text-center text-zinc-500 font-sans font-light tracking-wide">
                  Nenhum artigo encontrado nesta categoria.
                </p>
              )}
            </div>

            {/* Sidebar: Top 10 */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="sidebar-panel rounded-[2.5rem] border border-[#C9A84C]/[0.07] bg-[#111118] p-7 relative overflow-hidden shadow-2xl">
                {/* Noise texture */}
                <div
                  className="absolute inset-0 pointer-events-none rounded-[2.5rem] opacity-[0.03] mix-blend-overlay"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E")`,
                  }}
                />

                {/* Inner champagne glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(ellipse_at_top_right,rgba(201,168,76,0.06)_0%,transparent_70%)] pointer-events-none" />

                <h3 className="relative z-10 font-['Playfair_Display'] text-xl font-bold mb-7 flex items-center gap-3 text-[#FAF8F5]">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full border border-[#C9A84C]/15 bg-[#C9A84C]/[0.04]">
                    <Eye className="h-4 w-4 text-[#C9A84C]/60" />
                  </div>
                  Top Mais Lidos
                </h3>
                <ol className="relative z-10 space-y-0.5">
                  {top10.map((a, i) => (
                    <li key={a.id}>
                      <Link
                        to={`/article/${a.id}`}
                        className="flex items-start gap-3 rounded-2xl p-3 transition-all duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:bg-[#C9A84C]/[0.04] hover:border hover:border-[#C9A84C]/10 border border-transparent group/item"
                      >
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-bold font-sans transition-colors duration-300 ${
                            i < 3
                              ? "bg-[#C9A84C]/12 text-[#C9A84C] border border-[#C9A84C]/15"
                              : "bg-[#0D0D12] text-zinc-500 border border-[#222]"
                          }`}
                        >
                          {i + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium leading-snug line-clamp-2 text-zinc-300 group-hover/item:text-[#C9A84C] transition-colors duration-300">
                            {a.title}
                          </p>
                          <span className="text-[10px] text-zinc-500 font-sans font-medium tracking-wide">
                            {a.views.toLocaleString()} views
                          </span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          </div>
        </section>
      </div>

      {/* ═══ Newsletter ═══ */}
      <NewsletterSection />

      {/* ═══ Footer ═══ */}
      <Footer />
    </div>
  );
};

export default Index;
