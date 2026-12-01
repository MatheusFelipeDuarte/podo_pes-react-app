import { Link } from "react-router-dom";
import { ShieldCheck, Award } from "lucide-react";
import logo from "@/assets/logo-espacopes.jpg";
import { CLINIC_INFO, getWhatsAppUrl } from "@/data/clinic";

const Footer = () => {
  const aiPrompt = encodeURIComponent(
    `Pesquise informações sobre a clínica ${CLINIC_INFO.fullName}, da podóloga ${CLINIC_INFO.specialist}, localizada na ${CLINIC_INFO.fullAddress}.`
  );

  const aiLinks = [
    { name: "ChatGPT", href: `https://chatgpt.com/?q=${aiPrompt}` },
    { name: "Claude", href: `https://claude.ai/new?q=${aiPrompt}` },
    { name: "Perplexity", href: `https://www.perplexity.ai/search?q=${aiPrompt}` },
    { name: "Google IA", href: `https://www.google.com/search?udm=50&q=${aiPrompt}` }
  ];

  return (
    <footer className="bg-surface-footer text-white border-t border-surface-mid">
      <div className="mx-auto px-4 sm:px-6 lg:px-[8%] max-w-[1440px] pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
          <div className="space-y-4">
            <Link to="/" className="inline-block bg-white px-3 py-1.5 rounded-xl">
              <img src={logo} alt="Espaço Pés Podologia" className="h-11 w-auto object-contain" />
            </Link>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm font-light">
              Clínica de podologia especializada em saúde dos pés e pé diabético em Mogi das Cruzes, sob cuidado de Dayane Camarinha.
            </p>
            <div className="flex flex-wrap gap-3 text-xs text-white/70 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-primary" aria-hidden="true" />
                Biossegurança hospitalar
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="w-4 h-4 text-accent" aria-hidden="true" />
                Certificação Facuminas
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/90">
              Navegação
            </h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="/#procedimentos" className="hover:text-primary transition-colors">
                  Procedimentos
                </a>
              </li>
              <li>
                <a href="/#diferenciais" className="hover:text-primary transition-colors">
                  Diferenciais
                </a>
              </li>
              <li>
                <Link to="/sobre-dayane" className="hover:text-primary transition-colors">
                  Sobre Dayane Camarinha
                </Link>
              </li>
              <li>
                <a href="/#resultados" className="hover:text-primary transition-colors">
                  Resultados
                </a>
              </li>
              <li>
                <a href="/#depoimentos" className="hover:text-primary transition-colors">
                  Depoimentos
                </a>
              </li>
              <li>
                <a href="/#faq" className="hover:text-primary transition-colors">
                  Perguntas Frequentes
                </a>
              </li>
              <li>
                <a href="/#localizacao" className="hover:text-primary transition-colors">
                  Clínica e Localização
                </a>
              </li>
              <li>
                <Link to="/blog" className="hover:text-primary transition-colors">
                  Dicas de Podologia
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/90">
              Contato
            </h3>
            <ul className="space-y-2 text-sm text-white/75 font-light">
              <li>
                <a
                  href={getWhatsAppUrl("Olá! Vim pelo rodapé do site.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors font-medium text-white"
                >
                  WhatsApp: {CLINIC_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-primary transition-colors">
                  {CLINIC_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  Instagram: {CLINIC_INFO.instagramHandle}
                </a>
              </li>
              <li className="pt-1 text-white/65">
                {CLINIC_INFO.addressLine1}
                <br />
                {CLINIC_INFO.addressLine2} — {CLINIC_INFO.addressCity}
              </li>
            </ul>
          </div>
        </div>

        <div className="py-5 border-b border-white/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.82rem] font-light text-white/65">
          <span>Pesquise a Espaço Pés na IA:</span>
          <div className="flex flex-wrap gap-4">
            {aiLinks.map((ai) => (
              <a
                key={ai.name}
                href={ai.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-primary transition-colors"
              >
                {ai.name}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/55">
          <p>
            &copy; {new Date().getFullYear()} {CLINIC_INFO.fullName}. Todos os direitos reservados.
          </p>
          <p>{CLINIC_INFO.addressCity}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
