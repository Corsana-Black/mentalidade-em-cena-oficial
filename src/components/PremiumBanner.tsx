import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BookOpen, Crown } from "lucide-react";

const PremiumBanner = () => (
  <div className="mt-12 rounded-lg border border-primary/20 bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 p-6 text-center md:p-8">
    <Crown className="mx-auto mb-3 h-8 w-8 text-primary" />
    <h3 className="font-display text-xl font-bold md:text-2xl">
      Quer a análise profunda e o e-book interativo deste filme?
    </h3>
    <p className="mt-2 text-sm text-muted-foreground">
      Assine a Biblioteca Premium e desbloqueie conteúdos exclusivos com lições avançadas.
    </p>
    <Link to="/biblioteca">
      <Button className="mt-4 min-h-[44px] bg-gradient-to-r from-primary to-gold-glow font-semibold text-primary-foreground shadow-md hover:shadow-lg">
        <BookOpen className="mr-2 h-4 w-4" />
        Assinar Biblioteca Premium
      </Button>
    </Link>
  </div>
);

export default PremiumBanner;
