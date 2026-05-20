import { Link, useLocation } from "react-router-dom";
import { Menu, UserCircle, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { ADMIN_EMAIL, supabase } from "@/lib/supabase";
import logoHero from "@/assets/logo-hero.png";
import ThemeToggle from "@/components/ThemeToggle";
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

  const { user, signOut, isAdmin } = useAuth();
  const [nickname, setNickname] = useState<string>("Membro VIP");
  const [isFetchingNickname, setIsFetchingNickname] = useState(false);

  useEffect(() => {
    if (user) {
      setIsFetchingNickname(true);
      const fetchNickname = async () => {
        try {
          const { data, error } = await supabase.from('profiles').select('nickname').eq('id', user.id).single();
          if (!error && data?.nickname) {
            setNickname(data.nickname);
          }
        } catch (error) {
          console.error("Erro ao buscar nickname:", error);
        } finally {
          setIsFetchingNickname(false);
        }
      };
      fetchNickname();
    } else {
      setNickname("Membro VIP");
      setIsFetchingNickname(false);
    }
  }, [user]);

  const navLinks = [
    { to: "/", label: "Curated" },
    { to: "/editorial", label: "Editorial" },
    { to: "/biblioteca", label: "Archives" },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-[#F2F0E9]/90 dark:bg-[#0D0D12]/80 backdrop-blur-[20px] border-b border-black/5 dark:border-[#C9A84C]/10 transition-all duration-500">
      <div className="flex justify-between items-center px-6 md:px-12 py-5 w-full max-w-screen-2xl mx-auto">
        
        {/* Logo Cinematográfica */}
        <Link to="/" className="flex items-center gap-4 group">
          <img src={logoHero} alt="Mentalidade em Cena" className="h-9 md:h-11 w-auto object-contain transition-transform duration-700 group-hover:scale-105" />
          <div className="flex flex-col">
             <span className="text-lg md:text-xl font-serif font-bold tracking-tighter text-[#0D0D12] dark:text-[#FAF8F5] leading-none">
              Mentalidade
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C9A84C] font-sans font-bold">
              Em Cena
            </span>
          </div>
        </Link>

        {/* Desktop Navigation - Estilo Stitch */}
        <nav className="hidden md:flex items-center space-x-12">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`font-sans text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-300 relative py-2 ${
                location.pathname === link.to
                  ? "text-[#C9A84C]"
                  : "text-zinc-600 dark:text-zinc-500 hover:text-black dark:hover:text-[#FAF8F5]"
              }`}
            >
              {link.label}
              {location.pathname === link.to && (
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#C9A84C] animate-in fade-in slide-in-from-left-2" />
              )}
            </Link>
          ))}
        </nav>

        {/* User Actions + Theme Toggle (Desktop) */}
        <div className="hidden md:flex items-center gap-3">
          {/* ── ThemeToggle Global ── */}
          <div className="flex items-center justify-center rounded-full border border-black/5 dark:border-white/5 bg-black/[0.03] dark:bg-white/[0.04] hover:scale-110 transition-transform">
            <ThemeToggle />
          </div>

          {user ? (
            <div className="flex items-center gap-4 pl-4 border-l border-black/10 dark:border-white/5">
              <div className="flex flex-col items-end">
                <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Membro</span>
                <span className="text-xs font-serif text-[#0D0D12] dark:text-[#FAF8F5] max-w-[120px] truncate">
                  {isFetchingNickname ? "..." : nickname}
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                {(user.email?.toLowerCase() === ADMIN_EMAIL?.toLowerCase() || isAdmin) && (
                  <Link to="/admin" className="p-2 text-zinc-500 hover:text-[#C9A84C] transition-colors" title="Painel">
                    <span className="material-symbols-outlined text-xl">dashboard</span>
                  </Link>
                )}
                <button onClick={signOut} className="p-2 text-zinc-500 hover:text-red-400 transition-colors" title="Sair">
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <Link to="/auth">
              <button className="px-8 py-2.5 rounded-full bg-[#C9A84C] text-[#0D0D12] text-[11px] font-bold uppercase tracking-[0.15em] transition-all hover:bg-[#b0923e] hover:scale-105 active:scale-95 shadow-lg shadow-[#C9A84C]/10">
                Acessar Acervo
              </button>
            </Link>
          )}
        </div>

        {/* Mobile: Theme Toggle + Hamburger */}
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button className="text-[#C9A84C] p-2">
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:w-[350px] border-[#C9A84C]/10 bg-[#0D0D12]/98 backdrop-blur-2xl p-0">
              <SheetHeader className="p-8 border-b border-white/5">
                <SheetTitle className="flex items-center gap-3 font-serif text-[#FAF8F5] text-2xl">
                  Menu
                </SheetTitle>
              </SheetHeader>
              
              <nav className="flex flex-col p-8 gap-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className={`text-2xl font-serif transition-all ${
                      location.pathname === link.to ? "text-[#C9A84C] translate-x-4" : "text-zinc-500"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                
                <div className="mt-8 pt-8 border-t border-white/5">
                  {user ? (
                    <div className="flex flex-col gap-6">
                      <div className="flex items-center gap-4">
                        <UserCircle className="h-8 w-8 text-[#C9A84C]" />
                        <span className="text-xl text-[#FAF8F5]">{nickname}</span>
                      </div>
                      <button onClick={() => { signOut(); setOpen(false); }} className="flex items-center gap-2 text-red-400 uppercase text-xs font-bold tracking-widest">
                        <LogOut className="h-4 w-4" /> Encerrar Sessão
                      </button>
                    </div>
                  ) : (
                    <Link to="/auth" onClick={() => setOpen(false)}>
                      <button className="w-full py-5 rounded-2xl bg-[#C9A84C] text-[#0D0D12] font-bold uppercase tracking-widest">
                        Acessar Acervo
                      </button>
                    </Link>
                  )}
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;