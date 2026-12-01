import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PROCEDURES } from "@/data/procedures";
import { getWhatsAppUrl } from "@/data/clinic";
import { WhatsAppIcon } from "@/components/BrandIcons";

const Services = () => {
  return (
    <section id="procedimentos" className="py-16 lg:py-24 bg-[#f4f7f8] border-b border-border/60">
      <div className="mx-auto px-4 sm:px-6 lg:px-[8%] max-w-[1440px]">
        <div className="text-center max-w-4xl mx-auto mb-12">
          <h2 className="heading-fluid font-serif text-foreground">
            Procedimentos e tratamentos para alívio dos{" "}
            <span className="text-primary-deep">seus pés.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {PROCEDURES.map((procedure) => (
            <Link
              key={procedure.slug}
              to={`/procedimentos/${procedure.slug}`}
              className="editorial-card min-h-[164px] p-7 flex flex-col items-center justify-center text-center group"
            >
              <h3 className="font-serif text-[1.35rem] font-medium text-foreground group-hover:text-primary-deep transition-colors">
                {procedure.title}
              </h3>
              <p className="text-[0.92rem] text-muted-foreground mt-2 leading-snug">
                {procedure.shortDesc}
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-deep mt-4">
                <span>Saiba mais</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        <div className="flex justify-center">
          <a
            href={getWhatsAppUrl("Olá! Gostaria de agendar um procedimento no Espaço Pés.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill btn-pill--whatsapp"
          >
            <span className="btn-pill-icon bg-[#25D366] text-white shadow-[0_0_16px_rgba(37,211,102,0.45)]">
              <WhatsAppIcon className="w-5 h-5" />
            </span>
            <span>Agendar Consulta</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
