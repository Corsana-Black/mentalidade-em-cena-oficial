import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { MessageSquare, Send, Lock, Sparkles, MessageCircleCode } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface CommentSectionProps {
  articleId: string;
  user: any;
}

interface Comment {
  id: string;
  article_id: string;
  user_id: string;
  content: string;
  created_at: string;
  profiles: {
    nickname: string;
  } | null;
}

const CommentSection = ({ articleId, user }: CommentSectionProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const fetchComments = async () => {
    try {
      const { data, error } = await supabase
        .from("comments")
        .select("*, profiles ( nickname )")
        .eq("article_id", articleId)
        .order("created_at", { ascending: false });

      if (!error && data) {
        setComments(data as Comment[]);
      }
    } catch (err) {
      console.error("Erro ao carregar comentários:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [articleId]);

  // GSAP animations for comments entrance
  useGSAP(
    () => {
      const cards = containerRef.current?.querySelectorAll(".comment-card");
      if (cards && cards.length > 0) {
        gsap.killTweensOf(cards);
        gsap.from(cards, {
          y: 40,
          opacity: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: "power3.out",
        });
      }
    },
    { dependencies: [comments.length], scope: containerRef }
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error("Você precisa estar logado para comentar.");
      return;
    }
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      toast.error("Sua sessão expirou. Por favor, faça login novamente.");
      return;
    }
    if (!newComment.trim()) {
      toast.error("O comentário não pode estar vazio.");
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase.from("comments").insert({
        article_id: articleId,
        user_id: user.id,
        content: newComment.trim(),
      });

      if (!error) {
        setNewComment("");
        toast.success("Sua análise foi projetada com sucesso no fórum!");
        await fetchComments();
      } else {
        throw error;
      }
    } catch (err) {
      toast.error("Erro ao publicar sua análise.");
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLoginRedirect = () => {
    // Salva o caminho atual para retornar pós-login
    navigate("/auth", { state: { from: location.pathname } });
  };

  // Helper to generate a unique premium gradient for avatar based on nickname
  const getAvatarGradient = (nickname: string) => {
    const colors = [
      "from-[#C9A84C] to-[#E6C364]", // Dourado Mentalidade
      "from-[#9b875c] to-[#C9A84C]", // Bronze
      "from-[#805C11] to-[#b3862b]", // Ouro velho
      "from-[#1F2937] to-[#4B5563]", // Monocromático luxo
      "from-[#1E293B] to-[#334155]", // Slate profundo
    ];
    let sum = 0;
    for (let i = 0; i < nickname.length; i++) {
      sum += nickname.charCodeAt(i);
    }
    return colors[sum % colors.length];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div ref={containerRef} className="mt-20 border-t border-[#C9A84C]/10 pt-16">
      <div className="flex items-center gap-4 mb-10">
        <div className="flex items-center justify-center w-10 h-10 rounded-full border border-[#C9A84C]/20 bg-[#C9A84C]/[0.03]">
          <MessageCircleCode className="h-5 w-5 text-[#C9A84C]" />
        </div>
        <div>
          <span className="text-[#C9A84C] font-sans text-[10px] tracking-[0.25em] uppercase font-bold block mb-1">
            Act IV
          </span>
          <h2 className="font-['Playfair_Display'] text-2xl md:text-3xl font-bold text-[#FAF8F5]">
            O Fórum da Crítica
          </h2>
        </div>
        <div className="flex-1 h-[1px] bg-gradient-to-r from-[#C9A84C]/12 to-transparent ml-2 hidden md:block" />
      </div>

      {/* Comment Form Section */}
      <div className="mb-12">
        {user ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative rounded-2xl sm:rounded-[2rem] border border-[#C9A84C]/15 bg-[#111118]/40 p-4 sm:p-5 focus-within:border-[#C9A84C]/40 focus-within:shadow-[0_0_30px_rgba(201,168,76,0.05)] transition-all duration-500">
              {/* Noise texture overlay */}
              <div
                className="absolute inset-0 pointer-events-none rounded-2xl sm:rounded-[2rem] opacity-[0.02] mix-blend-overlay"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23n)'/%3E%3C/svg%3E")`,
                }}
              />
              <div className="flex gap-4">
                <div className="hidden sm:block">
                  <div className={`h-11 w-11 rounded-full bg-gradient-to-br ${getAvatarGradient(user.email || "C")} flex items-center justify-center text-xs font-bold text-[#0D0D12] shadow-md border border-[#C9A84C]/25`}>
                    {(user.email?.substring(0, 2) || "CR").toUpperCase()}
                  </div>
                </div>
                <div className="flex-1 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-sans font-semibold tracking-wider text-[#FAF8F5]/80">
                      Projetando análise como <span className="text-[#C9A84C]">{user.email?.split("@")[0]}</span>
                    </span>
                    <Sparkles className="h-4 w-4 text-[#C9A84C]/40 animate-pulse" />
                  </div>
                  <Textarea
                    placeholder="Disseque este artigo... Qual a sua perspectiva cinematográfica e estratégica sobre essa obra?"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    disabled={isSubmitting}
                    className="min-h-[120px] w-full bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-zinc-300 placeholder-zinc-600 text-base leading-relaxed p-0 resize-none font-sans"
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-end">
              <Button
                type="submit"
                disabled={isSubmitting || !newComment.trim()}
                className="w-full sm:w-auto justify-center rounded-full bg-[#C9A84C] text-[#0D0D12] hover:bg-[#C9A84C]/90 border-none font-sans font-semibold tracking-wider uppercase text-xs px-8 py-6 h-auto shadow-[0_4px_20px_rgba(201,168,76,0.15)] hover:scale-[1.03] transition-all duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] flex items-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-[#0D0D12] border-t-transparent" />
                    Projetando...
                  </>
                ) : (
                  <>
                    Publicar Crítica <Send className="h-3.5 w-3.5" />
                  </>
                )}
              </Button>
            </div>
          </form>
        ) : (
          <div className="relative rounded-2xl sm:rounded-[2rem] border border-[#C9A84C]/10 bg-[#111118]/30 p-6 sm:p-8 text-center overflow-hidden shadow-2xl backdrop-blur-md">
            {/* Inner champagne glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[radial-gradient(circle,rgba(201,168,76,0.03)_0%,transparent_70%)] pointer-events-none" />
            
            <div className="max-w-md mx-auto space-y-6 relative z-10">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-[#C9A84C]/10 bg-[#0D0D12] text-[#C9A84C]/60 mb-2">
                <Lock className="h-5 w-5" />
              </div>
              <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#FAF8F5]">
                Faça Parte do Debate Curatorial
              </h3>
              <p className="text-zinc-400 text-sm font-sans leading-relaxed">
                As discussões no Atelier da Mentalidade são exclusivas para membros registrados. Faça login para expor sua visão estratégica sobre esta obra.
              </p>
              <Button
                onClick={handleLoginRedirect}
                className="w-full sm:w-auto justify-center rounded-full bg-[#C9A84C] text-[#0D0D12] hover:bg-[#C9A84C]/90 font-sans font-semibold tracking-widest uppercase text-xs px-8 py-5 h-auto hover:scale-[1.03] transition-all duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] shadow-[0_4px_25px_rgba(201,168,76,0.1)] border-none"
              >
                Acessar Minha Conta
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Comments List Section */}
      <div className="space-y-6">
        {isLoading ? (
          <div className="flex flex-col items-center py-20 gap-4">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#C9A84C] border-t-transparent" />
            <span className="text-xs tracking-wider uppercase font-semibold text-zinc-500 font-sans">
              Projetando Críticas...
            </span>
          </div>
        ) : comments.length > 0 ? (
          <div className="space-y-6">
            {comments.map((comment) => {
              const commenterName = comment.profiles?.nickname || comment.user_id.substring(0, 8) || "Crítico";
              return (
                <div
                  key={comment.id}
                  className="comment-card relative rounded-2xl md:rounded-[2.5rem] border border-[#C9A84C]/[0.05] bg-[#111118]/40 p-4 sm:p-6 md:p-8 hover:border-[#C9A84C]/15 hover:bg-[#111118]/60 transition-all duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group/comment shadow-lg overflow-hidden"
                >
                  {/* Subtle inner card glow on hover */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(ellipse_at_top_right,rgba(201,168,76,0.03)_0%,transparent_70%)] pointer-events-none opacity-0 group-hover/comment:opacity-100 transition-opacity duration-700" />

                  <div className="flex items-start gap-4 md:gap-5 relative z-10">
                    <div className={`h-12 w-12 shrink-0 rounded-full bg-gradient-to-br ${getAvatarGradient(commenterName)} flex items-center justify-center text-sm font-bold text-[#0D0D12] shadow-md border border-[#C9A84C]/20`}>
                      {commenterName.substring(0, 2).toUpperCase()}
                    </div>
                    <div className="flex-1 space-y-3">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-1">
                        <span className="text-sm font-sans font-bold text-[#FAF8F5] tracking-wide">
                          {commenterName}
                        </span>
                        <span className="text-[10px] text-zinc-500 font-sans font-medium tracking-wide">
                          {formatDate(comment.created_at)}
                        </span>
                      </div>
                      <p className="text-zinc-300 text-base leading-relaxed font-sans font-light select-text">
                        {comment.content}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 md:py-24 px-4 rounded-2xl md:rounded-[2.5rem] border border-dashed border-[#C9A84C]/10 bg-[#111118]/10">
            <MessageSquare className="h-8 w-8 text-[#C9A84C]/30 mx-auto mb-4" />
            <h4 className="font-['Playfair_Display'] text-lg font-bold text-zinc-400 mb-2">
              O silêncio impera na sala
            </h4>
            <p className="text-zinc-600 text-sm font-sans max-w-xs mx-auto">
              Nenhuma análise foi registrada sobre esta obra. Seja o primeiro a projetar sua crítica.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommentSection;
