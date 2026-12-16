# Qo'llanma: effektlarni JS / React / Vue / Svelte ga o'tkazish

`index.html` dagi har bir demo uch qismdan iborat:

| Qism | Qayerda | Nima qiladi |
|---|---|---|
| **CSS** | `<style>` ichida `T1`…`U9` izohlari ostida | Haqiqiy animatsiya (transition/keyframes) |
| **JS** | `<script>` ichida `DEMO T1`… bloklari | Holat + o'lchovlar (pointer, vaqt, tezlik) |
| **HTML** | `<section class="demo">` | Markup |

**Asosiy qoida:** animatsiya CSS'da qoladi, framework faqat *klass/holat* ni boshqaradi.
Shunda React/Vue ga o'tganda animatsiyani qayta yozmaysiz.

---

## 1. Oddiy JS (framework yo'q)

1. Kerakli demoning CSS blokini (izohdan izohgacha) o'z `.css` fayliga ko'chiring.
2. HTML markupni sahifaga qo'ying.
3. `(() => { … })();` blokini o'z `.js` ga qo'ying — u o'zi mustaqil (IIFE), global o'zgaruvchi kerak emas.
4. `$`, `$$`, `clamp`, `haptic` yordamchilarini ham ko'chiring (4 qator).

## 2. React

### Umumiy retsept

| HTML/JS da | React da |
|---|---|
| `el.classList.add('x')` | `useState` + `className={x ? 'x' : ''}` |
| `addEventListener('pointerdown')` | `onPointerDown={…}` |
| `querySelector('#id')` | `useRef()` |
| Har kadrda o'zgaradigan qiymat (`--p`, `transform`) | `ref.current.style…` (**`setState` emas** — 60 marta re-render bo'lmasin) |
| `requestAnimationFrame` | `useEffect` ichida, cleanup'da `cancelAnimationFrame` |
| `document`/`window` listener | `useEffect` + cleanup |

### Tayyor namunalar — `react/` papkasi

- `HoldToConfirm.jsx` — `useHold` hook + komponent (T2)
- `MagneticButton.jsx` (T3)
- `ToggleSquash.jsx` (T1)
- `useVelocityTilt.js` (T9)

Ishlatish (Vite):

```bash
npm create vite@latest my-app -- --template react
cd my-app
cp ../react/*.jsx ../react/*.js src/
# index.html dagi kerakli CSS'ni src/index.css ga ko'chiring
```

```jsx
import HoldToConfirm from "./HoldToConfirm";
<HoldToConfirm onConfirm={() => deleteAccount()} />
```

### Qolgan demolar React da

