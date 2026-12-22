# UI Motion Lab

Instagram videolaridagi **19 ta UI/UX mikro-animatsiya** — kutubxonasiz HTML + CSS + JS.

**Ishga tushirish:** `index.html` ni brauzerda oching (build kerak emas).
GitHub Pages: `main` ga push qiling → `.github/workflows/pages.yml` o'zi joylaydi
(Settings → Pages → Source: **GitHub Actions**).

## Ichida nima bor

**Transitionlar (T1–T10):** Toggle squash · Hold to confirm · Magnetic button · Tap pill glide · Skeleton handoff · Button→progress · Origin-aware menu · Search expand · Velocity tilt · Liquid heart

**UI/UX maslahatlar (U1–U9, +U10 sizniki):** Pulse to confirm · Expand the same element · Crossfade icons w/ blur · Rubber band past the edge · Reveal with masks · Stage the focus · Fitts's Law · Hick's Law · Doherty threshold

## Fayllar

| Yo'l | Mazmun |
|---|---|
| `index.html` | Barcha demolar, har biri izohlangan |
| `animated-icons.html` | Animatsiyali ikonkalar (hamburger, yurak, bell…), to'liq ekranli menyu, FAB va animatsiyali tugmalar |
| `docs/ANDROID_WIDGETS_IDEA.md` | Android widget/bildirishnoma g'oyasi + AI agentga tayyor prompt |
| `android-widgets.html` | **Android maketi**: home widgetlar, bildirishnoma pardasi, lock screen, ikonka, splash (Play Market uchun) |
| `marketplace-panel.html` | **18 ta komponent**: galereya, sharhlar, sotuvchi paneli, navigatsiya, modal |
| `marketplace-components.html` | **24 ta UI komponent** (kartochka, switch, tablar, qidiruv, toast, to'lov usuli, OTP, akkordeon…) + kod |
| `marketplace-buttons.html` | **28 ta marketplace tugmasi** (sotib olish, sotish, mahsulot qo'shish, savat, taklif, auksion…) + nusxalanadigan kod |
| `bozor-app.html` | **To'liq marketplace ilovasi**: katalog, savat, checkout, buyurtmalar, chat, sotuvchi paneli, profil |
| `product.html` | Mahsulot sahifasi: galereya, variantlar, sharhlar, buyurtma kuzatuvi, sticky savat paneli |
| `marketplace.html` | Marketplace demo: katalog, savat, promo, karta qo'shish, to'lov |
| `docs/PORTING.md` | JS / React / Vue / Svelte / Tailwind ga o'tkazish qo'llanmasi |
| `react/` | Tayyor React komponentlar (HoldToConfirm, MagneticButton, ToggleSquash, useVelocityTilt) |
| `.github/workflows/pages.yml` | GitHub Pages ga avtomatik deploy |

> Eslatma: bu demolar videodagi effektlarning nomlari asosida qayta yaratilgan — originalning kodi emas.
