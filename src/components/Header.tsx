import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, MapPin, Clock } from "lucide-react";
import logo from "@/assets/logo-espacopes.jpg";
import { CLINIC_INFO, getWhatsAppUrl } from "@/data/clinic";
import { WhatsAppIcon } from "@/components/BrandIcons";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  const navItems = [
    { label: "Procedimentos", to: isHomePage ? "#procedimentos" : "/#procedimentos", isRoute: false },
    { label: "Diferenciais", to: isHomePage ? "#diferenciais" : "/#diferenciais", isRoute: false },
    { label: "Especialista", to: isHomePage ? "#sobre-dayane" : "/sobre-dayane", isRoute: !isHomePage },
    { label: "Resultados", to: isHomePage ? "#resultados" : "/#resultados", isRoute: false },
    { label: "Depoimentos", to: isHomePage ? "#depoimentos" : "/#depoimentos", isRoute: false },
    { label: "Dúvidas", to: isHomePage ? "#faq" : "/#faq", isRoute: false },
    { label: "Clínica", to: isHomePage ? "#localizacao" : "/#localizacao", isRoute: false },
    { label: "Dicas", to: "/blog", isRoute: true }
  ];

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[1000] focus:bg-white focus:text-foreground focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-strong font-semibold text-sm"
      >
        Ir para o conteúdo
      </a>

      <div className="bg-surface-footer border-b border-white/10 text-[11px] sm:text-xs text-white/85">
        <div className="mx-auto px-4 sm:px-6 lg:px-[8%] max-w-[1440px] py-1.5 flex items-center justify-between gap-3">
          <a
            href={getWhatsAppUrl("Olá! Vim do site e gostaria de mais informações.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-white hover:text-primary transition-colors shrink-0"
          >
            <Phone className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
            <span>{CLINIC_INFO.phoneDisplay}</span>
          </a>

          <a
            href={CLINIC_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 text-white/80 hover:text-white transition-colors truncate"
          >
            <MapPin className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
            <span className="truncate">
              Rua Senador Dantas, 484 (Sala 6) - Casarão Maestro Berti, Mogi das Cruzes
            </span>
          </a>

          <div className="inline-flex items-center gap-1.5 text-white/85 shrink-0 lg:mr-4">
            <Clock className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Seg a Sex: 8h às 20h</span>
            <span className="sm:hidden">Seg–Sex: 8h–20h</span>
            <span className="text-white/35" aria-hidden="true">&bull;</span>
            <span className="hidden sm:inline">Sábado: 9h às 17h</span>
            <span className="sm:hidden">Sáb: 9h–17h</span>
          </div>
        </div>
      </div>

      <header
        id="siteHeader"
        className="sticky top-0 z-50 bg-surface-dark/95 backdrop-blur-md border-b border-white/15 shadow-soft"
      >
        <div className="mx-auto px-4 sm:px-6 lg:px-[8%] max-w-[1440px]">
          <div className="flex items-center justify-between min-h-[64px] py-1.5 gap-4">
            <Link
              to="/"
              className="inline-flex items-center bg-white px-2.5 py-1 rounded-xl shadow-sm hover:opacity-95 transition-opacity shrink-0"
              aria-label="Espaço Pés - Página inicial"
            >
              <img
                src={logo}
                alt="Espaço Pés Podologia"
                className="h-10 sm:h-11 w-auto object-contain"
              />
            </Link>

            <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-5 xl:gap-6">
              {navItems.map((item) =>
                item.isRoute ? (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="text-[0.875rem] font-medium text-white/90 hover:text-primary transition-colors whitespace-nowrap"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    href={item.to}
                    className="text-[0.875rem] font-medium text-white/90 hover:text-primary transition-colors whitespace-nowrap"
                  >
                    {item.label}
                  </a>
                )
              )}

              <a
                href={getWhatsAppUrl("Olá! Gostaria de agendar um atendimento.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill--sm btn-pill--whatsapp ml-2 shrink-0"
              >
                <span className="btn-pill-icon bg-[#25D366] text-white shadow-[0_0_12px_rgba(37,211,102,0.45)]">
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                </span>
                <span>Contato</span>
              </a>
            </nav>

            <div className="flex items-center gap-2 lg:hidden">
              <a
                href={getWhatsAppUrl("Olá! Gostaria de agendar um atendimento.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill--sm btn-pill--whatsapp"
              >
                <span className="btn-pill-icon bg-[#25D366] text-white">
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                </span>
                <span>Agendar</span>
              </a>

              <button
                type="button"
                className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-expanded={isMenuOpen}
                aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden bg-surface-dark border-t border-white/15">
            <nav aria-label="Menu mobile" className="px-4 py-4 space-y-1">
              {navItems.map((item) =>
                item.isRoute ? (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="block px-3 py-2.5 rounded-lg text-white/90 hover:text-primary hover:bg-white/5 text-sm font-medium transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    href={item.to}
                    className="block px-3 py-2.5 rounded-lg text-white/90 hover:text-primary hover:bg-white/5 text-sm font-medium transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                )
              )}
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
