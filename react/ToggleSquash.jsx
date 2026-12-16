import { useState } from "react";

/** T1 · Toggle squash. Animatsiya CSS'da (.sw, .thumb, .pressed) — React faqat holatni boshqaradi. */
export default function ToggleSquash({ defaultChecked = false, onChange }) {
  const [on, setOn] = useState(defaultChecked);
  const [pressed, setPressed] = useState(false);
  const up = () => setPressed(false);
  return (
    <button
      role="switch" aria-checked={on}
      className={`sw ${pressed ? "pressed" : ""}`}
      onPointerDown={() => setPressed(true)} onPointerUp={up} onPointerLeave={up} onPointerCancel={up}
      onClick={() => { setOn(!on); onChange?.(!on); }}
    >
      <span className="thumb" />
    </button>
  );
}
