import { useParams, Link } from "react-router-dom";
import { articles } from "@/lib/articles";
import Header from "@/components/Header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Lightbulb } from "lucide-react";

const ArticlePage = () => {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container mx-auto flex flex-col items-center gap-4 px-4 py-24 text-center">
          <h1 className="text-2xl font-bold">Artigo não encontrado</h1>
          <Link to="/">
            <Button variant="outline">Voltar para Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />

      <article className="container mx-auto max-w-3xl px-4 py-12">
        <Link to="/">
          <Button variant="ghost" size="sm" className="mb-6 gap-2">
            <ArrowLeft className="h-4 w-4" /> Voltar
          </Button>
        </Link>

        <Badge variant="secondary" className="mb-4">
          {article.category}
        </Badge>

        <h1 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
          {article.title}
        </h1>

        <p className="mb-8 text-lg text-muted-foreground italic">
          "{article.lesson}"
        </p>

        {/* Hero image */}
        <div className="mb-8 overflow-hidden rounded-lg">
          <img
            src={article.image}
            alt={article.title}
            className="aspect-video w-full object-cover"
          />
        </div>

        {/* YouTube embed */}
        {article.youtubeId && (
          <div className="mb-8 overflow-hidden rounded-lg">
            <div className="aspect-video">
              <iframe
                src={`https://www.youtube.com/embed/${article.youtubeId}`}
                title={article.title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}

        {/* Content */}
        <div className="prose prose-lg max-w-none mb-12">
          {article.content.split("\n\n").map((paragraph, i) => (
            <p key={i} className="mb-4 leading-relaxed text-foreground/90">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Dicas Práticas */}
        <div className="rounded-lg border bg-card p-6">
          <div className="mb-4 flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-accent" />
            <h2 className="text-xl font-bold">Dicas Práticas</h2>
          </div>
          <ul className="space-y-3">
            {article.tips.map((tip, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
                  {i + 1}
                </span>
                <span className="text-muted-foreground">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  );
};

export default ArticlePage;
