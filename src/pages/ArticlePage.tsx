import { useParams, Link, Navigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { articles as mockArticles } from "@/lib/articles";
import Header from "@/components/Header";
import Newsletter from "@/components/Newsletter";
import CommentSection from "@/components/CommentSection";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, Eye, CalendarDays, Lock, Book, PlayCircle, Unlock, MessageSquare, Send, Bookmark, BookmarkCheck } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const formatDate = (d: string) => {
  if (!d) return "";
  return new Date(d).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
};

const ArticlePage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  
  const [article, setArticle] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isTogglingFavorite, setIsTogglingFavorite] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const articleContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScrollProgress = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setReadingProgress(progress);
      }
    };
    window.addEventListener("scroll", handleScrollProgress);
    return () => window.removeEventListener("scroll", handleScrollProgress);
  }, []);

  useGSAP(() => {
    if (isLoading) return;
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".back-btn", { y: -15, opacity: 0, duration: 0.6 })
      .from(".article-badge", { y: 20, opacity: 0, duration: 0.6 }, "-=0.3")
      .from(".article-title", { y: 30, opacity: 0, duration: 0.8 }, "-=0.4")
      .from(".article-meta", { y: 20, opacity: 0, duration: 0.6 }, "-=0.5")
      .from(".article-media", { scale: 0.96, opacity: 0, y: 40, duration: 1.0 }, "-=0.4");
  }, { scope: articleContainerRef, dependencies: [isLoading] });

  useEffect(() => {
    const fetchArticle = async () => {
      setIsLoading(true);
      if (!id) return;

      const { data, error } = await supabase.from('articles').select('*').eq('id', id).single();
      console.log('ArticlePage fetch data:', data);
      console.log('ArticlePage fetch error:', error);
      
      if (!error && data) {
        setArticle(data);
        if (user) {
          const newViews = (data.views || 0) + 1;
          await supabase.from('articles').update({ views: newViews }).eq('id', data.id);
        }
      } else {
        const legacy = mockArticles.find((a) => a.slug === id);
        if (legacy) setArticle(legacy);
      }
      setIsLoading(false);
    };

    fetchArticle();
  }, [id, user]);

  useEffect(() => {
    const checkFavorite = async () => {
      if (!user || !id) return;
      try {
        const { data, error } = await supabase.from('profiles').select('favorites').eq('id', user.id).single();
        if (!error && data?.favorites) {
          setIsFavorite(data.favorites.includes(id));
        }
      } catch (err) {
        console.error("Error checking favorites", err);
      }
    };
    checkFavorite();
  }, [id, user]);

  useEffect(() => {
    if (!id || isLoading || !article) return;
    
    const savedProgress = localStorage.getItem(`reading_progress_${id}`);
    if (savedProgress) {
      const scrollPos = parseInt(savedProgress, 10);
      if (scrollPos > 300) {
        toast("Deseja continuar de onde parou?", {
          action: {
            label: "Continuar",
            onClick: () => window.scrollTo({ top: scrollPos, behavior: 'smooth' })
          },
          duration: 6000,
        });
      }
    }

    let timeoutId: NodeJS.Timeout;
    const handleScroll = () => {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        localStorage.setItem(`reading_progress_${id}`, window.scrollY.toString());
      }, 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [id, isLoading, article]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F2F0E9] dark:bg-[#0D0D12] flex items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-black dark:border-[#d97706] border-t-transparent" />
      </div>
    );
  }

  if (!article) return <Navigate to="/" replace />;

  const isLegacy = !article.created_at;
  const contentBody = isLegacy ? article.content : article.content;
  const image = isLegacy ? article.image : article.image_url;
  const videoUrl = article.video_url; // Campo novo para o vídeo hero
  const date = isLegacy ? article.publishedAt : article.created_at;

  const handleToggleFavorite = async () => {
    if (!user || !id) {
      toast.error("Faça login para salvar este artigo.");
      return;
    }
    setIsTogglingFavorite(true);
    try {
      const { data: profile } = await supabase.from('profiles').select('favorites').eq('id', user.id).single();
      const currentFavorites = profile?.favorites || [];
      let newFavorites;
      
      if (currentFavorites.includes(id)) {
        newFavorites = currentFavorites.filter((favId: string) => favId !== id);
        setIsFavorite(false);
        toast.success("Removido dos favoritos.");
      } else {
        newFavorites = [...currentFavorites, id];
        setIsFavorite(true);
        toast.success("Salvo nos favoritos!");
      }

      await supabase.from('profiles').update({ favorites: newFavorites }).eq('id', user.id);
    } catch (err) {
      toast.error("Erro ao atualizar favoritos.");
    } finally {
      setIsTogglingFavorite(false);
    }
  };

  return (
    <div ref={articleContainerRef} className="min-h-screen bg-[#F2F0E9] dark:bg-[#0D0D12] text-[#111118] dark:text-[#FAF8F5] transition-colors duration-500 ease-in-out relative selection:bg-[#C9A84C]/30 overflow-x-hidden">
      {/* Reading Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-[#C9A84C] to-[#E6C364] z-50 transition-all duration-75 ease-out" 
        style={{ width: `${readingProgress}%` }}
      />
      <Header />

      <main className="relative z-10 pt-32 pb-24">
        <div className="max-w-[750px] mx-auto px-4 sm:px-6 md:px-8 lg:px-0">
          
          <Link to="/" className="back-btn block">
            <Button variant="ghost" size="sm" className="mb-12 gap-2 text-zinc-600 dark:text-zinc-400 dark:hover:text-[#d97706] hover:text-black hover:bg-transparent transition-colors p-0">
              <ArrowLeft className="h-4 w-4" /> Voltar para o Acervo
            </Button>
          </Link>

          <header className="mb-12">
            <Badge variant="outline" className="article-badge mb-6 dark:bg-[#d97706]/10 bg-black/5 dark:text-[#d97706] text-black dark:border-[#d97706]/30 border-black/20 px-4 py-1.5 rounded-full text-[10px] tracking-[0.2em] uppercase font-bold">
              {article.category}
            </Badge>

            <h1 className="article-title font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight mb-8 text-[#0D0D12] dark:text-[#FAF8F5]">
              {article.title}
            </h1>

            <div className="article-meta flex items-center justify-between py-6 border-y border-black/5 dark:border-white/5">
              <div className="flex items-center gap-8 text-xs font-medium uppercase tracking-widest text-zinc-500">
                <span className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 opacity-50" /> {formatDate(date)}
                </span>
                {!isLegacy && (
                  <span className="flex items-center gap-2">
                    <Eye className="h-4 w-4 opacity-50" /> {article.views?.toLocaleString()} leituras
                  </span>
                )}
              </div>
              
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={handleToggleFavorite}
                disabled={isTogglingFavorite}
                className={`rounded-full transition-all ${isFavorite ? 'dark:text-[#d97706] text-black dark:bg-[#d97706]/10 bg-black/5' : 'text-zinc-500 dark:text-zinc-400 dark:hover:text-[#d97706] hover:text-black'}`}
              >
                {isFavorite ? <BookmarkCheck className="h-6 w-6 fill-current" /> : <Bookmark className="h-6 w-6" />}
              </Button>
            </div>
          </header>

          {/* Mídia Hero: Vídeo ou Imagem com Efeito de Névoa Cinemática */}
          <div className="article-media mb-16 -mx-4 sm:-mx-6 md:-mx-8 lg:-mx-32 relative group">
            <div className="relative overflow-hidden md:rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.5)] bg-black">
              {videoUrl ? (
                <div className="relative aspect-video">
                  <video 
                    src={videoUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                  {/* Fog Effect: O segredo para fundir com o fundo escuro/claro */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#F2F0E9] dark:from-[#0D0D12] via-transparent to-transparent pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#F2F0E9]/20 dark:from-[#0D0D12]/20 via-transparent to-[#F2F0E9]/20 dark:to-[#0D0D12]/20 pointer-events-none" />
                </div>
              ) : (
                <div className="relative aspect-video">
                  <img src={image || "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80"} alt={article.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
              )}
            </div>
          </div>

          <div className="relative">
            <div 
              className="prose prose-neutral dark:prose-invert lg:prose-xl max-w-none"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <style>{`
                .prose p {
                  font-size: 1.1rem !important;
                  line-height: 1.8 !important;
                  margin-bottom: 1.75rem;
                  text-align: justify;
                  color: inherit;
                  opacity: 0.9;
                }
                @media (min-width: 768px) {
                  .prose p {
                    font-size: 1.25rem !important;
                    line-height: 2 !important;
                    margin-bottom: 2.5rem;
                  }
                }
                /* Capitular Premium (Drop Cap) */
                .article-rich-content p:first-of-type::first-letter,
                .prose p:first-of-type::first-letter {
                  font-family: 'Playfair Display', serif !important;
                  font-size: 3.5rem !important;
                  font-weight: 700 !important;
                  float: left !important;
                  line-height: 0.82 !important;
                  margin-top: 0.25rem !important;
                  margin-right: 0.5rem !important;
                  color: #d97706 !important;
                  text-transform: uppercase !important;
                }
                @media (min-width: 768px) {
                  .article-rich-content p:first-of-type::first-letter,
                  .prose p:first-of-type::first-letter {
                    font-size: 4.5rem !important;
                    margin-top: 0.5rem !important;
                    margin-right: 0.75rem !important;
                  }
                }
                .prose h2, .prose h3 {
                  font-family: 'Playfair Display', serif !important;
                  font-weight: 700;
                  margin-top: 3rem;
                  margin-bottom: 1.25rem;
                  letter-spacing: -0.02em;
                }
                @media (min-width: 768px) {
                  .prose h2, .prose h3 {
                    margin-top: 4rem;
                    margin-bottom: 1.5rem;
                  }
                }
                /* Estilo para vídeos embutidos no corpo do texto */
                .prose-video-container {
                  margin: 2rem 0;
                  border-radius: 1rem;
                  overflow: hidden;
                  position: relative;
                  background: black;
                }
                @media (min-width: 768px) {
                  .prose-video-container {
                    margin: 4rem -2rem;
                    border-radius: 1.5rem;
                  }
                }
                .dark .prose-video-fog {
                  position: absolute;
                  inset: 0;
                  background: linear-gradient(to top, #0D0D12 0%, transparent 20%, transparent 80%, #0D0D12 100%);
                  pointer-events: none;
                }
                html:not(.dark) .prose-video-fog {
                  position: absolute;
                  inset: 0;
                  background: linear-gradient(to top, #F2F0E9 0%, transparent 20%, transparent 80%, #F2F0E9 100%);
                  pointer-events: none;
                }
                /* ─── QA Fix: Stat block description — Light Mode ─── */
                /* Garante que texto descritivo seja visível no modo claro */
                html:not(.dark) .article-rich-content .stat-description,
                html:not(.dark) .article-rich-content [class*="stat"] p,
                html:not(.dark) .article-rich-content [class*="stat"] span,
                html:not(.dark) .article-rich-content [class*="statistic"] p {
                  color: #171717 !important; /* neutral-900 */
                  opacity: 1 !important;
                }
                .dark .article-rich-content .stat-description,
                .dark .article-rich-content [class*="stat"] p,
                .dark .article-rich-content [class*="stat"] span {
                  color: #ffffff !important;
                  opacity: 1 !important;
                }

                /* ─── QA Fix: Bloco de estatística genérico (79%, 68%) ─── */
                /* Qualquer parágrafo dentro de um container de percentual */
                html:not(.dark) .article-rich-content .percentage-block p,
                html:not(.dark) .article-rich-content .stat-block p,
                html:not(.dark) .article-rich-content .highlight-stat p {
                  color: #171717 !important;
                }
                /* Fallback: qualquer p filho de div com borda colorida no light mode */
                html:not(.dark) .article-rich-content div[style*="border"] p,
                html:not(.dark) .article-rich-content div[style*="background"] p {
                  color: #171717 !important;
                  opacity: 1 !important;
                }
                .dark .article-rich-content div[style*="border"] p,
                .dark .article-rich-content div[style*="background"] p {
                  color: #ffffff !important;
                  opacity: 1 !important;
                }

                /* ─── QA Fix: Lista de Fontes Consultadas ─── */
                html:not(.dark) .article-rich-content li,
                html:not(.dark) .article-rich-content ul li,
                html:not(.dark) .article-rich-content ol li {
                  color: #404040 !important; /* neutral-700 */
                  opacity: 1 !important;
                }
                .dark .article-rich-content li,
                .dark .article-rich-content ul li,
                .dark .article-rich-content ol li {
                  color: #e5e5e5 !important;
                  opacity: 1 !important;
                }
                /* Links dentro das fontes */
                html:not(.dark) .article-rich-content li a {
                  color: #1a1a1a !important;
                  text-decoration: underline;
                }
                .dark .article-rich-content li a {
                  color: #d97706 !important;
                }

                /* ─── QA Fix: Bloco de Conclusão "A - Act" ─── */
                /* Restaura o bg dourado e força o texto escuro/preto */
                .article-rich-content .act-conclusion,
                .article-rich-content [class*="act-block"],
                .article-rich-content [class*="conclusion"] {
                  background-color: #d97706 !important;
                }
                .article-rich-content .act-conclusion *,
                .article-rich-content [class*="act-block"] *,
                .article-rich-content [class*="conclusion"] * {
                  color: #000000 !important;
                }
                /* Fallback para blocos com style inline de bg dourado */
                .article-rich-content div[style*="#d97706"],
                .article-rich-content div[style*="d97706"],
                .article-rich-content div[style*="#C9A84C"],
                .article-rich-content div[style*="C9A84C"],
                .article-rich-content div[style*="#E6C364"] {
                  background-color: #d97706 !important;
                }
                html:not(.dark) .article-rich-content div[style*="#d97706"] *,
                html:not(.dark) .article-rich-content div[style*="#C9A84C"] *,
                html:not(.dark) .article-rich-content div[style*="#E6C364"] * {
                  color: #000000 !important;
                }
                .dark .article-rich-content div[style*="#d97706"] *,
                .dark .article-rich-content div[style*="#C9A84C"] *,
                .dark .article-rich-content div[style*="#E6C364"] * {
                  color: #000000 !important;
                }

                /* ─── QA Fix: Garantia geral de contraste no Light Mode ─── */
                /* Nenhum texto pode ficar invisível no modo claro */
                html:not(.dark) .article-rich-content {
                  color: #171717;
                }
                html:not(.dark) .article-rich-content p,
                html:not(.dark) .article-rich-content span:not([style*="color"]),
                html:not(.dark) .article-rich-content blockquote {
                  color: #262626 !important; /* neutral-800 */
                }
                html:not(.dark) .article-rich-content h1,
                html:not(.dark) .article-rich-content h2,
                html:not(.dark) .article-rich-content h3,
                html:not(.dark) .article-rich-content h4 {
                  color: #0a0a0a !important; /* neutral-950 */
                }
                /* Preserva destaques dourados apenas no dark mode */
                .dark .article-rich-content strong,
                .dark .article-rich-content b {
                  color: #d97706;
                }
                html:not(.dark) .article-rich-content strong,
                html:not(.dark) .article-rich-content b {
                  color: #000000;
                  font-weight: 700;
                }
              `}</style>
              
              {isLegacy ? (
                contentBody?.split("\n\n").map((p: string, i: number) => <p key={i}>{p}</p>)
              ) : (
                <div 
                  className="article-rich-content"
                  dangerouslySetInnerHTML={{ 
                    __html: contentBody 
                  }} 
                />
              )}
            </div>
          </div>
          
          {/* Act IV: O Fórum da Crítica */}
          <CommentSection articleId={id!} user={user} />

          <footer className="mt-24 pt-16 border-t border-black/5 dark:border-white/5">
            <Newsletter />
          </footer>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ArticlePage;