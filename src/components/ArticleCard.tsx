import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Eye, CalendarDays } from "lucide-react";

const formatDate = (d: string) => {
  if (!d) return "";
  const date = new Date(d);
  return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
};

const formatCount = (n: number) => n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n);

const ArticleCard = ({ article, index = 0, isFeatured = false }: { article: any; index?: number; isFeatured?: boolean }) => {
  // Gracefully handle either type of article.
  const image = article.image || article.image_url || "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80";
  const content = article.lesson || article.content || "";
  const date = article.publishedAt || article.created_at || new Date().toISOString();
  const slug = article.slug || article.id;

  return (
    <Link
      to={`/article/${slug}`}
      className={`group block w-full h-full ${isFeatured ? 'md:col-span-2' : ''}`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <article
        className="
          relative bg-[#111118] rounded-xl border border-[#C9A84C]/15 overflow-hidden flex flex-col 
          transition-all duration-500 hover:translate-y-[-8px] hover:shadow-[0_30px_60px_rgba(0,0,0,0.6)]
          h-full w-full
        "
      >
        {isFeatured ? (
          <div className="grid grid-cols-1 md:grid-cols-2 h-full">
            <div className="relative h-80 md:h-full overflow-hidden">
              <img
                src={image}
                alt={article.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#111118] hidden md:block"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#111118] via-transparent to-transparent md:hidden"></div>
            </div>
            <div className="p-6 sm:p-8 md:p-12 flex flex-col justify-center">
              <div className="absolute top-6 left-6 md:static md:mb-6">
                <span className="bg-[#0E0E13]/80 backdrop-blur-md px-4 py-1.5 rounded-full font-label text-[0.65rem] tracking-widest uppercase text-[#C9A84C]">
                  {article.category || "Destaque"}
                </span>
              </div>
              <div className="flex items-center gap-4 mb-4 mt-6 md:mt-0 text-[#D0C5B2]/60 font-label text-[0.7rem] uppercase tracking-widest">
                <span>{formatDate(date)}</span>
                <span className="w-1 h-1 bg-[#4d4637]/30 rounded-full"></span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">visibility</span> {formatCount(article.views || 0)}
                </span>
              </div>
              <h3 className="text-2xl sm:text-4xl md:text-5xl font-headline text-[#FAF8F5] mb-6 md:mb-8 leading-tight group-hover:text-[#E6C364] transition-colors">
                {article.title}
              </h3>
              <p className="text-[#D0C5B2] text-base md:text-lg mb-6 md:mb-8 line-clamp-3 italic">
                {content}
              </p>
              <button className="w-fit flex items-center gap-4 px-8 py-3 rounded-full bg-gradient-to-r from-[#E6C364] to-[#C9A84C] text-[#3d2e00] font-label text-[0.75rem] uppercase tracking-[0.15em] transition-all hover:shadow-[0_10px_30px_rgba(230,195,100,0.3)] active:scale-95">
                <span>Decodificar</span>
                <span className="material-symbols-outlined">arrow_outward</span>
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="relative h-80 overflow-hidden">
              <img
                src={image}
                alt={article.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111118] via-transparent to-transparent opacity-80"></div>
              <div className="absolute top-6 left-6">
                <span className="bg-[#0E0E13]/80 backdrop-blur-md px-4 py-1.5 rounded-full font-label text-[0.65rem] tracking-widest uppercase text-[#C9A84C]">
                  {article.category || "Editorial"}
                </span>
              </div>
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <div className="flex items-center gap-4 mb-4 text-[#D0C5B2]/60 font-label text-[0.7rem] uppercase tracking-widest">
                <span>{formatDate(date)}</span>
                <span className="w-1 h-1 bg-[#4d4637]/30 rounded-full"></span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">visibility</span> {formatCount(article.views || 0)}
                </span>
              </div>
              <h3 className="text-3xl font-headline text-[#FAF8F5] mb-6 leading-snug group-hover:text-[#E6C364] transition-colors">
                {article.title}
              </h3>
              <div className="mt-auto flex justify-between items-center">
                <button className="flex items-center gap-3 font-label text-[0.75rem] uppercase tracking-widest text-[#E6C364] group/btn">
                  <span>Decodificar</span>
                  <span className="material-symbols-outlined transition-transform group-hover/btn:translate-x-2">arrow_right_alt</span>
                </button>
              </div>
            </div>
          </>
        )}
      </article>
    </Link>
  );
};

export default ArticleCard;
