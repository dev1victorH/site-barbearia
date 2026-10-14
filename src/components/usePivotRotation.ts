import { useEffect, type RefObject } from "react";
import type { MotionValue } from "framer-motion";

/**
 * Aplica a rotação de um MotionValue como atributo SVG `rotate(a px py)`,
 * garantindo que a peça gire exatamente em torno do pivô (sem depender de transform-origin CSS).
 */
export function usePivotRotation(
  ref: RefObject<SVGGElement | null>,
  value: MotionValue<number>,
  px: number,
  py: number,
  sign = 1,
) {
  useEffect(() => {
    const apply = (v: number) =>
      ref.current?.setAttribute("transform", `rotate(${v * sign} ${px} ${py})`);
    apply(value.get());
    return value.on("change", apply);
  }, [ref, value, px, py, sign]);
}
