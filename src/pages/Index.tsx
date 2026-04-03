import { useState } from "react";
import Header from "@/components/Header";
import ArticleCard from "@/components/ArticleCard";
import SocialBar from "@/components/SocialBar";
import { articles, categories, type Category } from "@/lib/articles";
import { Button } from "@/components/ui/button";
import logoHero from "@/assets/logo-hero.png";

const Index = () => {
  const [activeCategory, setActiveCategory] = useState<Category | "Todos">("Todos");

  const filtered = activeCategory === "Todos"
    ? articles
    : articles.filter((a) => a.category === activeCategory);

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero — full width, cinematic */}
      <section className="relative flex min-h-[60vh] w-full items-center justify-center overflow-hidden border-b bg-background">
        {/* Cinematic gradient overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--gold)/0.10)_0%,transparent_60%)]" />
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

      {/* Filters + Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="mb-8 flex flex-wrap items-center gap-2">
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

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article, i) => (
            <ArticleCard key={article.id} article={article} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-12 text-center text-muted-foreground">
            Nenhum artigo encontrado nesta categoria.
          </p>
        )}
      </section>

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
