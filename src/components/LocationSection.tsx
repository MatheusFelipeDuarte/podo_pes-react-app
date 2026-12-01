import { useEffect, useRef, useState } from "react";
import {
  Mail,
  Copy,
  Check,
  MapPin,
  X,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { CLINIC_INFO, CLINIC_PHOTOS, LANDMARKS, getWhatsAppUrl } from "@/data/clinic";
import { InstagramIcon, WhatsAppIcon } from "@/components/BrandIcons";

const LocationSection = () => {
  const [copied, setCopied] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const mapTriggerRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const target = mapTriggerRef.current;
    if (!target || mapLoaded) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMapLoaded(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [mapLoaded]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (lightboxIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [lightboxIndex]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CLINIC_INFO.fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handlePrevPhoto = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : prev === 0 ? CLINIC_PHOTOS.length - 1 : prev - 1
    );
  };

  const handleNextPhoto = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : prev === CLINIC_PHOTOS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section id="localizacao" className="py-16 lg:py-24 bg-gradient-soft border-b border-border/50">
      <div className="mx-auto px-4 sm:px-6 lg:px-[8%] max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          <div className="flex flex-col space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl text-primary-deep text-center mb-2">
              Contato
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={getWhatsAppUrl("Olá! Venho do site e gostaria de mais informações.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill--sm btn-pill--whatsapp w-full justify-start"
              >
                <span className="btn-pill-icon bg-[#25D366] text-white shadow-[0_0_12px_rgba(37,211,102,0.45)]">
                  <WhatsAppIcon className="w-4 h-4" />
                </span>
                <span>Whatsapp</span>
              </a>

              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill--sm btn-pill--instagram w-full justify-start"
              >
                <span
                  className="btn-pill-icon text-white shadow-[0_0_12px_rgba(220,39,67,0.35)]"
                  style={{
                    background:
                      "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)"
                  }}
                >
                  <InstagramIcon className="w-4 h-4" />
                </span>
                <span>Instagram</span>
              </a>

              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="btn-pill btn-pill--sm btn-pill--email w-full justify-start"
              >
                <span className="btn-pill-icon bg-surface-dark text-white">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>Email</span>
              </a>
            </div>

            <button
              type="button"
              onClick={handleCopyAddress}
              className="w-full text-left bg-white rounded-2xl p-4 border border-primary/25 shadow-panel hover:border-primary transition-colors group"
              aria-label="Copiar endereço da clínica"
            >
              <div className="flex items-end justify-between gap-3">
                <div className="space-y-0.5 text-sm text-foreground">
                  <p className="font-medium">{CLINIC_INFO.addressLine1}</p>
                  <p className="text-muted-foreground">{CLINIC_INFO.addressLine2}</p>
                  <p className="text-muted-foreground">{CLINIC_INFO.addressCity}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary-deep shrink-0">
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copiado!</span>
                    </>
                  ) : (
                    <Copy className="w-4 h-4 text-muted-foreground group-hover:text-primary-deep transition-colors" />
                  )}
                </span>
              </div>
            </button>

            <div className="bg-white rounded-2xl p-4 border border-primary/25 shadow-panel space-y-2 text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">Segunda a sexta</span>
                <strong className="text-foreground">08h às 18h</strong>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">Sábado</span>
                <strong className="text-foreground">09h às 17h</strong>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 border border-primary/25 shadow-panel space-y-2.5 text-sm">
              <p className="font-semibold text-foreground">Fácil acesso no Centro de Mogi</p>
              <ul className="space-y-1.5 text-muted-foreground">
                {LANDMARKS.map((landmark) => (
                  <li key={landmark.place} className="flex items-center justify-between gap-2">
                    <span>{landmark.place}</span>
                    <strong className="text-foreground">{landmark.time}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col h-full">
            <h2 className="font-serif text-2xl sm:text-3xl text-primary-deep text-center mb-6">
              A Clínica
            </h2>

            <div className="flex-1 grid grid-cols-2 grid-rows-2 lg:grid-rows-[repeat(2,minmax(0,1fr))] gap-3.5">
              {CLINIC_PHOTOS.map((photo, index) => (
                <figure
                  key={photo.caption}
                  className="relative rounded-[14px] overflow-hidden border border-secondary/40 shadow-panel bg-white h-full min-h-[160px] lg:min-h-0"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className="relative block w-full h-full aspect-[4/3] lg:aspect-auto overflow-hidden group focus-visible:outline-offset-[-3px]"
                    aria-label={`Ampliar foto: ${photo.caption}`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full lg:absolute lg:inset-0 object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </button>
                </figure>
              ))}
            </div>
          </div>

          <div className="flex flex-col h-full">
            <h2 className="font-serif text-2xl sm:text-3xl text-primary-deep text-center mb-6">
              Chegue com um toque
            </h2>

            <div
              role="group"
              aria-label="Como chegar"
              className="flex flex-wrap items-center gap-2.5"
            >
              <a
                href={CLINIC_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full border border-slate-500/70 bg-white text-sm font-medium text-slate-900 shadow-soft hover:border-slate-800 hover:-translate-y-0.5 transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                  <path
                    fill="#1A73E8"
                    d="M12 2c-3.87 0-7 3.13-7 7 0 1.67.59 3.2 1.56 4.4l5.44 6.53 5.44-6.53A6.96 6.96 0 0 0 19 9c0-3.87-3.13-7-7-7Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 2a7 7 0 0 0-5.44 11.4L12 9V2Z"
                  />
                  <path
                    fill="#FBBC04"
                    d="M6.56 13.4 12 19.93V9l-5.44 4.4Z"
                  />
                  <path
                    fill="#34A853"
                    d="M17.44 13.4 12 9v10.93l5.44-6.53Z"
                  />
                  <circle cx="12" cy="9" r="2.7" fill="#ffffff" />
                </svg>
                <span>Google</span>
              </a>

              <a
                href={CLINIC_INFO.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full border border-[#19b3e8] bg-[#33CCFF] text-sm font-semibold text-slate-950 shadow-soft hover:bg-[#25c1f5] hover:-translate-y-0.5 transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                  <path
                    fill="#ffffff"
                    stroke="#0f172a"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                    d="M12.6 4.2c4.4 0 7.9 3.1 7.9 7.1 0 3.7-2.9 6.3-7.4 6.5h-4c-2.6 0-4.9-1.4-5.4-3.2-.2-.7.4-1.2 1.1-1.2.8 0 1.3-.5 1.4-1.4.4-4.2 3.1-7.8 6.4-7.8Z"
                  />
                  <circle cx="11.2" cy="10" r="1.05" fill="#0f172a" />
                  <circle cx="15.4" cy="10" r="1.05" fill="#0f172a" />
                  <path
                    fill="none"
                    stroke="#0f172a"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    d="M10.7 12.6c.7.9 1.7 1.3 2.7 1.3 1.1 0 2-.4 2.6-1.3"
                  />
                  <circle cx="8.8" cy="18.6" r="1.6" fill="#0f172a" />
                  <circle cx="15.8" cy="18.6" r="1.6" fill="#0f172a" />
                </svg>
                <span>Waze</span>
              </a>

              <a
                href={CLINIC_INFO.uberUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-black text-white text-[15px] font-medium tracking-tight shadow-soft hover:bg-neutral-900 hover:-translate-y-0.5 transition-all"
                aria-label="Abrir rota no Uber"
              >
                Uber
              </a>
            </div>

            <p className="text-xs text-muted-foreground mt-2.5 mb-3">
              A rota abre direto, saindo de onde você está.
            </p>

            <div
              ref={mapTriggerRef}
              className="relative flex-1 rounded-[14px] overflow-hidden border border-primary/30 shadow-panel min-h-[340px] lg:min-h-0 bg-white"
            >
              {mapLoaded ? (
                <iframe
                  src={CLINIC_INFO.mapsEmbedUrl}
                  title={CLINIC_INFO.fullAddress}
                  aria-label={CLINIC_INFO.fullAddress}
                  className="w-full h-full min-h-[340px] lg:min-h-0 lg:absolute lg:inset-0 border-0 block"
                  loading="lazy"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setMapLoaded(true)}
                  className="w-full h-full min-h-[340px] lg:min-h-0 lg:absolute lg:inset-0 map-blueprint flex flex-col items-center justify-center p-6 text-center gap-3 hover:opacity-95 transition-opacity"
                >
                  <span className="w-12 h-12 rounded-full bg-white shadow-medium flex items-center justify-center text-primary-deep">
                    <MapPin className="w-6 h-6" />
                  </span>
                  <span className="font-semibold text-foreground bg-white/90 px-4 py-1.5 rounded-full shadow-soft text-sm">
                    Ver o mapa
                  </span>
                  <span className="text-xs text-muted-foreground max-w-xs bg-white/85 px-3 py-1 rounded-lg">
                    {CLINIC_INFO.addressLine1} • {CLINIC_INFO.addressCity}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setLightboxIndex(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            setLightboxIndex(null);
          }
        }}
        className="backdrop:bg-black/80 bg-transparent p-0 m-auto max-w-3xl w-[94vw] rounded-2xl overflow-visible"
      >
        {lightboxIndex !== null && (
          <div className="bg-white rounded-2xl overflow-hidden shadow-strong border border-border">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <p className="text-sm font-medium text-foreground">
                {CLINIC_PHOTOS[lightboxIndex].caption}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="p-1.5 rounded-lg hover:bg-muted text-foreground"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black/5">
              <img
                src={CLINIC_PHOTOS[lightboxIndex].src}
                alt={CLINIC_PHOTOS[lightboxIndex].alt}
                className="w-full max-h-[70dvh] object-contain mx-auto"
              />
            </div>

            <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-white">
              <button
                type="button"
                onClick={handlePrevPhoto}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border hover:bg-muted text-sm font-medium"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>
              <span className="text-xs text-muted-foreground">
                {lightboxIndex + 1} / {CLINIC_PHOTOS.length}
              </span>
              <button
                type="button"
                onClick={handleNextPhoto}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border hover:bg-muted text-sm font-medium"
              >
                <span>Próxima</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};

export default LocationSection;
