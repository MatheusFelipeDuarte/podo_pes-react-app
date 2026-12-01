import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FinalCtaSection from "@/components/FinalCtaSection";
import { GraduationCap, Award, Heart, Target, BookOpen, Briefcase } from "lucide-react";
import { WhatsAppIcon } from "@/components/BrandIcons";
import dayanePortrait2 from "@/assets/dayane-portrait-2.jpg";
import sobreDayaneImg from "@/assets/sobre-dayane.jpeg";
import podologiaImg from "@/assets/tratamentos/1-podologia-normal.jpg";
import peDiabeticoImg from "@/assets/tratamentos/2-pe-diabetico.jpg";
import podogeriatriaImg from "@/assets/tratamentos/3-podogeriatria.jpg";
import micoseImg from "@/assets/tratamentos/4-micose.jpg";
import feridasImg from "@/assets/tratamentos/5-eridas.jpg";
import podopediatriaImg from "@/assets/tratamentos/6-podopediatria.jpg";
import infeccoesImg from "@/assets/tratamentos/7-infecções.jpg";
import { CLINIC_INFO, getWhatsAppUrl } from "@/data/clinic";

const AboutDayane = () => {
  const formacoes = [
    "Pós-graduada em Podologia — Universidade Facuminas",
    "Pós-graduação em Enfermagem em Dermatologia e Tratamento de Feridas",
    "Pós-graduação em Diabetes e Complicações Crônicas",
    "Graduação em Tecnologia em Podologia — UniCesumar",
    "Técnico em Nutrição e Dietética — Colégio Paschoal Dantas"
  ];

  const cursosExtracurriculares = [
    "Alta Frequência na Podologia",
    "Ozonioterapia Aplicada",
    "Micologia Clínica",
    "Podologia Continuada",
    "Podogeriatria",
    "Eletrocautério para Verruga Plantar",
    "Órteses Ungueais"
  ];

  const areasAtuacao = [
    { title: "Podologia", image: podologiaImg },
    { title: "Pé Diabético", image: peDiabeticoImg },
    { title: "Podogeriatria", image: podogeriatriaImg },
    { title: "Micologia", image: micoseImg },
    { title: "Feridas", image: feridasImg },
    { title: "Podopediatria", image: podopediatriaImg },
    { title: "Infecções", image: infeccoesImg }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary selection:text-white">
      <Header />

      <main id="main" className="flex-grow">
        <section className="py-16 lg:py-20 bg-gradient-soft border-b border-border/50">
          <div className="mx-auto px-4 sm:px-6 lg:px-[8%] max-w-[1280px]">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-accent-deep mb-2">
                Sobre a Profissional
              </p>
              <h1 className="heading-fluid font-serif text-foreground">
                Dayane de Campos Brito <span className="text-primary-deep">Camarinha</span>
              </h1>
            </div>

            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-5">
                <div className="rounded-2xl overflow-hidden shadow-panel border border-primary/25 bg-white">
                  <img
                    src={dayanePortrait2}
                    alt="Dayane Camarinha - Podóloga especialista"
                    className="w-full h-auto object-cover"
                  />
                </div>

                <div className="bg-white rounded-2xl p-5 border border-primary/25 shadow-panel space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center text-white shrink-0">
                      <Briefcase className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-foreground">{CLINIC_INFO.fullName}</p>
                      <p className="text-xs text-muted-foreground">
                        Proprietária, Podóloga &amp; Técnica em Nutrição
                      </p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground pt-1">
                    {CLINIC_INFO.fullAddress}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div className="bg-white rounded-2xl p-6 sm:p-8 border border-border shadow-soft space-y-4">
                  <h2 className="font-serif text-2xl text-foreground flex items-center gap-2.5">
                    <BookOpen className="w-5 h-5 text-primary-deep" aria-hidden="true" />
                    <span>Apresentação</span>
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Sou podóloga graduada pela UniCesumar e pós-graduada em Podologia com ênfase em Pé Diabético pela Universidade Facuminas. Também sou Técnica em Nutrição e Dietética pelo Colégio Paschoal Dantas, unindo visão integral e cuidado clínico.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Com diversas especializações e pós-graduações em Diabetes, Dermatologia e Tratamento de Feridas, atuo no Espaço Pés oferecendo diagnósticos criteriosos, biossegurança rigorosa e atendimento humanizado.
                  </p>
                  <div className="pt-2">
                    <a
                      href={getWhatsAppUrl("Olá! Gostaria de agendar uma consulta com a Dayane.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-pill btn-pill--whatsapp"
                    >
                      <span className="btn-pill-icon bg-[#25D366] text-white shadow-[0_0_12px_rgba(37,211,102,0.45)]">
                        <WhatsAppIcon className="w-5 h-5" />
                      </span>
                      <span>Agendar com Dayane</span>
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl overflow-hidden border border-primary/25 shadow-panel bg-white">
                  <img
                    src={sobreDayaneImg}
                    alt="Linha do tempo e trajetória profissional de Dayane Camarinha"
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20 bg-white border-b border-border/50">
          <div className="mx-auto px-4 sm:px-6 max-w-4xl space-y-10">
            <div className="text-center">
              <h2 className="heading-fluid font-serif text-foreground">
                Formação <span className="text-primary-deep">Acadêmica</span>
              </h2>
            </div>

            <div className="bg-gradient-soft rounded-2xl p-6 sm:p-8 border border-primary/25 shadow-soft space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-surface-dark text-primary flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </span>
                <h3 className="font-serif text-2xl text-foreground">Títulos e Graduações</h3>
              </div>
              <div className="space-y-3">
                {formacoes.map((item) => (
                  <div key={item} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-border/60">
                    <span className="w-2 h-2 rounded-full bg-primary-deep mt-2 shrink-0" />
                    <span className="text-foreground text-sm sm:text-base">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-border shadow-soft space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-accent-soft text-accent-deep flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </span>
                <h3 className="font-serif text-2xl text-foreground">Formação Complementar</h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {cursosExtracurriculares.map((curso) => (
                  <div key={curso} className="flex items-center gap-3 p-3.5 bg-accent-soft/60 rounded-xl">
                    <span className="w-2 h-2 rounded-full bg-accent-deep shrink-0" />
                    <span className="text-foreground text-sm font-medium">{curso}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20 bg-gradient-soft border-b border-border/50">
          <div className="mx-auto px-4 sm:px-6 lg:px-[8%] max-w-[1280px]">
            <h2 className="heading-fluid font-serif text-foreground text-center mb-12">
              Áreas de <span className="text-primary-deep">Atuação</span>
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 mb-12">
              {areasAtuacao.map((area) => (
                <div key={area.title} className="editorial-card overflow-hidden text-center">
                  <div className="aspect-[4/3] bg-muted overflow-hidden">
                    <img
                      src={area.image}
                      alt={area.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-serif text-lg font-medium text-foreground">{area.title}</h3>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-surface-dark text-white rounded-2xl p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <Target className="w-6 h-6 text-primary" aria-hidden="true" />
                  <h3 className="font-serif text-2xl">Missão</h3>
                </div>
                <p className="text-white/80 text-sm sm:text-base leading-relaxed font-light">
                  Oferecer o melhor atendimento com tratamentos qualificados, específicos e humanizados, promovendo conforto, prevenção e bem-estar com total ética e biossegurança.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 border border-primary/25 shadow-panel space-y-4">
                <div className="flex items-center gap-3">
                  <Heart className="w-6 h-6 text-accent-deep" aria-hidden="true" />
                  <h3 className="font-serif text-2xl text-foreground">Quem Somos</h3>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Clínica de Podologia, Especialização e Saúde dedicada ao cuidado preventivo, clínico e estético dos pés em Mogi das Cruzes.
                </p>
              </div>
            </div>
          </div>
        </section>

        <FinalCtaSection />
      </main>

      <Footer />
    </div>
  );
};

export default AboutDayane;
