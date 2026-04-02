import Header from "@/components/Header";
import EbookViewer from "@/components/EbookViewer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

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

// Placeholder — will be replaced with real auth check when Cloud is enabled
const isLoggedIn = false;

const Biblioteca = () => {
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container mx-auto flex flex-col items-center gap-6 px-4 py-24 text-center">
          <Lock className="h-16 w-16 text-muted-foreground" />
          <h1 className="text-2xl font-bold">Área Exclusiva para Membros</h1>
          <p className="max-w-md text-muted-foreground">
            Faça login ou cadastre-se para acessar a biblioteca premium com e-books exclusivos sobre empreendedorismo e cultura pop.
          </p>
          <Link to="/auth">
            <Button size="lg">Entrar ou Cadastrar</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8 flex items-center gap-3">
          <BookOpen className="h-7 w-7 text-accent" />
          <h1 className="text-2xl font-bold">Biblioteca Premium</h1>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {ebooks.map((ebook) => (
            <Card key={ebook.id}>
              <CardHeader>
                <CardTitle className="text-lg">{ebook.title}</CardTitle>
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
