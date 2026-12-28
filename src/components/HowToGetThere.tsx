import { useEffect, useRef, useState } from "react";
import { Calendar, MapPin, Pause, Play, Star } from "lucide-react";
import { AnimatedButton } from "./AnimatedButton";
import { RevealLines } from "./RevealLines";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { ADDRESS, BOOKING_URL, GOOGLE_REVIEW_URL, MAPS_URL, WHATSAPP_URL } from "@/data/services";
import { cn } from "@/lib/utils";

/**
 * Fim da página: o convite para agendar (agenda online e WhatsApp) junto com o como chegar.
 * Vídeo vertical gravado do portão da Galeria Central até a porta da
 * barbearia, endereço em uma linha e botão para abrir no Google Maps.
 * O horário fica só no rodapé; endereço e contato ficam só aqui, para não repetir.
 * No computador o vídeo (≈1 MB) só começa a baixar quando a seção se aproxima da tela; no
 * celular, só quando a pessoa toca nele. Toca mudo em loop enquanto está visível e pausa fora dela. Com movimento reduzido não toca sozinho.
 */
const POSTER = "/videos/como-chegar-poster.webp";

export function HowToGetThere() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [reduce, setReduce] = useState(false);
  /** Pausado pelo próprio visitante: não volta a tocar sozinho ao rolar. */
  const userPaused = useRef(false);
  /** Celular: o vídeo (≈1 MB) só baixa quando a pessoa toca nele; antes disso fica a capa. */
  const waitForTap = useRef(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const r = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduce(r);
    waitForTap.current = window.matchMedia("(max-width: 767px)").matches;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          if (waitForTap.current) return;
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
      waitForTap.current = false;
      el.play().catch(() => setPlaying(false));
    } else {
      userPaused.current = true;
      el.pause();
    }
  };

  return (
    <section id="como-chegar" data-hide-mobile-bar className="pb-10 pt-4 sm:pb-32 sm:pt-14">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-20">
        <div className="md:order-2">
          <span className="label-caps block text-brand">Agenda online</span>
          <RevealLines
            lines={["Reserve seu horário."]}
            className="mt-4 font-display text-4xl leading-[1.02] sm:text-6xl"
          />
          <p className="mt-3 max-w-md sm:mt-6 text-muted-foreground">
            Escolha o profissional e o horário direto na nossa agenda, ou fale com a gente pelo
            WhatsApp.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
            <AnimatedButton href={BOOKING_URL} size="lg" pulse>
              <Calendar className="h-5 w-5" /> Agendar horário
            </AnimatedButton>
            <AnimatedButton href={WHATSAPP_URL} size="lg" variant="outline">
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp
            </AnimatedButton>
          </div>

          <div aria-hidden="true" className="mt-12 hidden h-px w-24 sm:block bg-brand/60" />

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
          <div className="relative mx-auto aspect-[9/16] w-[46vw] sm:w-[min(72vw,340px)] overflow-hidden rounded-2xl border border-brand/30 bg-section shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]">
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
                className={cn(
                  "absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full border border-paper/40 bg-black/45 text-paper backdrop-blur-sm transition-colors hover:border-brand hover:text-brand",
                  // parado no celular: botão grande no meio, para ficar claro que é um vídeo
                  !playing &&
                    "max-md:inset-0 max-md:m-auto max-md:h-16 max-md:w-16 max-md:border-brand max-md:text-brand-soft",
                )}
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
