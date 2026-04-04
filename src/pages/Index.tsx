import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import ArticleCard from "@/components/ArticleCard";
import SocialBar from "@/components/SocialBar";
import NewsletterSection from "@/components/NewsletterSection";
import { articles, categories, type Category } from "@/lib/articles";
import { Button } from "@/components/ui/button";
import { Eye, TrendingUp } from "lucide-react";
import logoHero from "@/assets/logo-hero.png";

const Index = () => {
  const [activeCategory, setActiveCategory] = useState<Category | "Todos">("Todos");

  const filtered = activeCategory === "Todos"
    ? articles
    : articles.filter((a) => a.category === activeCategory);

  const latest = [...articles].sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()).slice(0, 3);
  const popular = [...articles].sort((a, b) => (b.views + b.likes) - (a.views + a.likes)).slice(0, 3);
  const top10 = [...articles].sort((a, b) => b.views - a.views).slice(0, 10);

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="relative flex min-h-[60vh] w-full items-center justify-center overflow-hidden border-b border-border/40 bg-background">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--gold)/0.12)_0%,transparent_55%)] cyan-pulse" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--gold)/0.08)_0%,transparent_40%)]" />
        <div className="relative flex w-full flex-col items-center gap-6 text-center">
          <img
            src={logoHero}
            alt="Mentalidade em Cena"
            className="w-full max-w-[80vw] object-contain drop-shadow-2xl animate-fade-in md:max-w-[80vw]"
          />
          <p
            className="max-w-2xl px-4 text-lg text-muted-foreground animate-fade-in md:text-xl"
            style={{ animationDelay: '150ms', textShadow: '0 2px 8px hsl(var(--background) / 0.8)' }}
          >
            Transformando filmes, séries, animes e doramas em lições poderosas de empreendedorismo e carreira.
          </p>
        </div>
      </section>

      {/* Últimas Lições */}
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <h2 className="font-display text-2xl font-bold mb-6 flex items-center gap-2">
          <TrendingUp className="h-6 w-6 text-primary" />
          Últimas Lições
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((a, i) => (
            <ArticleCard key={a.id} article={a} index={i} />
          ))}
        </div>
      </section>

      {/* Destaques da Semana */}
      <section className="mx-auto max-w-7xl px-4 pb-12 md:px-6">
        <h2 className="font-display text-2xl font-bold mb-6 flex items-center gap-2">
          🔥 Destaques da Semana
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map((a, i) => (
            <ArticleCard key={a.id} article={a} index={i} />
          ))}
        </div>
      </section>

      {/* Top 10 + All articles */}
      <section className="mx-auto max-w-7xl px-4 pb-12 md:px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
          {/* Main grid with filters */}
          <div>
            <h2 className="font-display text-2xl font-bold mb-6">Todos os Artigos</h2>
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <Button
                variant={activeCategory === "Todos" ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory("Todos")}
                className="min-h-[44px]"
              >
                Todos
              </Button>
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={activeCategory === cat ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveCategory(cat)}
                  className="min-h-[44px]"
                >
                  {cat}
                </Button>
              ))}
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {filtered.map((article, i) => (
                <ArticleCard key={article.id} article={article} index={i} />
              ))}
            </div>
            {filtered.length === 0 && (
              <p className="py-12 text-center text-muted-foreground">
                Nenhum artigo encontrado nesta categoria.
              </p>
            )}
          </div>

          {/* Sidebar: Top 10 */}
          <aside className="lg:sticky lg:top-20 lg:self-start">
            <h3 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
              <Eye className="h-5 w-5 text-primary" />
              Top Mais Lidos
            </h3>
            <ol className="space-y-3">
              {top10.map((a, i) => (
                <li key={a.id}>
                  <Link
                    to={`/artigo/${a.slug}`}
                    className="flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-muted"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium leading-snug line-clamp-2">{a.title}</p>
                      <span className="text-xs text-muted-foreground">{a.views.toLocaleString()} views</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterSection />

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 md:flex-row md:justify-between">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Mentalidade em Cena. Todos os direitos reservados.
          </p>
          <SocialBar />
        </div>
      </footer>
    </div>
  );
};

export default Index;
