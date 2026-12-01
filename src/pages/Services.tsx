import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FinalCtaSection from "@/components/FinalCtaSection";
import { ADDITIONAL_SPECIALTIES, PROCEDURES } from "@/data/procedures";
import { getWhatsAppUrl } from "@/data/clinic";

const Services = () => {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary selection:text-white">
      <Header />

      <main id="main" className="flex-grow">
        <section className="py-16 lg:py-20 bg-gradient-soft border-b border-border/50">
          <div className="mx-auto px-4 sm:px-6 lg:px-[8%] max-w-[1440px] text-center">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-accent-deep mb-2">
              Serviços Especializados
            </p>
            <h1 className="heading-fluid font-serif text-foreground max-w-3xl mx-auto">
              Tratamentos completos para a{" "}
              <span className="text-primary-deep">saúde dos seus pés</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mt-4 leading-relaxed">
              Com Dayane Camarinha, você conta com protocolos modernos, biossegurança hospitalar e atendimento particular individualizado.
            </p>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-white border-b border-border/50">
          <div className="mx-auto px-4 sm:px-6 lg:px-[8%] max-w-[1440px]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PROCEDURES.map((procedure) => (
                <Link
                  key={procedure.slug}
                  to={`/procedimentos/${procedure.slug}`}
                  className="editorial-card overflow-hidden flex flex-col justify-between group"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden bg-muted">
                      <img
                        src={procedure.image}
                        alt={procedure.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-6 space-y-2.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-primary-deep">
                        {procedure.duration}
                      </span>
                      <h2 className="font-serif text-2xl text-foreground group-hover:text-primary-deep transition-colors">
                        {procedure.title}
                      </h2>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {procedure.shortDesc}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-2 flex items-center gap-1.5 text-xs font-semibold text-primary-deep">
                    <span>Ver detalhes do procedimento</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20 bg-gradient-soft border-b border-border/50">
          <div className="mx-auto px-4 sm:px-6 lg:px-[8%] max-w-[1200px]">
            <h2 className="heading-fluid font-serif text-foreground text-center mb-10">
              Cuidados por faixa etária
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {ADDITIONAL_SPECIALTIES.map((item) => (
                <div
                  key={item.title}
                  className="editorial-card overflow-hidden grid sm:grid-cols-5 items-center"
                >
                  <div className="sm:col-span-2 h-full min-h-[180px] bg-muted">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="sm:col-span-3 p-6 space-y-3">
                    <h3 className="font-serif text-2xl text-foreground">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                    <a
                      href={getWhatsAppUrl(`Olá! Gostaria de agendar atendimento de ${item.title}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-deep hover:underline"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Consultar horários</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FinalCtaSection />
      </main>

      <Footer />
    </div>
  );
};

export default Services;
