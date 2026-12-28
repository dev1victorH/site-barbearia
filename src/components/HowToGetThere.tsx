import { useEffect, useRef, useState } from "react";
import { Calendar, MapPin, Pause, Play, Star } from "lucide-react";
import { AnimatedButton } from "./AnimatedButton";
import { RevealLines } from "./RevealLines";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { ADDRESS, BOOKING_URL, GOOGLE_REVIEW_URL, MAPS_URL, WHATSAPP_URL } from "@/data/services";

/**
 * Fim da página: o convite para agendar (agenda online e WhatsApp) junto com o como chegar.
 * Vídeo vertical gravado do portão da Galeria Central até a porta da
 * barbearia, endereço em uma linha e botão para abrir no Google Maps.
 * O horário fica só no rodapé; endereço e contato ficam só aqui, para não repetir.
 * O vídeo (≈1 MB) só começa a baixar quando a seção se aproxima da tela, toca mudo
 * em loop enquanto está visível e pausa fora dela. Com movimento reduzido não toca sozinho.
 */
const POSTER = "/videos/como-chegar-poster.webp";

export function HowToGetThere() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [reduce, setReduce] = useState(false);
  /** Pausado pelo próprio visitante: não volta a tocar sozinho ao rolar. */
  const userPaused = useRef(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const r = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduce(r);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          if (el.preload === "none") {
            el.preload = "auto";
            el.load();
          }
          if (!r && !userPaused.current) el.play().catch(() => setPlaying(false));
        } else if (!el.paused) {
          el.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);

    // A capa do vídeo só baixa quando a seção se aproxima: no topo da página ela
    // disputava a conexão do celular com a foto principal.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        el.poster = POSTER;
        near.disconnect();
      },
      { rootMargin: "1500px 0px" },
    );
    near.observe(el);
    return () => {
      io.disconnect();
      near.disconnect();
    };
  }, []);

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    if (el.paused) {
      userPaused.current = false;
      el.play().catch(() => setPlaying(false));
    } else {
      userPaused.current = true;
      el.pause();
    }
  };

  return (
    <section id="como-chegar" data-hide-mobile-bar className="pb-24 pt-10 sm:pb-32 sm:pt-14">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-20">
        <div className="md:order-2">
          <span className="label-caps block text-brand">Agenda online</span>
          <RevealLines
            lines={["Reserve seu horário."]}
            className="mt-4 font-display text-5xl leading-[1.02] sm:text-6xl"
          />
          <p className="mt-6 max-w-md text-muted-foreground">
            Escolha o profissional e o horário direto na nossa agenda, ou fale com a gente pelo
            WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <AnimatedButton href={BOOKING_URL} size="lg" pulse>
              <Calendar className="h-5 w-5" /> Agendar horário
            </AnimatedButton>
            <AnimatedButton href={WHATSAPP_URL} size="lg" variant="outline">
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp
            </AnimatedButton>
          </div>

          <div aria-hidden="true" className="mt-12 h-px w-24 bg-brand/60" />

          <span className="label-caps mt-10 block text-brand">Como chegar</span>
          <address className="mt-5 flex items-start gap-3 not-italic text-muted-foreground">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <span>
              <span className="text-foreground">{ADDRESS.street}</span>
              <br />
              {ADDRESS.complement}
              <br />
              {ADDRESS.district} · {ADDRESS.city} ({ADDRESS.state})
            </span>
          </address>
          <div className="mt-6 flex flex-wrap gap-3">
            <AnimatedButton href={MAPS_URL} size="md" variant="outline">
              <MapPin className="h-4 w-4" /> Abrir no Google Maps
            </AnimatedButton>
            <AnimatedButton href={GOOGLE_REVIEW_URL} size="md" variant="outline">
              <Star className="h-4 w-4" /> Avalie no Google
            </AnimatedButton>
          </div>
        </div>

        <div className="md:order-1">
          <div className="relative mx-auto aspect-[9/16] w-[min(72vw,340px)] overflow-hidden rounded-2xl border border-brand/30 bg-section shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]">
            <video
              ref={video}
              className="h-full w-full object-cover"
              muted
              loop
              playsInline
              preload="none"
              controls={reduce}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              aria-label="Vídeo do caminho da entrada da Galeria Central até a porta da Barbearia Paulo e Sonely"
            >
              <source src="/videos/como-chegar.mp4" type="video/mp4" />
            </video>
            {!reduce && (
              <button
                type="button"
                onClick={toggle}
                aria-label={playing ? "Pausar vídeo" : "Tocar vídeo"}
                className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border border-paper/40 bg-black/45 text-paper backdrop-blur-sm transition-colors hover:border-brand hover:text-brand"
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
