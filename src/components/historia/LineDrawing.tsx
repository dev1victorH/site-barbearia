import type { Drawing } from "@/data/historia";

/**
 * Desenhos em traço dourado de cada capítulo. Todo traço tem pathLength=1, então a
 * animação só precisa levar stroke-dashoffset de 1 a 0 (ver Story.tsx).
 * Só traços finos, sem preenchimento nem filtros: leve até em celular fraco.
 */
const P = ({ d }: { d: string }) => <path data-stroke d={d} pathLength={1} />;
const C = ({ cx, cy, r }: { cx: number; cy: number; r: number }) => (
  <circle data-stroke cx={cx} cy={cy} r={r} pathLength={1} />
);

const drawings: Record<Drawing, React.ReactNode> = {
  // tesoura aberta, como a do "&" da logo
  tesoura: (
    <>
      <C cx={62} cy={152} r={22} />
      <C cx={138} cy={152} r={22} />
      <P d="M76 135 L156 28" />
      <P d="M124 135 L44 28" />
      <C cx={100} cy={93} r={4} />
    </>
  ),
  // navalha aberta
  navalha: (
    <>
      <P d="M28 118 H128 Q172 118 176 92 H64 Q40 92 28 118 Z" />
      <P d="M64 92 Q70 104 64 118" />
      <P d="M28 118 L16 168 Q14 180 27 178 L44 122" />
      <C cx={34} cy={124} r={3} />
    </>
  ),
  // fachada com toldo e poste de barbeiro
  fachada: (
    <>
      <P d="M34 178 V84 H158 V178" />
      <P d="M26 84 L42 58 H150 L166 84" />
      <P d="M26 84 Q35 96 44 84 Q53 96 62 84 Q71 96 80 84 Q89 96 98 84 Q107 96 116 84 Q125 96 134 84 Q143 96 152 84 Q161 96 166 84" />
      <P d="M82 178 V116 H110 V178" />
      <P d="M44 108 H72 V150 H44 Z" />
      <P d="M120 108 H148 V150 H120 Z" />
      <P d="M178 112 V172 M172 112 H184 M172 172 H184 M178 120 L184 132 M172 132 L184 146 M172 146 L184 160" />
      <P d="M18 178 H190" />
    </>
  ),
  // cadeira de barbeiro
  cadeira: (
    <>
      <P d="M84 34 V22 H116 V34" />
      <P d="M66 112 V46 Q66 34 78 34 H122 Q134 34 134 46 V112" />
      <P d="M50 112 H150 V128 H50 Z" />
      <P d="M44 98 H72 M128 98 H156" />
      <P d="M100 128 V160 M66 174 H134 M100 160 L66 174 M100 160 L134 174" />
      <P d="M62 142 H138" />
    </>
  ),
  // coração com a tesoura cruzando: as pessoas que caminham junto
  coracao: (
    <>
      <P d="M100 170 C40 128 26 96 40 70 C54 44 88 46 100 72 C112 46 146 44 160 70 C174 96 160 128 100 170 Z" />
      <P d="M70 150 L138 52" />
      <C cx={62} cy={160} r={9} />
    </>
  ),
};

export function LineDrawing({ name, className }: { name: Drawing; className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {drawings[name]}
    </svg>
  );
}