| Demo | React yondashuvi |
|---|---|
| T4 Tap pill glide | `useRef` bilan tab'lar, `useLayoutEffect` da `offsetLeft/offsetWidth` → pill'ga `style={{transform,width}}` |
| T5 Skeleton handoff | `loading` holati → `<div className={loaded ? 'sk-wrap loaded' : 'sk-wrap'}>`; ikkala qatlamni **doim render qiling** (conditional render qilmang, aks holda crossfade bo'lmaydi) |
| T6 Button→progress | `status: 'idle'|'loading'|'done'` + `progress` (`style={{transform:`scaleX(${p})`}}`) |
| T7 Origin-aware menu | Trigger `getBoundingClientRect()` → `transformOrigin` ni `style` ga yozing. Tayyor yechim: Radix/Floating UI `--radix-popover-content-transform-origin` |
| T8 Search expand | `open` holati + `autoFocus`; `onBlur` da bo'sh bo'lsa yopish |
| T10 Liquid heart | `liked` holati → `className`; SVG shunchaki JSX ga ko'chadi (`class`→`className`, `clip-path`→`clipPath`, `stroke-width`→`strokeWidth`) |
| U1 Pulse | `key={clickCount}` ni halqaga bering — har bosishda element qayta yaratilib animatsiya qayta ishlaydi (HTML dagi `void el.offsetWidth` hiylasi o'rniga) |
| U2 Expand same element | `layout` prop bilan **Framer Motion** (`<motion.div layout>`) yoki shu CSS |
| U3 Crossfade icons | `on` holati → klass; CSS o'zi qiladi |
| U4 Rubber band | Framer Motion `drag="x" dragElastic={0.35} dragConstraints` — tayyor rubber band beradi |
| U5 Masks | Sof CSS; `key` bilan qayta o'ynatish |
| U6 Stage focus | Sof CSS (`:has`) — React kerak emas |
| U7–U9 Qonunlar | Dizayn tamoyillari; demolar faqat tushuntirish uchun |

## 3. Vue 3 (`<script setup>`)

```vue
<script setup>
import { ref, onBeforeUnmount } from "vue";
const props = defineProps({ duration: { type: Number, default: 1200 } });
const emit = defineEmits(["confirm"]);
const el = ref(null), state = ref("idle");
let raf = 0, t0 = 0;
const tick = (now) => {
  const p = Math.min((now - t0) / props.duration, 1);
  el.value.style.setProperty("--p", p);
  if (p >= 1) { state.value = "done"; emit("confirm"); return; }
  raf = requestAnimationFrame(tick);
};
const start = () => { if (state.value !== "idle") return; t0 = performance.now(); state.value = "holding"; raf = requestAnimationFrame(tick); };
const cancel = () => { if (state.value !== "holding") return; cancelAnimationFrame(raf); el.value.style.setProperty("--p", 0); state.value = "idle"; };
onBeforeUnmount(() => cancelAnimationFrame(raf));
</script>

<template>
  <button ref="el" class="hold" :class="{ holding: state === 'holding', done: state === 'done' }"
    @pointerdown="start" @pointerup="cancel" @pointercancel="cancel" @contextmenu.prevent>
    <span class="fill" /><span class="lbl">{{ state === 'done' ? '✓ Bajarildi' : "Bosib turing" }}</span>
  </button>
</template>
```

## 4. Svelte 5

```svelte
<script>
  let { duration = 1200, onconfirm } = $props();
  let el, state = $state("idle"), raf = 0, t0 = 0;
  function tick(now) {
    const p = Math.min((now - t0) / duration, 1);
    el.style.setProperty("--p", p);
    if (p >= 1) { state = "done"; onconfirm?.(); return; }
    raf = requestAnimationFrame(tick);
  }
  function start() { if (state !== "idle") return; t0 = performance.now(); state = "holding"; raf = requestAnimationFrame(tick); }
  function cancel() { if (state !== "holding") return; cancelAnimationFrame(raf); el.style.setProperty("--p", 0); state = "idle"; }
</script>

<button bind:this={el} class="hold" class:holding={state === "holding"} class:done={state === "done"}
  onpointerdown={start} onpointerup={cancel} onpointercancel={cancel} oncontextmenu={(e) => e.preventDefault()}>
  <span class="fill"></span><span class="lbl">{state === "done" ? "✓ Bajarildi" : "Bosib turing"}</span>
</button>
```

## 5. Tailwind

CSS'ni qayta yozish shart emas — `@layer components { .hold { … } }` ichiga ko'chiring.
Kerak bo'lsa `tailwind.config` ga easing'lar:

```js
theme: { extend: { transitionTimingFunction: {
  spring: "cubic-bezier(.34,1.56,.64,1)",
  "out-expo": "cubic-bezier(.22,1,.36,1)",
}}}
```
→ `transition duration-500 ease-spring`.

## 6. Kutubxona kerak bo'lsa

| Vazifa | Tavsiya |
|---|---|
| Layout/expand/drag/rubber band | **Framer Motion** (`motion`) |
| Murakkab timeline, SVG morph | **GSAP** |
| Haqiqiy spring fizikasi | `react-spring`, yoki Framer `type: "spring"` |
| Menyu/popover joylashuvi | **Radix UI**, Floating UI |

## 7. Production uchun tekshiruv ro'yxati

- [ ] `prefers-reduced-motion` — demo da yoqilgan (`index.html` boshidagi media query).
- [ ] Faqat `transform` va `opacity` animatsiya qiling (GPU). `width/height/left` — kichik elementlarda OK, katta ro'yxatda emas.
- [ ] `will-change` ni faqat harakatlanayotgan elementga qo'ying.
- [ ] Mobil: `touch-action`, `user-select:none`, `-webkit-touch-callout:none` (hold tugmalar uchun shart).
- [ ] Klaviatura va ekran o'qigich: `role="switch"`, `aria-checked`, `aria-label`, Space/Enter.
- [ ] Hold-to-confirm faqat **qaytarib bo'lmaydigan** amallar uchun — har tugmada ishlatmang.
- [ ] `:has()` — barcha zamonaviy brauzerlarda bor (2023-dan); eskilarida fallback: `:focus-within` + JS klass.

## 8. Dizayn qonunlari (U7–U9) qisqacha

- **Fitts:** nishon qanchalik katta va yaqin bo'lsa, shunchalik tez bosiladi → asosiy tugma katta, mobilda ≥ 44×44px, burchak/chetlar — "cheksiz" nishon.
- **Hick:** variantlar ko'paysa qaror sekinlashadi → kamaytiring, guruhlang, asosiyni ajrating.
- **Doherty:** javob < 400ms bo'lsa, foydalanuvchi bilan kompyuter "bir ritm"da ishlaydi → sekin amalga darhol vizual javob (optimistik UI, skeleton) bering.
