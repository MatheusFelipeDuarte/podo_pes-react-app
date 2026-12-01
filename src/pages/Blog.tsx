import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FinalCtaSection from "@/components/FinalCtaSection";
import podologiaImg from "@/assets/tratamentos/1-podologia-normal.jpg";
import peDiabeticoImg from "@/assets/tratamentos/2-pe-diabetico.jpg";
import micoseImg from "@/assets/tratamentos/4-micose.jpg";
import onicoDepoisImg from "@/assets/pes/1-Onicocriptose-depois.jpeg";
import orteseDepoisImg from "@/assets/pes/4-Ortese-depois.jpeg";
import rachadurasDepoisImg from "@/assets/pes/3-Rachaduras-depois.jpeg";

const Blog = () => {
  const articles = [
    {
      category: "SAÚDE DOS PÉS",
      readTime: "4 min de leitura",
      title: "Por que a podologia preventiva vai muito além da estética",
      summary:
        "Entenda como consultas periódicas a cada 30 a 45 dias evitam unhas encravadas, calos dolorosos e infecções.",
      image: podologiaImg,
      to: "/procedimentos/podologia-completa"
    },
    {
      category: "PÉ DIABÉTICO",
      readTime: "5 min de leitura",
      title: "Cuidados essenciais com os pés de quem tem diabetes",
      summary:
        "Inspeção diária, corte seguro das unhas e escolha correta dos calçados para prevenir lesões e complicações.",
      image: peDiabeticoImg,
      to: "/procedimentos/pe-diabetico"
    },
    {
      category: "TRATAMENTO",
      readTime: "4 min de leitura",
      title: "Unha encravada: o que fazer e o que nunca fazer em casa",
      summary:
        "Saiba por que cortar os cantos piora o encravamento e como a remoção técnica alivia a dor sem cirurgia.",
      image: onicoDepoisImg,
      to: "/procedimentos/unha-encravada"
    },
    {
      category: "LASERTERAPIA",
      readTime: "4 min de leitura",
      title: "Como identificar e tratar micose nas unhas com eficácia",
      summary:
        "Alteração de cor, espessamento e fragilidade pedem diagnóstico preciso e acompanhamento contínuo.",
      image: micoseImg,
      to: "/procedimentos/micose-de-unha-laser"
    },
    {
      category: "ORTONIQUIA",
      readTime: "3 min de leitura",
      title: "Órtese ungueal: correção discreta para unhas muito curvas",
      summary:
        "Conheça o dispositivo indolor que reeduca o crescimento da unha e evita crises recorrentes.",
      image: orteseDepoisImg,
      to: "/procedimentos/orteses-ungueais"
    },
    {
      category: "PREVENÇÃO",
      readTime: "3 min de leitura",
      title: "Calcanhares rachados: causas comuns e como recuperar a pele",
      summary:
        "Veja como o desbaste seguro e a hidratação oclusiva restauram a barreira natural da pele.",
      image: rachadurasDepoisImg,
      to: "/procedimentos/fissuras-e-rachaduras"
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary selection:text-white">
      <Header />

      <main id="main" className="flex-grow">
        <section className="py-16 lg:py-20 bg-gradient-soft border-b border-border/50">
          <div className="mx-auto px-4 sm:px-6 lg:px-[8%] max-w-[1440px]">
            <div className="max-w-2xl space-y-4">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-accent-deep">
                Dicas &amp; Orientações
              </p>
              <h1 className="heading-fluid font-serif text-foreground">
                Conteúdo sobre saúde e prevenção dos <span className="text-primary-deep">pés</span>
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                Guias práticos preparados para ajudar você a cuidar melhor dos seus pés no dia a dia.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20 bg-white border-b border-border/50">
          <div className="mx-auto px-4 sm:px-6 lg:px-[8%] max-w-[1440px] space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <Link
                  key={article.title}
                  to={article.to}
                  className="editorial-card overflow-hidden flex flex-col justify-between group"
                >
                  <div>
                    <div className="aspect-[16/10] bg-muted overflow-hidden">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between gap-2 text-[0.72rem] font-semibold uppercase tracking-wider">
                        <span className="text-primary-deep bg-primary-soft px-2.5 py-1 rounded-full">
                          {article.category}
                        </span>
                        <span className="text-muted-foreground font-medium">{article.readTime}</span>
                      </div>
                      <h2 className="font-serif text-xl text-foreground group-hover:text-primary-deep transition-colors leading-snug">
                        {article.title}
                      </h2>
                      <p className="text-sm text-muted-foreground leading-relaxed">{article.summary}</p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-primary-deep">
                    <span>Ler orientação completa</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>

            <div className="bg-gradient-soft rounded-2xl p-6 sm:p-8 border border-primary/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-secondary-deep">
                  Destaque na imprensa
                </p>
                <p className="font-serif text-xl text-foreground">
                  Matéria: &ldquo;Cuidar da saúde dos pés é mais que estética: é prevenção e qualidade de vida&rdquo;
                </p>
              </div>
              <a
                href="https://suzano.tv/2025/05/cuidar-da-saude-dos-pes-e-mais-que-estetica-e-prevencao-e-qualidade-de-vida-3/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill--sm shrink-0"
              >
                <span>Ler matéria na Suzano TV</span>
                <ExternalLink className="w-4 h-4 text-primary-deep" />
              </a>
            </div>
          </div>
        </section>

        <FinalCtaSection />
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
