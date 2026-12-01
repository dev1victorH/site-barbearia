/** Cor de fundo de cada tom (mesmos valores de [data-tone=…] em styles.css). */
const BG = {
  graphite: "#131417",
  light: "#efeff2",
  deep: "#0d0d0f",
} as const;

type Tone = keyof typeof BG;

/**
 * Faixa de degradê entre duas seções de cores diferentes, sem corte seco.
 * O degradê fica num espaço vazio entre as seções (e rola junto com a página),
 * então nenhum texto passa por cima dos tons do meio, que não têm contraste
 * nem para texto claro nem para escuro. Curva em S (smoothstep) para a passagem
 * parecer mais suave do que um degradê linear. Sem JavaScript, sem custo na rolagem.
 */
export function ToneFade({
  from,
  to,
  className = "h-[18svh] sm:h-[24svh]",
}: {
  from: Tone;
  to: Tone;
  className?: string;
}) {
  const a = BG[from];
  const b = BG[to];
  const mix = (pctB: number) => `color-mix(in oklab, ${a}, ${b} ${pctB}%)`;
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        backgroundColor: b,
        backgroundImage: `linear-gradient(to bottom, ${a} 0%, ${mix(16)} 25%, ${mix(50)} 50%, ${mix(84)} 75%, ${b} 100%)`,
      }}
    />
  );
}
