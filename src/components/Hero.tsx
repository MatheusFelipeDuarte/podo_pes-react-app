import { Plus } from "lucide-react";
import dayanePortrait from "@/assets/dayane-portrait.jpg";
import logo from "@/assets/logo-espacopes.jpg";
import { getWhatsAppUrl } from "@/data/clinic";
import { WhatsAppIcon } from "@/components/BrandIcons";

const Hero = () => {
  const promises = [
    "Cuidando dos seus Pés há mais de 9 anos",
    "Avaliação cuidadosa antes de qualquer procedimento",
    "Cuidado que devolve liberdade de movimento"
  ];

  return (
    <section id="topo" className="bg-gradient-soft py-10 sm:py-14 lg:py-16 border-b border-border/60">
      <div className="mx-auto px-4 sm:px-6 lg:px-[8%] max-w-[1440px]">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-8 text-left">
            <div className="space-y-5">
              <div className="w-full max-w-[440px]">
                <img
                  src={logo}
                  alt="Espaço Pés - Podologia, Especialização e Saúde"
                  className="w-full max-w-[340px] sm:max-w-[420px] h-auto object-contain mix-blend-multiply"
                />
              </div>

              <h1 className="heading-fluid font-serif text-foreground">
                Podologia <span className="text-primary-deep">perto de você</span>
              </h1>

              <ul className="space-y-2.5 text-base sm:text-lg text-muted-foreground pt-1">
                {promises.map((item) => (
                  <li key={item} className="flex items-center gap-3 leading-relaxed">
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full bg-primary-deep shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={getWhatsAppUrl("Olá! Venho do site e gostaria de agendar uma consulta.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill--whatsapp text-[#146c37]"
              >
                <span className="btn-pill-icon bg-[#25D366] text-white shadow-[0_0_16px_rgba(37,211,102,0.45)]">
                  <WhatsAppIcon className="w-5 h-5" />
                </span>
                <span>Agendar Consulta</span>
              </a>

              <a
                href={getWhatsAppUrl("Olá! Venho do site, estou com uma emergência e gostaria de agendar uma consulta.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill--emergency text-[#c62828]"
              >
                <span className="btn-pill-icon bg-[#d32f2f] text-white shadow-[0_0_16px_rgba(211,47,47,0.45)]">
                  <Plus className="w-5 h-5 stroke-[3]" aria-hidden="true" />
                </span>
                <span>Emergência</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <figure className="w-full max-w-[400px] rounded-2xl overflow-hidden shadow-panel border border-primary/25 bg-white">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src={dayanePortrait}
                  alt="Dayane Camarinha, podóloga especialista em Mogi das Cruzes"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="px-5 py-3.5 bg-white border-t border-border/50 flex items-center justify-between text-xs sm:text-sm">
                <span className="font-semibold text-foreground">Dayane Camarinha</span>
                <span className="text-primary-deep font-medium">Podóloga &amp; Nutricionista</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
