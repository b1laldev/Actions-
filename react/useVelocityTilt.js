import { useEffect, useRef } from "react";

/** T9 · Velocity tilt hook. `const ref = useVelocityTilt()` → <div ref={ref}> (ota zona), ichidagi kartani qaytaradi. */
export function useVelocityTilt({ k = 14, max = 28 } = {}) {
  const zone = useRef(null);
  const card = useRef(null);
  useEffect(() => {
    const z = zone.current, c = card.current;
    let rx = 0, ry = 0, tx = 0, ty = 0, lx, ly, lt, raf = 0;
    const clamp = (v) => Math.max(-max, Math.min(max, v));
    const loop = () => {
      rx += (tx - rx) * 0.15; ry += (ty - ry) * 0.15; tx *= 0.88; ty *= 0.88;
      c.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      if (Math.abs(rx) + Math.abs(ry) + Math.abs(tx) + Math.abs(ty) > 0.02) raf = requestAnimationFrame(loop);
      else { raf = 0; c.style.transform = ""; }
    };
    const move = (e) => {
      if (lt != null) {
        const dt = Math.max(e.timeStamp - lt, 1);
        ty = clamp(((e.clientX - lx) / dt) * k);
        tx = clamp(-((e.clientY - ly) / dt) * k);
      }
      lx = e.clientX; ly = e.clientY; lt = e.timeStamp;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const leave = () => { lt = null; };
    z.addEventListener("pointermove", move);
    z.addEventListener("pointerleave", leave);
    return () => { z.removeEventListener("pointermove", move); z.removeEventListener("pointerleave", leave); cancelAnimationFrame(raf); };
  }, [k, max]);
  return { zone, card };
}
// Ishlatish:
//   const { zone, card } = useVelocityTilt();
//   <div ref={zone} className="vt-zone"><div ref={card} className="vt-card">Tez suring</div></div>
