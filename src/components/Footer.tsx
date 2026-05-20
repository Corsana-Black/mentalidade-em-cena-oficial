import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#0E0E13] w-full py-16 border-t border-[#4D4637]/10 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[150px] bg-[radial-gradient(circle,rgba(201,168,76,0.02)_0%,transparent_70%)] pointer-events-none" />

      <div className="flex flex-col gap-12 px-6 md:px-12 w-full max-w-screen-2xl mx-auto relative z-10">
        {/* Row 1: Brand + Nav + Copyright */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
          <div className="text-xl font-['Playfair_Display'] font-bold tracking-wide text-[#E6C364] hover:text-[#FAF8F5] transition-colors duration-500">
            Mentalidade em Cena
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 md:gap-10">
            {[
              { label: "Privacidade", path: "#" },
              { label: "Termos", path: "#" },
              { label: "Manifesto", path: "/manifesto" },
              { label: "Contato", path: "#" },
            ].map((link, idx) => (
              <a
                key={idx}
                href={link.path}
                className="font-sans text-[11px] tracking-[0.2em] uppercase font-semibold text-[#D0C5B2]/60 hover:text-[#E6C364] transition-all duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-[1.03] block"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="font-sans text-[11px] tracking-[0.15em] uppercase font-medium text-[#D0C5B2]/40 text-center lg:text-right">
            © {new Date().getFullYear()} Mentalidade em Cena. Cinematic Stillness.
          </div>
        </div>

        {/* Row 2: Social Media */}
        <div className="flex justify-center items-center gap-8 pt-8 border-t border-[#4D4637]/10">
          {[
            {
              href: "https://www.instagram.com/mentalidadeemcena",
              title: "Instagram",
              icon: (
                <svg className="w-5 h-5 text-[#C9A84C] group-hover:text-[#E6C364] transition-colors duration-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              ),
            },
            {
              href: "https://www.tiktok.com/@mentalidadeemcena",
              title: "TikTok",
              icon: (
                <svg className="w-5 h-5 text-[#C9A84C] group-hover:text-[#E6C364] transition-colors duration-500" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 6.34-6.34V9.05a8.27 8.27 0 0 0 4.76 1.51V7.12a4.83 4.83 0 0 1-1-.43z"/>
                </svg>
              ),
            },
            {
              href: "https://www.youtube.com/@mentalidadeemcena",
              title: "YouTube",
              icon: (
                <svg className="w-5 h-5 text-[#C9A84C] group-hover:text-[#E6C364] transition-colors duration-500" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.546 12 3.546 12 3.546s-7.505 0-9.377.504A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.504 9.376.504 9.376.504s7.505 0 9.377-.504a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              ),
            },
          ].map((social, idx) => (
            <a
              key={idx}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center w-11 h-11 rounded-full border border-[#C9A84C]/10 bg-[#111118] transition-all duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-[1.08] hover:border-[#C9A84C]/30 shadow-lg"
              title={social.title}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
