import { Instagram, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";

const socials = [
  {
    label: "Instagram",
    icon: Instagram,
    href: "https://instagram.com",
  },
  {
    label: "YouTube",
    icon: Youtube,
    href: "https://youtube.com",
  },
  {
    label: "TikTok",
    icon: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.18a8.16 8.16 0 004.76 1.52v-3.4a4.85 4.85 0 01-1-.61z" />
      </svg>
    ),
    href: "https://tiktok.com",
  },
];

const SocialBar = () => {
  return (
    <div className="flex items-center gap-2">
      {socials.map((s) => (
        <Button
          key={s.label}
          variant="ghost"
          size="icon"
          asChild
          className="h-12 w-12 text-primary opacity-100 hover:text-primary/80"
        >
          <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
            <s.icon className="h-8 w-8" />
          </a>
        </Button>
      ))}
    </div>
  );
};

export default SocialBar;
