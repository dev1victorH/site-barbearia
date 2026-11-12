import { useEffect, useRef, useState } from "react";

/**
 * Assinatura do desenvolvedor (Victor), feita para ser reaproveitada em qualquer site:
 * um arquivo só, sem dependências além do React.
 *
 * "</> Victor Almeida" em fonte mono: na primeira vez que aparece na tela (e a cada hover/foco)
 * as letras embaralham em caracteres de código até formar o nome, com um cursor que pisca.
 * Com prefers-reduced-motion, o nome aparece pronto.
 */
const GLYPHS = "01<>/{}[]#$%&*+=;:";

export function DevSignature({
  name = "Victor Almeida",
  href = SIGNATURE_URL,
  label = "Desenvolvido por",
  className = "",
}: {
  name?: string;
  href?: string;
  label?: string;
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [text, setText] = useState(name);
  const raf = useRef(0);

  const scramble = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cancelAnimationFrame(raf.current);
    const start = performance.now();
    const total = 650;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / total);
      // cada letra "trava" no lugar em sequência, da esquerda para a direita
      const fixed = Math.floor(t * name.length);
      setText(
        name
          .split("")
          .map((ch, i) =>
            i < fixed || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          )
          .join(""),
      );
      if (t < 1) raf.current = requestAnimationFrame(tick);
      else setText(name);
    };
    raf.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          scramble();
          io.disconnect();
        }
      },
      { threshold: 1 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={scramble}
      onFocus={scramble}
      aria-label={`${label} ${name}`}
      className={`dev-sign group inline-flex items-baseline gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground ${className}`}
    >
      <span>{label}</span>
      <span aria-hidden className="dev-sign-mark font-mono text-[15px] tracking-tight">
        <span className="text-brand">&lt;/&gt;</span>{" "}
        <span className="text-foreground/90 group-hover:text-brand-soft">{text}</span>
        <span className="dev-sign-caret ml-px inline-block h-[1em] w-[0.5ch] translate-y-[0.15em] bg-brand" />
      </span>
    </a>
  );
}

/** Para onde a assinatura leva. Trocar pelo portfólio quando ele estiver no ar. */
export const SIGNATURE_URL = "https://github.com/dev1victorH";
