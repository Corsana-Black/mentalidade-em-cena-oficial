import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import logoHero from "@/assets/logo-hero.png";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl">
          <img src={logoHero} alt="Mentalidade em Cena" className="h-10 w-10 rounded object-contain" />
          <span>Mentalidade em Cena</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-4 md:flex">
          <Link to="/" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Home
          </Link>
          <Link to="/biblioteca" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Biblioteca
          </Link>
          <ThemeToggle />
          <Link to="/auth">
            <Button size="sm">Entrar</Button>
          </Link>
        </nav>

        {/* Mobile toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <nav className="flex flex-col gap-4 border-t bg-card p-4 md:hidden">
          <Link to="/" onClick={() => setMenuOpen(false)} className="text-sm font-medium">
            Home
          </Link>
          <Link to="/biblioteca" onClick={() => setMenuOpen(false)} className="text-sm font-medium">
            Biblioteca
          </Link>
          <Link to="/auth" onClick={() => setMenuOpen(false)}>
            <Button size="sm" className="w-full">Entrar</Button>
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
