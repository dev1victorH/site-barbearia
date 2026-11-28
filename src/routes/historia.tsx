import { createFileRoute } from "@tanstack/react-router";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Story } from "@/components/historia/Story";

export const Route = createFileRoute("/historia")({
  head: () => ({
    meta: [
      { title: "Nossa história — Barbearia Paulo e Sonely" },
      {
        name: "description",
        content:
          "26 anos de profissão: da cozinha de casa à Galeria Central. Conheça a história de Paulo e Sonely e da barbearia da família em Três Rios.",
      },
      { property: "og:title", content: "Nossa história — Paulo e Sonely" },
      { property: "og:url", content: "https://pauloesonely.com/historia" },
      { property: "og:type", content: "article" },
    ],
    links: [
      { rel: "canonical", href: "https://pauloesonely.com/historia" },
      {
        rel: "preload",
        as: "image",
        href: "/images/historia/fundadores-1.webp",
        fetchPriority: "high",
      },
    ],
  }),
  component: HistoriaPage,
});

function HistoriaPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <SmoothScroll />
      <div aria-hidden="true" className="film-grain" />
      <main>
        <Story />
      </main>
      <WhatsAppFloat />
      <CustomCursor />
    </div>
  );
}
