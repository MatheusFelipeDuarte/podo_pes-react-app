import { Plus } from "lucide-react";
import chamarizImg from "@/assets/chamariz.jpg";
import { HOME_FAQS } from "@/data/clinic";

const FaqSection = () => {
  return (
    <section id="faq" className="py-16 lg:py-24 bg-white border-b border-border/50">
      <div className="mx-auto px-4 sm:px-6 lg:px-[8%] max-w-[1440px]">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 text-left space-y-6">
            <div>
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-secondary-deep mb-2">
                Dúvidas Comuns
              </p>
              <h2 className="heading-fluid font-serif text-foreground">
                Perguntas Frequentes
              </h2>
            </div>

            <div className="max-w-[280px] rounded-2xl overflow-hidden border border-primary/25 shadow-panel bg-white">
              <img
                src={chamarizImg}
                alt="Instrumentais esterilizados utilizados nos atendimentos do Espaço Pés"
                className="w-full aspect-[4/5] object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="font-serif text-2xl sm:text-3xl lg:text-4xl text-foreground leading-snug mb-8">
              Esclareça suas principais dúvidas antes da{" "}
              <span className="text-primary-deep">consulta</span>
            </p>

            <div className="divide-y divide-border border-y border-border">
              {HOME_FAQS.map((item) => (
                <details key={item.question} className="group">
                  <summary className="flex items-center justify-between gap-4 py-4 px-1 text-base sm:text-lg font-medium text-foreground cursor-pointer list-none hover:text-primary-deep transition-colors">
                    <span>{item.question}</span>
                    <Plus
                      className="w-5 h-5 text-primary-deep shrink-0 transition-transform duration-200 group-open:rotate-45"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="pb-5 px-1 max-w-[65ch] text-[0.98rem] text-muted-foreground leading-relaxed">
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
