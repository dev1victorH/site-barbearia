/**
 * Animação de fundo: tesoura em SVG puro cortando uma única mecha de cabelo.
 * Duas lâminas giram em torno de um pivô central; a mecha cai após o corte.
 * Baixa opacidade, tom dourado, loop contínuo.
 */
export function ScissorsBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center opacity-[0.12]"
    >
      <svg
        width="420"
        height="420"
        viewBox="0 0 120 120"
        fill="none"
        className="text-gold"
      >
        {/* Mecha de cabelo sendo cortada */}
        <path
          d="M60 10 C 58 30, 62 45, 60 58"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Pedaço da mecha que cai após o corte */}
        <g className="animate-strand-fall" style={{ transformOrigin: "60px 62px" }}>
          <path
            d="M60 62 C 62 75, 58 85, 60 95"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
        {/* Tesoura: pivô central em (60, 60) */}
        <g transform="translate(28 28)">
          {/* Lâmina superior */}
          <g className="animate-blade-a">
            <path
              d="M32 32 L66 20"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="18" cy="38" r="7" stroke="currentColor" strokeWidth="3" />
            <path d="M24 34 L32 32" stroke="currentColor" strokeWidth="3" />
          </g>
          {/* Lâmina inferior */}
          <g className="animate-blade-b">
            <path
              d="M32 32 L66 44"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="18" cy="26" r="7" stroke="currentColor" strokeWidth="3" />
            <path d="M24 30 L32 32" stroke="currentColor" strokeWidth="3" />
          </g>
          {/* Pivô */}
          <circle cx="32" cy="32" r="2.5" fill="currentColor" />
        </g>
      </svg>
    </div>
  );
}
