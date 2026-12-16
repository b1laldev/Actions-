import { useRef, useState, useCallback, useEffect } from "react";

/**
 * useHold — "bosib turib tasdiqlash" mantiqi (T2).
 * HTML versiyasi bilan bir xil: rAF + progress 0..1.
 * progress ni CSS o'zgaruvchisi (--p) sifatida beramiz, re-render har kadrda bo'lmasligi uchun
 * ref orqali DOM'ga to'g'ridan-to'g'ri yozamiz.
 */
export function useHold({ duration = 1200, onConfirm }) {
  const ref = useRef(null);       // tugma elementi (--p yoziladi)
  const raf = useRef(0);
  const t0 = useRef(0);
  const [state, setState] = useState("idle"); // idle | holding | done

  const tick = useCallback((now) => {
    const p = Math.min((now - t0.current) / duration, 1);
    ref.current?.style.setProperty("--p", p);
    if (p >= 1) { setState("done"); navigator.vibrate?.(40); onConfirm?.(); return; }
    raf.current = requestAnimationFrame(tick);
  }, [duration, onConfirm]);

  const start = useCallback(() => {
    if (state !== "idle") return;
    t0.current = performance.now();
    setState("holding");
    raf.current = requestAnimationFrame(tick);
  }, [state, tick]);

  const cancel = useCallback(() => {
    if (state !== "holding") return;
    cancelAnimationFrame(raf.current);
    ref.current?.style.setProperty("--p", 0);
    setState("idle");
  }, [state]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const handlers = {
    onPointerDown: (e) => { e.currentTarget.setPointerCapture(e.pointerId); start(); },
    onPointerUp: cancel, onPointerCancel: cancel,
    onContextMenu: (e) => e.preventDefault(),
    onKeyDown: (e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); start(); } },
    onKeyUp: (e) => { if (e.key === " " || e.key === "Enter") cancel(); },
  };
  return { ref, state, handlers };
}

/** Tayyor komponent. Stil: index.html dagi `.hold` CSS'ini nusxalang. */
export default function HoldToConfirm({ onConfirm, children = "O'chirish uchun bosib turing" }) {
  const { ref, state, handlers } = useHold({ onConfirm });
  return (
    <button ref={ref} className={`hold ${state === "holding" ? "holding" : ""} ${state === "done" ? "done" : ""}`} {...handlers}>
      <span className="fill" />
      <span className="lbl">{state === "done" ? "✓ Bajarildi" : children}</span>
    </button>
  );
}
