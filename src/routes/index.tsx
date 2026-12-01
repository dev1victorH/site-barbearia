import { createFileRoute } from "@tanstack/react-router";
import { ADDRESS, MAPS_URL, OPENING_HOURS } from "@/data/services";
import { ServicesProvider } from "@/components/services-context";
import { SmoothScroll } from "@/components/SmoothScroll";
import { IntroCurtain } from "@/components/IntroCurtain";
import { HeroScene } from "@/components/HeroScene";
import { Manifesto } from "@/components/Manifesto";
import { PhraseBands } from "@/components/PhraseBands";
import { RealNumbers } from "@/components/RealNumbers";
import { Barbers } from "@/components/Barbers";
import { Categories } from "@/components/Categories";
import { Services } from "@/components/Services";
import { Steps } from "@/components/Steps";
import { Gallery } from "@/components/Gallery";
import { FinalCta } from "@/components/FinalCta";
import { StoryTeaser } from "@/components/StoryTeaser";
import { Footer } from "@/components/Footer";
import { HowToGetThere } from "@/components/HowToGetThere";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SiteHeader } from "@/components/SiteHeader";
import { OffscreenPauser } from "@/components/OffscreenPauser";
import { ToneZone } from "@/components/ToneZone";
import { CustomCursor } from "@/components/CustomCursor";

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  name: "Barbearia Paulo e Sonely",
  url: "https://pauloesonely.com/",
  image: "https://pauloesonely.com/og-image.jpg",
  sameAs: ["https://www.instagram.com/barbearia_paulo_e_sonely/"],
  telephone: "+55-24-98821-4214",
  hasMap: MAPS_URL,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${ADDRESS.street}, ${ADDRESS.complement}`,
    addressLocality: ADDRESS.city,
    addressRegion: ADDRESS.state,
    addressCountry: "BR",
  },
  openingHoursSpecification: OPENING_HOURS.filter((h) => h.opens).map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.days.map((d) => DAY_NAMES[d]),
    opens: h.opens,
    closes: h.closes,
  })),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Paulo e Sonely — Barbearia | Serviços e agendamento" },
      {
        name: "description",
        content:
          "Barbearia Paulo e Sonely: cortes, barba, sobrancelhas e mais com Sol, Paulo, Matheus e Malcon. Veja os preços e agende seu horário.",
      },
      { property: "og:title", content: "Paulo e Sonely — Barbearia" },
      { property: "og:url", content: "https://pauloesonely.com/" },
      {
        property: "og:description",
        content: "Tradição, estilo e cuidado em cada corte. Veja os serviços e agende online.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    // Dados estruturados (BarberShop) para o Google mostrar endereço e horário nas buscas.
    scripts: [{ type: "application/ld+json", children: JSON.stringify(localBusiness) }],
    // A foto do topo é o maior elemento da primeira tela: começa a baixar antes do JavaScript.
    links: [
      { rel: "canonical", href: "https://pauloesonely.com/" },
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
          {/* os donos aparecem logo na primeira rolagem */}
          <StoryTeaser />
          <Manifesto />
          <PhraseBands />
          <RealNumbers />
        </main>
        <ToneZone>
          <div data-tone="graphite">
            <Barbers />
          </div>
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
