interface WordmarkProps {
  className?: string;
}

/** Wordmark "PAULO & SONELI" — o "&" é uma tesoura aberta em SVG, com as
 *  lâminas girando em torno do mesmo pivô (elemento de marca). */
export function Wordmark({ className }: WordmarkProps) {
  return (
    <span className={className} aria-label="Paulo e Soneli" data-pause-offscreen>
      <span className="font-display tracking-[0.12em]">PAULO</span>{" "}
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        className="inline-block h-[0.9em] w-[0.9em] -translate-y-[0.08em] text-brand"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      >
        {/* Lâmina superior */}
        <g style={{ transformOrigin: "20px 20px", animation: "wm-blade-a 4s ease-in-out infinite" }}>
          <line x1="20" y1="20" x2="34" y2="7" />
          <circle cx="10" cy="29" r="4" />
        </g>
        {/* Lâmina inferior */}
        <g style={{ transformOrigin: "20px 20px", animation: "wm-blade-b 4s ease-in-out infinite" }}>
          <line x1="20" y1="20" x2="34" y2="33" />
          <circle cx="10" cy="11" r="4" />
        </g>
        {/* Parafuso / pivô */}
        <circle cx="20" cy="20" r="2" fill="currentColor" stroke="none" />
      </svg>{" "}
      <span className="font-display tracking-[0.12em]">SONELI</span>
    </span>
  );
}
