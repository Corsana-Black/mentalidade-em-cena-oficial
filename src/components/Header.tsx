import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, BookOpen, Home, LogIn } from "lucide-react";
import { useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import SearchBar from "@/components/SearchBar";
import logoHero from "@/assets/logo-hero.png";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const Header = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: "/", label: "Home", icon: Home },
    { to: "/auth", label: "Entrar", icon: LogIn },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/60 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <img src={logoHero} alt="Mentalidade em Cena" className="max-h-[40px] max-w-[200px] object-contain" />
          <span className="font-display text-lg font-bold tracking-tight hidden sm:inline">
            Mentalidade em Cena
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          <SearchBar />
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-foreground ${
                location.pathname === link.to
                  ? "text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/biblioteca">
            <Button
              size="sm"
              className="ml-2 bg-gradient-to-r from-primary to-gold-glow font-semibold text-primary-foreground shadow-md hover:shadow-lg hover:shadow-primary/25 min-h-[44px]"
            >
              <BookOpen className="mr-1.5 h-4 w-4" />
              Biblioteca
            </Button>
          </Link>
          <ThemeToggle />
        </nav>

        {/* Mobile */}
        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="min-h-[48px] min-w-[48px]">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 border-border/40 bg-background/95 backdrop-blur-xl">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2 font-display">
                  <img src={logoHero} alt="" className="max-h-[32px] max-w-[160px] object-contain" />
                  Menu
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-2">
                <div className="px-3 pb-3">
                  <SearchBar />
                </div>
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors min-h-[48px] ${
                      location.pathname === link.to
                        ? "bg-accent/10 text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <link.icon className="h-5 w-5 text-primary" />
                    {link.label}
                  </Link>
                ))}
                <Link to="/biblioteca" onClick={() => setOpen(false)}>
                  <Button className="mt-2 w-full bg-gradient-to-r from-primary to-gold-glow font-semibold text-primary-foreground min-h-[48px]">
                    <BookOpen className="mr-2 h-5 w-5" />
                    Biblioteca
                  </Button>
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
