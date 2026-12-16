import { useRef } from "react";

/** T3 · Magnetic button. Zona ichida kursor tugmani o'ziga tortadi. */
export default function MagneticButton({ children, strength = 0.3, ...rest }) {
  const btn = useRef(null);
  const txt = useRef(null);

  const move = (e) => {
    const r = btn.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    btn.current.classList.add("active");
    btn.current.style.transform = `translate(${dx * strength}px,${dy * strength}px)`;
    txt.current.style.transform = `translate(${dx * strength / 2}px,${dy * strength / 2}px)`; // matn parallaksi
  };
  const leave = () => {
    btn.current.classList.remove("active");
    btn.current.style.transform = "";
    txt.current.style.transform = "";
  };

  return (
    // Hodisani tugmaning o'ziga emas, uni o'rab turgan kattaroq zonaga qo'yamiz
    <div className="mag-zone" onPointerMove={move} onPointerLeave={leave}>
      <button ref={btn} className="mag" {...rest}><span ref={txt}>{children}</span></button>
    </div>
  );
}
