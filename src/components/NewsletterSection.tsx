import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Sparkles } from "lucide-react";
import { toast } from "sonner";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("Inscrição realizada! 🎬 Fique de olho na sua caixa de entrada.");
    setEmail("");
  };

  return (
    <section className="border-t border-b bg-card/50">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-12 text-center">
        <div className="flex items-center gap-2 text-primary">
          <Sparkles className="h-5 w-5" />
          <span className="text-xs font-semibold uppercase tracking-widest">Exclusivo</span>
        </div>
        <h2 className="font-display text-2xl font-bold md:text-3xl">
          Receba Mentoria Cinematográfica
        </h2>
        <p className="text-sm text-muted-foreground max-w-md">
          Análises semanais de filmes, séries e animes com lições práticas de empreendedorismo direto no seu e-mail.
        </p>
        <form onSubmit={handleSubmit} className="flex w-full max-w-md gap-2">
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com"
            required
            className="min-h-[44px]"
          />
          <Button type="submit" className="min-h-[44px] bg-gradient-to-r from-primary to-gold-glow font-semibold text-primary-foreground shrink-0">
            <Mail className="mr-1.5 h-4 w-4" />
            Inscrever
          </Button>
        </form>
      </div>
    </section>
  );
};

export default NewsletterSection;
