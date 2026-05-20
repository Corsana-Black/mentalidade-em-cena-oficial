import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { articles } from "@/lib/articles";
import { Badge } from "@/components/ui/badge";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const results = query.trim().length > 1
    ? articles.filter(
        (a) =>
          a.title.toLowerCase().includes(query.toLowerCase()) ||
          a.content.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
    : [];

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/busca?q=${encodeURIComponent(query.trim())}`);
      setOpen(false);
      setQuery("");
    }
  };

  return (
    <div ref={ref} className="relative">
      <form onSubmit={handleSubmit} className="relative">
        <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          placeholder="Buscar lições..."
          className="h-9 w-44 pl-8 pr-8 text-sm md:w-56"
        />
        {query && (
          <button type="button" onClick={() => { setQuery(""); setOpen(false); }} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </form>

      {open && results.length > 0 && (
        <div className="absolute right-0 top-full z-50 mt-1 w-80 overflow-hidden rounded-lg border bg-popover shadow-lg animate-fade-in">
          {results.map((a) => (
            <button
              key={a.id}
              onClick={() => { navigate(`/article/${a.slug}`); setOpen(false); setQuery(""); }}
              className="flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors hover:bg-muted"
            >
              <img src={a.image} alt="" className="h-10 w-14 shrink-0 rounded object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{a.title}</p>
                <Badge variant="secondary" className="mt-0.5 text-[10px]">{a.category}</Badge>
              </div>
            </button>
          ))}
          <button
            onClick={handleSubmit as any}
            className="flex w-full items-center justify-center gap-1.5 border-t px-3 py-2 text-xs font-medium text-primary hover:bg-muted"
          >
            <Search className="h-3 w-3" /> Ver todos os resultados
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
