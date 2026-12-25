import { useEffect, useRef, type RefObject } from "react";

type Mode = "pin" | "pass";

/**
 * Escreve o progresso de rolagem (0 a 1) na variável CSS `--p` do elemento.
 * - pin: 0 quando o topo encosta no topo da tela, 1 quando a base encosta na base.
 * - pass: 0 quando o elemento entra por baixo, 1 quando sai por cima.
 * O CSS decide o que animar. Com "reduzir movimento" ligado, nada é escrito.
 */
export function useScrollProgress<T extends HTMLElement>(
  mode: Mode = "pin",
): RefObject<T | null> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let current = -1;

    const measure = () => {
      const { top, height } = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw =
        mode === "pin"
          ? -top / Math.max(height - vh, 1)
          : (vh - top) / (vh + height);
      return Math.min(Math.max(raw, 0), 1);
    };

    const tick = () => {
      frame = 0;
      const target = measure();
      const delta = target - current;
      const settled = current < 0 || Math.abs(delta) < 0.0006;
      current = settled ? target : current + delta * 0.18;
      el.style.setProperty("--p", current.toFixed(4));
      if (!settled) frame = requestAnimationFrame(tick);
    };

    const request = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [mode]);

  return ref;
}
