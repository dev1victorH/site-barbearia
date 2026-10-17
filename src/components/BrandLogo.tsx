import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  /** Carregamento preguiçoso para logos fora da primeira dobra. */
  lazy?: boolean;
}

/** Logo "PS Barber in family": o anel (texto, mechas e tesoura) gira devagar
 *  em volta do monograma PS, que fica parado. As duas camadas usam o mesmo viewBox. */
export function BrandLogo({ className, lazy }: BrandLogoProps) {
  const loading = lazy ? "lazy" : undefined;
  return (
    <span
      role="img"
      aria-label="PS Barber in family, logo da Barbearia Paulo e Soneli"
      className={cn("relative inline-block aspect-[532/497]", className)}
    >
      <img
        src="/brand/logo-ps-anel.svg"
        alt=""
        width={532}
        height={497}
        loading={loading}
        className="logo-spin absolute inset-0 h-full w-full"
      />
      <img
        src="/brand/logo-ps-monograma.svg"
        alt=""
        width={532}
        height={497}
        loading={loading}
        className="absolute inset-0 h-full w-full"
      />
    </span>
  );
}
