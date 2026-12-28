import type { ComponentProps } from "react";
import { openExternal } from "@/lib/open-external";

/** Link para fora do site: abre em nova aba, com a mesma segurança e o mesmo plano B em todos. */
export function ExternalLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => openExternal(e, href)}
      {...props}
    />
  );
}
