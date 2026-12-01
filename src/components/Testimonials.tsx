import { Star } from "lucide-react";
import googleReviewsLogo from "@/assets/google-reviews.png";
import { TESTIMONIALS } from "@/data/clinic";

const Testimonials = () => {
  return (
    <section id="depoimentos" className="py-16 lg:py-24 bg-gradient-soft border-b border-border/50">
      <div className="mx-auto px-4 sm:px-6 lg:px-[8%] max-w-[1440px]">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-accent-deep mb-2">
            Prova Social
          </p>
          <h2 className="heading-fluid font-serif text-foreground">
            O que nossos pacientes <span className="text-primary-deep">dizem</span>
          </h2>
          <div className="flex justify-center mt-5">
            <img
              src={googleReviewsLogo}
              alt="Avaliações 5 estrelas no Google"
              className="h-11 sm:h-12 w-auto object-contain"
              loading="lazy"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <a
              key={item.name}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-card p-7 flex flex-col justify-between text-left group"
            >
              <div>
                <div className="flex items-center gap-1 mb-4" role="img" aria-label="5 de 5 estrelas">
                  {[0, 1, 2, 3, 4].map((starIndex) => (
                    <Star key={starIndex} className="w-4 h-4 fill-accent text-accent" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="text-[0.95rem] text-foreground/90 leading-relaxed mb-6">
                  &ldquo;{item.text}&rdquo;
                </blockquote>
              </div>

              <div className="pt-4 border-t border-border/70 flex items-center justify-between gap-2 text-xs">
                <div>
                  <p className="font-semibold text-foreground text-sm">{item.name}</p>
                  <p className="text-muted-foreground mt-0.5">
                    Avaliação no{" "}
                    <span className="font-semibold">
                      <span className="text-[#4285F4]">G</span>
                      <span className="text-[#EA4335]">o</span>
                      <span className="text-[#FBBC05]">o</span>
                      <span className="text-[#4285F4]">g</span>
                      <span className="text-[#34A853]">l</span>
                      <span className="text-[#EA4335]">e</span>
                    </span>
                  </p>
                </div>
                <span className="text-primary-deep font-semibold group-hover:underline">
                  Ver relato
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
