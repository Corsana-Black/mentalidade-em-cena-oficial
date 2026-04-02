import { useState } from "react";
import Header from "@/components/Header";
import ArticleCard from "@/components/ArticleCard";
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

      {/* Hero */}
      <section className="border-b bg-card py-12 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-6">
            <img
              src={logoHero}
              alt="Mentalidade em Cena"
              className="h-40 w-auto object-contain md:h-56"
            />
            <p className="text-lg text-muted-foreground">
              Transformando filmes, séries, animes e doramas em lições poderosas de empreendedorismo e carreira.
            </p>
          </div>
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="container mx-auto px-4 py-12">
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <Button
            variant={activeCategory === "Todos" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveCategory("Todos")}
          >
            Todos
          </Button>
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-12 text-center text-muted-foreground">
            Nenhum artigo encontrado nesta categoria.
          </p>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Mentalidade em Cena. Todos os direitos reservados.
      </footer>
    </div>
  );
};

export default Index;
