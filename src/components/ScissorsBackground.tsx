/**
 * Fundo: tesoura de barbeiro realista aparando um topete (corte social).
 * Loop: aproxima → abre → fecha cortando → pontinhas caem → recua.
 */
export function ScissorsBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center opacity-[0.15]"
    >
      <svg width="520" height="520" viewBox="0 0 200 200" fill="none">
        <defs>
          <linearGradient id="bg-metal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--foreground)" />
            <stop offset="45%" stopColor="var(--gold)" />
            <stop offset="100%" stopColor="var(--muted-foreground)" />
          </linearGradient>
        </defs>

        {/* Penteado: cabeça + topete volumoso */}
        <path
          d="M10 150 C 10 120, 18 104, 34 98 L 34 150 Z"
          fill="var(--muted-foreground)"
          opacity="0.5"
        />
        <g className="animate-hair-trim">
          <path
            d="M14 112 C 12 88, 30 70, 56 72 C 74 73, 86 80, 92 92 C 82 88, 70 90, 62 96 C 70 96, 78 100, 82 106 C 66 102, 46 104, 30 112 Z"
            fill="var(--gold)"
          />
          <path
            d="M24 104 C 34 88, 54 80, 80 88 M30 108 C 42 96, 58 92, 74 98"
            stroke="var(--background)"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.6"
          />
        </g>
        {/* Pontinhas de cabelo caindo */}
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            className="animate-hair-bit"
            style={{ animationDelay: `${i * 0.08}s` }}
            d={`M${86 + i * 2} ${94 + i * 3} l3 5`}
            stroke="var(--gold)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        ))}

        {/* Tesoura (pivô em 120,100), pontas apontando para a esquerda */}
        <g className="animate-bg-approach">
          <g className="animate-bg-blade-top">
            <path d="M120 100 L 86 95 Q 84 96 86 97 L 120 103 Z" fill="url(#bg-metal)" />
            <path d="M122 101 C 135 96, 142 86, 152 82" stroke="url(#bg-metal)" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="160" cy="78" rx="11" ry="8" stroke="url(#bg-metal)" strokeWidth="3" />
          </g>
          <g className="animate-bg-blade-bottom">
            <path d="M120 100 L 86 105 Q 84 104 86 103 L 120 97 Z" fill="url(#bg-metal)" />
            <path d="M122 99 C 135 104, 142 114, 152 118" stroke="url(#bg-metal)" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="160" cy="122" rx="11" ry="8" stroke="url(#bg-metal)" strokeWidth="3" />
            {/* Descanso do dedo mínimo */}
            <path d="M166 129 C 172 136, 176 140, 182 140" stroke="url(#bg-metal)" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          <circle cx="120" cy="100" r="3.2" fill="var(--gold)" stroke="var(--background)" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
}
