import { createFileRoute } from "@tanstack/react-router";
import { ServicesProvider } from "@/components/services-context";
import { SmoothScroll } from "@/components/SmoothScroll";
import { IntroCurtain } from "@/components/IntroCurtain";
import { HeroScene } from "@/components/HeroScene";
import { Manifesto } from "@/components/Manifesto";
import { ExpandImage } from "@/components/ExpandImage";
import { BladeImages } from "@/components/BladeImages";
import { Barbers } from "@/components/Barbers";
import { Categories } from "@/components/Categories";
import { Services } from "@/components/Services";
import { Steps } from "@/components/Steps";
import { Gallery } from "@/components/Gallery";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { HowToGetThere } from "@/components/HowToGetThere";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SiteHeader } from "@/components/SiteHeader";
import { OffscreenPauser } from "@/components/OffscreenPauser";
import { ToneZone } from "@/components/ToneZone";
import { CustomCursor } from "@/components/CustomCursor";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Paulo e Soneli — Barbearia | Serviços e agendamento" },
      {
        name: "description",
        content:
          "Barbearia Paulo e Soneli: cortes, barba, sobrancelhas e mais com Sol, Paulo, Matheus e Malcon. Veja os preços e agende seu horário.",
      },
      { property: "og:title", content: "Paulo e Soneli — Barbearia" },
      {
        property: "og:description",
        content: "Tradição, estilo e cuidado em cada corte. Veja os serviços e agende online.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    // A foto do topo é o maior elemento da primeira tela: começa a baixar antes do JavaScript.
    links: [
      {
        rel: "preload",
        as: "image",
        href: "/images/hero-barbearia-noite.webp",
        fetchPriority: "high",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <ServicesProvider>
      <div className="relative min-h-screen overflow-x-clip">
        <SmoothScroll />
        <IntroCurtain />
        <SiteHeader />
        {/* Grão de filme sutil sobre o site inteiro */}
        <div aria-hidden="true" className="film-grain" />

        <main>
          <HeroScene />
          <Manifesto />
          <ExpandImage />
          <BladeImages />
        </main>
        <ToneZone>
          <div data-tone="graphite"><Barbers /></div>
          <div data-tone="light">
            <Categories />
            <Services />
          </div>
          <div data-tone="deep">
            <Steps />
            <Gallery />
          </div>
          <div data-tone="graphite">
            <FinalCta />
            <HowToGetThere />
            <Footer />
          </div>
        </ToneZone>
        <WhatsAppFloat />
        <CustomCursor />
        <OffscreenPauser />
      </div>
    </ServicesProvider>
  );
}
