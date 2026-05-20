import { Instagram, Youtube } from "lucide-react";

const socials = [
  {
    label: "Instagram",
    icon: (props: any) => <Instagram {...props} />,
    href: "https://instagram.com/seu_perfil", // Ed, lembre de colocar seus links reais aqui
  },
  {
    label: "YouTube",
    icon: (props: any) => <Youtube {...props} />,
    href: "https://youtube.com/seu_canal",
  },
  {
    label: "TikTok",
    icon: (props: any) => (
      <svg viewBox="0 0 24 24" {...props} fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.18a8.16 8.16 0 004.76 1.52v-3.4a4.85 4.85 0 01-1-.61z" />
      </svg>
    ),
    href: "https://tiktok.com/@seu_perfil",
  },
];

const SocialBar = () => {
  return (
    <div className="flex items-center gap-6">
      {socials.map((s) => (
        <a 
          key={s.label}
          href={s.href} 
          target="_blank" 
          rel="noopener noreferrer" 
          aria-label={s.label}
          className="group relative p-2 transition-all duration-500"
        >
          {/* O Ícone: Reduzi para 20px (mais sofisticado) e usei o dourado champanhe sutil */}
          <s.icon className="h-5 w-5 text-[#C9A84C]/60 transition-all duration-500 group-hover:text-[#C9A84C] group-hover:scale-110" />
          
          {/* Brilho sutil no hover (Efeito de Cinema) */}
          <span className="absolute inset-0 rounded-full bg-[#C9A84C]/0 blur-md transition-all duration-500 group-hover:bg-[#C9A84C]/10" />
        </a>
      ))}
    </div>
  );
};

export default SocialBar;