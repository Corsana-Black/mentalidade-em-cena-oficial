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
      <section className="relative overflow-hidden border-b bg-gradient-to-br from-background via-background to-primary/10 py-16 md:py-24">
        {/* Subtle gold radial glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--gold)/0.08)_0%,transparent_70%)]" />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 text-center">
          <img
            src={logoHero}
            alt="Mentalidade em Cena"
            className="h-36 w-auto object-contain drop-shadow-2xl md:h-52 animate-fade-in"
          />
          <p className="max-w-xl text-lg text-muted-foreground animate-fade-in" style={{ animationDelay: '150ms' }}>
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
