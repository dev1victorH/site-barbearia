import { cn } from "@/lib/utils";

/** Profundidade (px) das camadas de espessura do PS, de trás para frente. */
const DEPTH = [1.5, 3, 4.5, 6, 7.5, 9, 10.5];
const FRONT = 12;

/** Um lado da "moeda": anel no plano, espessura dourada e o PS à frente. */
function Face({ back }: { back?: boolean }) {
  const layer = (src: string, z: number, key?: number) => (
    <img
      key={key}
      src={src}
      alt=""
      width={532}
      height={497}
      className="logo-3d-layer absolute inset-0 h-full w-full"
      style={{ transform: `translateZ(${z}px)` }}
    />
  );
  return (
    <div
      className="logo-3d-face absolute inset-0"
      style={back ? { transform: "rotateY(180deg)" } : undefined}
    >
      {layer("/brand/logo-ps-anel.svg", 0)}
      {DEPTH.map((z) => layer("/brand/logo-ps-espessura.svg", z, z))}
      {layer("/brand/logo-ps-monograma.svg", FRONT)}
    </div>
  );
}

/** Logo "PS Barber in family" girando devagar em torno do eixo vertical, como
 *  uma moeda em 3D. O verso repete a frente para nunca aparecer espelhado. */
export function BrandLogo({ className }: { className?: string }) {
  return (
    <span
      role="img"
      data-pause-offscreen
      aria-label="PS Barber in family, logo da Barbearia Paulo e Sonely"
      className={cn("logo-3d relative inline-block aspect-[532/497]", className)}
    >
      <span className="logo-3d-spin absolute inset-0">
        <Face />
        <Face back />
      </span>
    </span>
  );
}
