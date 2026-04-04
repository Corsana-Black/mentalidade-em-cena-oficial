import { useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import ArticleCard from "@/components/ArticleCard";
import SocialBar from "@/components/SocialBar";
import { articles } from "@/lib/articles";
import { Search } from "lucide-react";

const SearchResults = () => {
  const [params] = useSearchParams();
  const q = params.get("q") || "";

  const results = q.trim()
    ? articles.filter(
        (a) =>
          a.title.toLowerCase().includes(q.toLowerCase()) ||
          a.content.toLowerCase().includes(q.toLowerCase())
      )
    : [];

  const popular = [...articles].sort((a, b) => b.views - a.views).slice(0, 3);

  return (
    <div className="min-h-screen">
      <Header />
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="mb-8">
          <h1 className="font-display text-2xl font-bold md:text-3xl">
            Resultados para "{q}"
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {results.length} {results.length === 1 ? "resultado encontrado" : "resultados encontrados"}
          </p>
        </div>

        {results.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((a, i) => (
              <ArticleCard key={a.id} article={a} index={i} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-6 py-16 text-center">
            <Search className="h-12 w-12 text-muted-foreground/40" />
            <div>
              <p className="text-lg font-medium">
                Ainda não decodificamos esse filme, que tal buscar outro? 🎬
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Confira nossos artigos mais populares:
              </p>
            </div>
            <div className="grid w-full gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {popular.map((a, i) => (
                <ArticleCard key={a.id} article={a} index={i} />
              ))}
            </div>
          </div>
        )}
      </section>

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

export default SearchResults;
