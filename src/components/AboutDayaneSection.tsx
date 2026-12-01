import { Link } from "react-router-dom";
import { GraduationCap, Award, ArrowRight } from "lucide-react";
import dayanePortrait2 from "@/assets/dayane-portrait-2.jpg";
import { getWhatsAppUrl } from "@/data/clinic";
import { WhatsAppIcon } from "@/components/BrandIcons";

const AboutDayaneSection = () => {
  return (
    <section id="sobre-dayane" className="py-16 lg:py-24 bg-gradient-soft border-b border-border/50">
      <div className="mx-auto px-4 sm:px-6 lg:px-[8%] max-w-[1440px]">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
            <div className="w-full max-w-[420px] rounded-2xl overflow-hidden shadow-panel border border-primary/25 bg-white">
              <img
                src={dayanePortrait2}
                alt="Dayane Camarinha, podóloga e proprietária do Espaço Pés"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6 text-left order-1 lg:order-2">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-secondary-deep">
              Sobre a Especialista
            </p>

            <h2 className="heading-fluid font-serif text-foreground">
              Dayane <span className="text-primary-deep">Camarinha</span>
            </h2>

            <p className="font-serif italic text-lg sm:text-xl text-primary-deep">
              &ldquo;Cuidar dos pés também é cuidar de histórias.&rdquo;
            </p>

            <div className="space-y-4 text-muted-foreground text-base leading-relaxed">
              <p>
                Com uma trajetória pautada pela qualificação contínua, Dayane alia formação técnica em Nutrição e Dietética à graduação em Tecnologia em Podologia pela UniCesumar, oferecendo um cuidado preventivo, completo e integrado.
              </p>
              <p>
                Pós-graduada em Podologia com ênfase em Pé Diabético pela Universidade Facuminas, atua no tratamento de afecções complexas, feridas e lesões dermatológicas, tendo também atuado como docente convidada em cursos de aperfeiçoamento.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 pt-1">
              <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-foreground bg-white p-3.5 rounded-xl border border-primary/25 shadow-soft">
                <GraduationCap className="w-5 h-5 text-primary-deep shrink-0" aria-hidden="true" />
                <span>Graduação e Pós-Graduação</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-foreground bg-white p-3.5 rounded-xl border border-primary/25 shadow-soft">
                <Award className="w-5 h-5 text-accent-deep shrink-0" aria-hidden="true" />
                <span>Capacitada em Pé Diabético</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <a
                href={getWhatsAppUrl("Olá! Gostaria de agendar uma consulta com a Dayane.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill--whatsapp"
              >
                <span className="btn-pill-icon bg-[#25D366] text-white shadow-[0_0_16px_rgba(37,211,102,0.45)]">
                  <WhatsAppIcon className="w-5 h-5" />
                </span>
                <span>Agendar com Dayane</span>
              </a>

              <Link
                to="/sobre-dayane"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary-deep hover:underline underline-offset-4"
              >
                <span>Ver trajetória completa</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutDayaneSection;
