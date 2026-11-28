import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

const pageButton =
  "inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-medium tracking-wide transition-colors";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-md text-center">
        <img
          src="/brand/logo-ps.svg"
          alt=""
          width={532}
          height={497}
          className="mx-auto h-24 w-auto"
        />
        <p className="label-caps mt-8 text-brand">Erro 404</p>
        <h1 className="mt-4 font-display text-4xl leading-tight text-foreground sm:text-5xl">
          Essa página não existe
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          O endereço pode ter mudado ou foi digitado errado. Os serviços e o agendamento estão na
          página inicial.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className={`${pageButton} bg-primary text-primary-foreground hover:bg-brand-soft`}
          >
            Voltar para o início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-md text-center">
        <h1 className="font-display text-4xl leading-tight text-foreground">
          A página não carregou
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Algo deu errado do nosso lado. Tente de novo ou volte para o início.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className={`${pageButton} bg-primary text-primary-foreground hover:bg-brand-soft`}
          >
            Tentar de novo
          </button>
          <a
            href="/"
            className={`${pageButton} border border-brand/70 text-brand-soft hover:border-brand-soft`}
          >
            Voltar para o início
          </a>
        </div>
      </div>
    </div>
  );
}

/** Endereço oficial do site (domínio comprado em 28/11/2026). */
const SITE_URL = "https://pauloesonely.com";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#131417" },
      { title: "Paulo e Sonely — Barbearia" },
      { name: "description", content: "Barbearia Paulo e Sonely — serviços e agendamento online." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Barbearia Paulo e Sonely" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:image", content: `${SITE_URL}/og-image.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}/og-image.jpg` },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        <noscript>
          <style>{".hero-photo{opacity:1!important}.intro-curtain{display:none!important}"}</style>
        </noscript>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  // Required: nested routes render here. Removing <Outlet /> breaks all child routes.
  return <Outlet />;
}
