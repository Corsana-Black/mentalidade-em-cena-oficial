import Header from "@/components/Header";
import EbookViewer from "@/components/EbookViewer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const ebooks = [
  {
    id: "1",
    title: "Mentalidade Empreendedora",
    url: "https://online.fliphtml5.com/example/demo",
  },
  {
    id: "2",
    title: "Lições de Liderança do Cinema",
    url: "https://online.fliphtml5.com/example/demo",
  },
];

const isLoggedIn = false;

const SkeletonCard = () => (
  <Card>
    <CardHeader>
      <Skeleton className="h-6 w-3/4" />
    </CardHeader>
    <CardContent>
      <Skeleton className="h-[50vh] w-full rounded-lg" />
    </CardContent>
  </Card>
);

const Biblioteca = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
          <div className="mb-8 flex items-center gap-3">
            <BookOpen className="h-7 w-7 text-primary" />
            <h1 className="font-display text-2xl font-bold">Biblioteca Premium</h1>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {ebooks.map((ebook) => (
              <Card key={ebook.id} className="overflow-hidden">
                <CardHeader>
                  <CardTitle className="font-display text-lg">{ebook.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Blurred preview with gate */}
                  <div className="relative overflow-hidden rounded-lg border">
                    <div className="h-[50vh] w-full bg-muted/50 blur-sm" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-background/70 backdrop-blur-sm p-6 text-center">
                      <Lock className="h-12 w-12 text-primary" />
                      <h3 className="font-display text-lg font-bold">
                        Desbloqueie esta lição interativa agora
                      </h3>
                      <p className="max-w-xs text-sm text-muted-foreground">
                        Faça login ou cadastre-se para acessar a biblioteca premium com e-books exclusivos.
                      </p>
                      <Link to="/auth">
                        <Button className="bg-gradient-to-r from-primary to-gold-glow font-semibold text-primary-foreground min-h-[48px] px-8">
                          Entrar ou Cadastrar
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="mb-8 flex items-center gap-3">
          <BookOpen className="h-7 w-7 text-primary" />
          <h1 className="font-display text-2xl font-bold">Biblioteca Premium</h1>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {loading
            ? ebooks.map((e) => <SkeletonCard key={e.id} />)
            : ebooks.map((ebook) => (
                <Card key={ebook.id} className="animate-fade-in">
                  <CardHeader>
                    <CardTitle className="font-display text-lg">{ebook.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <EbookViewer url={ebook.url} title={ebook.title} />
                  </CardContent>
                </Card>
              ))}
        </div>
      </div>
    </div>
  );
};

export default Biblioteca;
