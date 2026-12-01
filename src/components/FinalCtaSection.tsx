import { getWhatsAppUrl } from "@/data/clinic";
import { WhatsAppIcon } from "@/components/BrandIcons";

const FinalCtaSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-surface-dark text-white text-center">
      <div className="mx-auto px-4 sm:px-6 lg:px-[8%] max-w-[960px]">
        <h2 className="heading-fluid font-serif text-white">
          Cuide de quem te sustenta o <span className="text-primary">dia inteiro</span>
        </h2>
        <p className="text-base sm:text-lg text-white/75 font-light max-w-2xl mx-auto mt-4 mb-8 leading-relaxed">
          Agende sua avaliação particular no Espaço Pés em Mogi das Cruzes e experimente um atendimento podológico acolhedor, técnico e sem pressa.
        </p>
        <a
          href={getWhatsAppUrl("Olá! Quero agendar minha consulta no Espaço Pés.")}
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
    </section>
  );
};

export default FinalCtaSection;
