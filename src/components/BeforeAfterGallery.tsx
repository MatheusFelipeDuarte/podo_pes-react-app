import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import onicoAntes from "@/assets/pes/1-Onicocriptose-antes.jpeg";
import onicoDepois from "@/assets/pes/1-Onicocriptose-depois.jpeg";
import desbasteAntes from "@/assets/pes/2-Desbaste-antes.jpeg";
import desbasteDepois from "@/assets/pes/2-Desbaste-depois.jpeg";
import rachadurasAntes from "@/assets/pes/3-Rachaduras-antes.jpeg";
import rachadurasDepois from "@/assets/pes/3-Rachaduras-depois.jpeg";
import orteseAntes from "@/assets/pes/4-Ortese-antes.jpeg";
import orteseDepois from "@/assets/pes/4-Ortese-depois.jpeg";
import diabetesAntes from "@/assets/pes/5-Diabetes-antes.jpeg";
import diabetesDepois from "@/assets/pes/5-Diabetes-depois.jpeg";
import micoseAntes from "@/assets/pes/6-Micose-antes.jpeg";
import micoseDepois from "@/assets/pes/6-Micose-depois.jpeg";

const BeforeAfterGallery = () => {
  const slides = [
    {
      title: "Desencravamento de Unha (Onicocriptose)",
      description:
        "Remoção técnica da espícula causadora de dor e inflamação lateral, com alívio imediato e sem necessidade de cirurgia.",
      beforeImage: onicoAntes,
      afterImage: onicoDepois,
      beforePosition: "50% 62%",
      afterPosition: "50% 84%"
    },
    {
      title: "Desbaste de Calosidades e Helomas",
      description:
        "Desbaste seguro e indolor de camadas hiperqueratósicas na região plantar, devolvendo conforto instantâneo ao pisar.",
      beforeImage: desbasteAntes,
      afterImage: desbasteDepois,
      beforePosition: "50% 50%",
      afterPosition: "50% 42%"
    },
    {
      title: "Tratamento de Fissuras e Rachaduras",
      description: "Assepsia, hidratação oclusiva profunda e recuperação de fissuras nos calcanhares.",
      beforeImage: rachadurasAntes,
      afterImage: rachadurasDepois,
      beforePosition: "50% 62%",
      afterPosition: "50% 38%"
    },
    {
      title: "Aplicação de Órtese Corretiva",
      description: "Correção gradual da curvatura da lâmina ungueal que pressionava as dobras laterais do dedo.",
      beforeImage: orteseAntes,
      afterImage: orteseDepois,
      beforePosition: "50% 72%",
      afterPosition: "50% 78%"
    },
    {
      title: "Pé Diabético",
      description: "Cuidado preventivo rigoroso para pés sensíveis e prevenção de complicações em pacientes diabéticos.",
      beforeImage: diabetesAntes,
      afterImage: diabetesDepois,
      beforePosition: "50% 45%",
      afterPosition: "50% 50%"
    },
    {
      title: "Onicomicose",
      description:
        "Tratamento especializado para eliminação de fungos e restauração da estrutura saudável das unhas.",
      beforeImage: micoseAntes,
      afterImage: micoseDepois,
      beforePosition: "65% 50%",
      afterPosition: "55% 60%"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="resultados"
      className="scroll-mt-[77px] min-h-[calc(100vh-77px)] flex flex-col justify-center py-10 lg:py-14 bg-white border-b border-border/50"
    >
      <div className="mx-auto w-full px-4 sm:px-6 max-w-5xl text-center">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-accent-deep mb-2">
          Evolução Clínica
        </p>
        <h2 className="heading-fluid font-serif text-foreground mb-3">
          Resultados: Antes e <span className="text-primary-deep">Depois</span>
        </h2>
        <p className="text-muted-foreground text-base sm:text-lg mb-7 max-w-2xl mx-auto">
          Confira a evolução real de procedimentos realizados no Espaço Pés com técnicas modernas e seguras.
        </p>

        <div className="bg-gradient-soft rounded-2xl p-5 sm:p-8 border border-primary/25 shadow-panel">
          <div className="mb-5">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary-deep bg-white px-3.5 py-1 rounded-full border border-primary/25">
              Caso {currentIndex + 1} de {slides.length}
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-medium text-foreground mt-3">
              {slides[currentIndex].title}
            </h3>
            <p className="text-muted-foreground text-sm sm:text-base mt-2 max-w-xl mx-auto">
              {slides[currentIndex].description}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 my-6">
            <div className="relative rounded-xl overflow-hidden border border-border bg-muted aspect-[4/3] group">
              <img
                src={slides[currentIndex].beforeImage}
                alt={`Antes - ${slides[currentIndex].title}`}
                style={{ objectPosition: slides[currentIndex].beforePosition }}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
              <span className="absolute top-3 left-3 text-xs font-bold uppercase tracking-wider bg-surface-dark/90 text-white px-3.5 py-1 rounded-full">
                Antes
              </span>
            </div>

            <div className="relative rounded-xl overflow-hidden border border-primary/40 bg-muted aspect-[4/3] group">
              <img
                src={slides[currentIndex].afterImage}
                alt={`Depois - ${slides[currentIndex].title}`}
                style={{ objectPosition: slides[currentIndex].afterPosition }}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
              <span className="absolute top-3 left-3 text-xs font-bold uppercase tracking-wider bg-primary-deep text-white px-3.5 py-1 rounded-full">
                Depois
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prevSlide}
              className="p-3 rounded-full bg-white border border-border hover:border-primary shadow-soft transition-colors active:scale-95"
              aria-label="Caso anterior"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>
            <div className="flex items-center gap-2">
              {slides.map((slide, i) => (
                <button
                  key={slide.title}
                  type="button"
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    currentIndex === i ? "bg-primary-deep w-7" : "bg-border w-2.5 hover:bg-primary/60"
                  }`}
                  aria-label={`Ver caso ${i + 1}: ${slide.title}`}
                  aria-current={currentIndex === i ? "true" : undefined}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={nextSlide}
              className="p-3 rounded-full bg-white border border-border hover:border-primary shadow-soft transition-colors active:scale-95"
              aria-label="Próximo caso"
            >
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterGallery;
