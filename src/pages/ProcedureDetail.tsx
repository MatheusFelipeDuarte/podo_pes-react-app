import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, Plus } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { PROCEDURES } from "@/data/procedures";
import { getWhatsAppUrl } from "@/data/clinic";
import { WhatsAppIcon } from "@/components/BrandIcons";

const ProcedureDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const procedure = PROCEDURES.find((item) => item.slug === slug);

  if (!procedure) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <Header />
        <main id="main" className="flex-grow py-20 px-4 text-center">
          <div className="max-w-xl mx-auto space-y-6">
            <h1 className="heading-fluid font-serif text-foreground">
              Procedimento não encontrado
            </h1>
            <p className="text-muted-foreground">
              Veja todos os tratamentos disponíveis na clínica Espaço Pés.
            </p>
            <Link to="/#procedimentos" className="btn-pill">
              <span>Voltar para Procedimentos</span>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary selection:text-white">
      <Header />

      <main id="main" className="flex-grow">
        <section className="bg-gradient-soft py-12 sm:py-16 lg:py-20 border-b border-border/50">
          <div className="mx-auto px-4 sm:px-6 lg:px-[8%] max-w-[1440px]">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-accent-deep">
                  Procedimento Clínico
                </p>
                <h1 className="heading-fluid font-serif text-foreground">
                  {procedure.title}
                </h1>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                  {procedure.heroSummary}
                </p>

                <div className="pt-1">
                  <a
                    href={getWhatsAppUrl(procedure.whatsappMessage)}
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

                <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-foreground/85 pt-2">
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-primary-deep" aria-hidden="true" />
                    Duração média: {procedure.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-primary-deep" aria-hidden="true" />
                    Biossegurança hospitalar e atendimento particular
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="w-full max-w-[440px] rounded-2xl overflow-hidden shadow-panel border border-primary/25 bg-white aspect-[4/3]">
                  <img
                    src={procedure.image}
                    alt={procedure.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <article className="mx-auto px-4 sm:px-6 max-w-4xl py-14 lg:py-20 space-y-12">
          <section className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground">
              Como funciona o tratamento
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-base">
              {procedure.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground">
              Principais indicações e sintomas
            </h2>
            <ul className="space-y-2.5 text-muted-foreground">
              {procedure.symptoms.map((symptom) => (
                <li key={symptom} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-2 h-2 rounded-full bg-primary-deep shrink-0"
                  />
                  <span className="leading-relaxed">{symptom}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground">
              Passo a passo do atendimento
            </h2>
            <ol className="space-y-4">
              {procedure.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-gradient-soft border border-primary/20"
                >
                  <span className="w-8 h-8 rounded-full bg-surface-dark text-white text-sm font-semibold flex items-center justify-center shrink-0">
                    {index + 1}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-semibold text-foreground text-base">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground">
              Cuidados e orientações
            </h2>
            <ul className="space-y-2.5 text-muted-foreground">
              {procedure.careTips.map((tip) => (
                <li key={tip} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-primary-deep mt-1 shrink-0" aria-hidden="true" />
                  <span className="leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground">
              Dúvidas frequentes sobre {procedure.title}
            </h2>
            <div className="divide-y divide-border border-y border-border">
              {procedure.faqs.map((faq) => (
                <details key={faq.question} className="group">
                  <summary className="flex items-center justify-between gap-4 py-4 px-1 text-base font-medium text-foreground cursor-pointer list-none hover:text-primary-deep transition-colors">
                    <span>{faq.question}</span>
                    <Plus
                      className="w-5 h-5 text-primary-deep shrink-0 transition-transform duration-200 group-open:rotate-45"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="pb-4 px-1 text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </section>

          <section className="bg-surface-dark text-white rounded-2xl p-8 sm:p-10 text-center space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl text-white">
              Agende seu atendimento em <span className="text-primary">Mogi das Cruzes</span>
            </h2>
            <p className="text-white/75 text-sm sm:text-base max-w-xl mx-auto font-light">
              Fale diretamente pelo WhatsApp com a clínica Espaço Pés e escolha o melhor horário com Dayane Camarinha.
            </p>
            <a
              href={getWhatsAppUrl(procedure.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-pill--whatsapp"
            >
              <span className="btn-pill-icon bg-[#25D366] text-white shadow-[0_0_16px_rgba(37,211,102,0.45)]">
                <WhatsAppIcon className="w-5 h-5" />
              </span>
              <span>Agendar Consulta</span>
            </a>
          </section>

          <div className="pt-2">
            <Link
              to="/#procedimentos"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary-deep hover:underline underline-offset-4"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar para Procedimentos</span>
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default ProcedureDetail;
