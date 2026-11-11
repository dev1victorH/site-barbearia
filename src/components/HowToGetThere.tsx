import { useEffect, useRef, useState } from "react";
import { Clock, MapPin, Pause, Play } from "lucide-react";
import { AnimatedButton } from "./AnimatedButton";
import { RevealLines } from "./RevealLines";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { ADDRESS, MAPS_URL, WHATSAPP_URL } from "@/data/services";
import { OpeningHours } from "./OpeningHours";

/**
 * Como chegar: vídeo vertical gravado do portão da Galeria Central até a porta da
 * barbearia, com horário e botão para abrir no Google Maps.
 * O vídeo (≈1 MB) só começa a baixar quando a seção se aproxima da tela, toca mudo
 * em loop enquanto está visível e pausa fora dela. Com movimento reduzido não toca sozinho.
 */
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
    return () => io.disconnect();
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
    <section id="como-chegar" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-20">
        <div className="md:order-2">
          <span className="label-caps block text-brand">Como chegar</span>
          <RevealLines
            lines={["Do portão da galeria", "até a nossa cadeira"]}
            mutedFrom={1}
            className="mt-4 font-display text-4xl leading-[1.05] sm:text-6xl"
          />
          <p className="mt-6 max-w-md text-base text-muted-foreground">
            Estamos na loja 9 da Galeria Central, no Centro. O vídeo mostra o caminho da entrada até
            a nossa porta, para você chegar sem precisar perguntar.
          </p>

          <ul className="mt-8 space-y-4">
            <li className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brand/40 text-brand">
                <MapPin className="h-5 w-5" />
              </span>
              <address className="not-italic">
                <span className="label-caps block text-muted-foreground">Endereço</span>
                <span className="block text-lg">{ADDRESS.street}</span>
                <span className="block text-muted-foreground">
                  {ADDRESS.complement} · {ADDRESS.district} · {ADDRESS.city} ({ADDRESS.state})
                </span>
              </address>
            </li>
            <li className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brand/40 text-brand">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <span className="label-caps block text-muted-foreground">Horário</span>
                <OpeningHours className="mt-1" />
              </div>
            </li>
          </ul>

          <div className="mt-10 flex flex-wrap gap-4">
            <AnimatedButton href={MAPS_URL} size="lg">
              <MapPin className="h-5 w-5" /> Abrir no Google Maps
            </AnimatedButton>
            <AnimatedButton href={WHATSAPP_URL} size="lg" variant="outline">
              <WhatsAppIcon className="h-5 w-5" /> Tirar dúvida
            </AnimatedButton>
          </div>
        </div>

        <div className="md:order-1">
          <div className="relative mx-auto aspect-[9/16] w-[min(72vw,340px)] overflow-hidden rounded-2xl border border-brand/30 bg-section shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]">
            <video
              ref={video}
              className="h-full w-full object-cover"
              poster="/videos/como-chegar-poster.webp"
              muted
              loop
              playsInline
              preload="none"
              controls={reduce}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              aria-label="Vídeo do caminho da entrada da Galeria Central até a porta da Barbearia Paulo e Soneli"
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
