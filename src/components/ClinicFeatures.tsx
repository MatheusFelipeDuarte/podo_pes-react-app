import { ShieldCheck, GraduationCap, HeartHandshake, Zap } from "lucide-react";

const ClinicFeatures = () => {
  const pillars = [
    {
      icon: ShieldCheck,
      colorClass: "text-primary",
      title: "Biossegurança Hospitalar",
      description:
        "Instrumentais esterilizados em autoclave, embalados individualmente e materiais 100% descartáveis."
    },
    {
      icon: GraduationCap,
      colorClass: "text-secondary",
      title: "Especialista Certificada",
      description:
        "Graduada em Podologia (UniCesumar), Técnica em Nutrição e pós-graduada em Pé Diabético (Facuminas)."
    },
    {
      icon: HeartHandshake,
      colorClass: "text-accent",
      title: "Atendimento Individualizado",
      description:
        "Consultas particulares com hora marcada em sala reservada, sem filas ou pressa."
    },
    {
      icon: Zap,
      colorClass: "text-primary",
      title: "Tecnologia e Precisão",
      description:
        "Laserterapia, alta frequência, eletrocautério e órteses modernas para recuperação confortável."
    }
  ];

  return (
    <section id="diferenciais" className="py-16 lg:py-24 bg-surface-dark text-white">
      <div className="mx-auto px-4 sm:px-6 lg:px-[8%] max-w-[1440px]">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-accent mb-2">
            Diferenciais da Clínica
          </p>
          <h2 className="heading-fluid font-serif text-white">
            Por que cuidar dos seus pés no{" "}
            <span className="text-primary">Espaço Pés</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="text-center flex flex-col items-center px-2">
                <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center mb-5">
                  <Icon className={`w-6 h-6 ${pillar.colorClass}`} aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-white/75 font-light leading-relaxed max-w-xs">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ClinicFeatures;
