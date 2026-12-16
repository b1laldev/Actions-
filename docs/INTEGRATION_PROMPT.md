# Integratsiya prompti

Quyidagi blokni **to'liq nusxalab** ilovangiz ochiq turgan AI ga (Claude Code, Cursor va h.k.) bering.
Prompt inglizcha yozilgan (kod agentlari shunda aniqroq ishlaydi), lekin javobni o'zbekcha so'raydi.

---

```text
You are working inside MY EXISTING APP. Your job is to ADD a polished micro-interaction
layer and a set of marketplace UI components to it — WITHOUT breaking anything that
already works. Reply to me in Uzbek, write code/comments/commit messages in English.

SOURCE OF TRUTH (reference implementations, vanilla HTML/CSS/JS + React):
  repo:  https://github.com/b1laldev/Actions-   (branch: claude/vigilant-cannon-f0xg29, later main)
  - index.html            -> 19 working demos, each in its own commented block
  - docs/PORTING.md       -> how to port to React / Vue / Svelte / Tailwind
  - react/*.jsx|js        -> ready React versions (HoldToConfirm, MagneticButton, ToggleSquash, useVelocityTilt)
Read these first. Reuse their logic and easing values; do not reinvent them.

════════════════════════════════════════
PHASE 0 — DISCOVER (do not write code yet)
════════════════════════════════════════
1. Detect my stack: framework (React/Next/Vue/Svelte/plain), language (TS/JS), styling
   (Tailwind / CSS modules / styled-components / plain CSS), router, state manager,
   UI kit (shadcn, MUI, antd…), package manager, test runner, lint/format config.
2. Find existing components that overlap with what I'm adding (buttons, cards, modals,
   toasts, menus, tabs, inputs, cart, product card). List them.
3. Run the app + existing tests/lint/typecheck/build once and record the BASELINE result.
4. Show me a short plan: files you will create, files you will touch, and why. Wait for
   my "ok" ONLY if you must modify more than ~5 existing files; otherwise proceed.

════════════════════════════════════════
SAFETY RULES (non-negotiable)
════════════════════════════════════════
- Work on a new git branch: feat/motion-ui. Small, separate commits per component.
- Additive only. NEVER rename, delete or change the public API/props/behaviour of
  existing components, routes, store shape, API calls or DB schema.
- Put everything new in an isolated folder, e.g. src/ui-motion/ (or the project's
  equivalent), exporting through one index file.
- Namespace all CSS: prefix classes with `um-` and CSS variables with `--um-`.
  No global selectors (no bare `button{}`, `body{}`, `*{}` outside a scoped root).
  Respect my existing theme/colors: map --um-accent etc. to MY design tokens
  instead of hard-coding the demo's purple.
- Do not add heavy dependencies. Prefer CSS + small hooks. A new dependency is allowed
  only if justified in one sentence (e.g. framer-motion for layout animations) and
  only if my stack already uses something similar.
- Do not replace my existing components automatically. Create the new ones, then
  adopt them in at most 1–2 low-risk places to demonstrate, behind a feature flag
  (env var or config) that defaults to OFF for risky screens (checkout, payments).
- Accessibility is required: keyboard support, visible focus, aria-* roles, and
  `prefers-reduced-motion` (animations collapse to instant/opacity-only).
- Mobile-first: touch events via Pointer Events, min tap target 44×44px,
  `touch-action`, `user-select:none` where needed, safe-area insets.
- Performance: animate only transform/opacity/filter/clip-path; no layout thrash;
  per-frame values go through refs/CSS variables, never setState at 60fps;
  clean up rAF/listeners on unmount.
- SSR-safe (Next/Nuxt): no window/document access at module top level.
- Add tests for logic (hold timer, luhn, cart math, rubber-band formula) and make sure
  lint + typecheck + build + the existing tests still pass exactly as in the baseline.

════════════════════════════════════════
PHASE 1 — PORT THE 19 EFFECTS as reusable components/hooks
════════════════════════════════════════
Each one: typed props, sensible defaults, className passthrough, reduced-motion fallback,
a short Storybook-style demo page (/ui-motion-demo, dev-only) showing it.

Transitions
 T1  ToggleSwitch (squash)       thumb widens while pressed, springs to place. role="switch".
 T2  HoldToConfirmButton         rAF-driven progress 0..1 (default 1200ms), cancel on release
                                 with shake, keyboard Space/Enter hold, haptic via navigator.vibrate,
                                 block context-menu on long-press. onConfirm only at 100%.
 T3  MagneticButton              translate toward pointer (0.3×), text parallax (0.15×), spring back.
 T4  SegmentedTabs (pill glide)  pill animates left/width to active tab; recompute on resize/fonts load.
 T5  SkeletonHandoff             skeleton + real content stacked in ONE grid cell (no layout shift),
                                 crossfade + blur; generic <Skeleton/> primitives.
 T6  ProgressButton              idle → loading(progress bar+%) → done(✓ circle) → idle; also an
                                 indeterminate mode; supports promise: <ProgressButton onClick={async()=>…}/>
 T7  OriginAwareMenu / Popover   transform-origin computed from trigger centre; flips near edges.
 T8  ExpandingSearch             icon → capsule input; Esc/blur closes if empty; autofocus.
 T9  VelocityTilt (hook+wrapper) tilt from pointer velocity, lerp + decay, auto-stop rAF when idle.
 T10 LikeButton (liquid heart)   SVG clipPath + two animated wave paths; optimistic count; pop on click.

UI/UX
 U1  PulseConfirm                ring pulse + colour change + icon crossfade on success.
 U2  ExpandableCard              the SAME element grows (thumb→hero, title moves); only one open
                                 at a time (accordion option). Use Framer `layout` or the CSS version.
 U3  IconSwap                    crossfade two icons with opacity+scale+rotate+blur.
 U4  RubberBandCarousel          iOS rubber formula (1 − 1/(x·c/d+1))·d, velocity snap, dots.
 U5  MaskReveal                  mask-image text wipe + clip-path image reveal, replayable, on-scroll option.
 U6  FocusStage (form group)     :has(:focus) dims & blurs siblings, focused field scales up.
 U7–U9  Principles → apply them in the components below (Fitts: big primary CTAs ≥44px and
        thumb-reachable; Hick: ≤5–7 choices per view, highlight the recommended one;
        Doherty: any action must show visual feedback <400ms — optimistic UI + skeletons).
 U10  (leave empty slot for my own tip)

════════════════════════════════════════
PHASE 2 — MARKETPLACE COMPONENT SET (new, built from the pieces above)
════════════════════════════════════════
Build each as an independent component + demo. Wire to my existing data/API only through
props/adapters — never change my backend. If a needed endpoint doesn't exist, use a mock
adapter and tell me what endpoint is required.

Catalog / discovery
 1. ProductCard            image (lazy, blur-up placeholder), title, price (+old price, discount badge),
                           rating, seller badge, stock/“few left” label, wishlist LikeButton,
                           quick-add button. Hover/press states; skeleton variant.
 2. AddToCartButton        ProgressButton-style: tap → instant optimistic feedback (<100ms) →
                           “Added ✓” → morphs into a QuantityStepper (− 1 +). Fly-to-cart animation
                           (clone of image arcs to the cart icon, cart badge bounces).
 3. QuantityStepper        − / + with hold-to-repeat, min/max/stock limits, number roll animation.
 4. ProductGrid / List     responsive grid, grid↔list toggle with FLIP animation, infinite scroll
                           with skeleton rows, pull-to-refresh on mobile, empty + error states.
 5. FilterBar              horizontally scrollable chips (category), price range slider, rating,
                           in-stock, brand, delivery; active-filter chips with remove (×); “Clear all”;
                           bottom-sheet filters on mobile with rubber-band drag-to-close.
 6. SortDropdown           OriginAwareMenu (price↑↓, newest, popular, rating).
 7. SearchBar              ExpandingSearch + debounced suggestions, recent searches, highlight match,
                           keyboard navigation, “no results” with suggestions.
 8. CategoryTabs          SegmentedTabs/pill glide, scroll-snap, sticky.

Product page
 9. ImageGallery           RubberBandCarousel, thumbnails strip, pinch/double-tap zoom, fullscreen lightbox.
10. VariantPicker          size/colour swatches with selected ring animation, disabled (out-of-stock)
                           state with strikethrough, price updates with number roll.
11. ProductInfoTabs        description / specs / reviews with pill glide + MaskReveal of content.
12. Reviews                star rating input (hover fill), rating histogram bars (animated), review card,
                           photo reviews, helpful 👍 PulseConfirm, sort/filter, “write a review” sheet.
13. SellerCard             avatar, rating, response time, “Chat”, “Follow”, verified badge.
14. StickyBuyBar (mobile)  price + AddToCart pinned to bottom, hides on scroll-down near footer.
15. Shipping/Returns       delivery estimate, pickup points, warranty/return accordions.

Cart & checkout
16. CartDrawer             slides in (origin-aware), line items with QuantityStepper, swipe-to-remove
                           with rubber-band + Undo toast, free-shipping progress bar, subtotal/total
                           with animated number roll, promo code field (valid/invalid shake),
                           “save for later”, empty state.
17. AddAddressCard / AddressBook   saved address cards, default badge, add/edit sheet, validation,
                           map-pin placeholder, delete via HoldToConfirm.
18. AddPaymentCard         “ADD CARD” flow: live card preview that flips to show CVV, number grouping
                           (4-4-4-4), Luhn validation, brand detection (Visa/Mastercard/Humo/Uzcard/…),
                           expiry mask MM/YY, never store raw PAN/CVV client-side beyond the
                           provider's tokenisation (use my existing payment provider SDK; if none,
                           mock and tell me). Saved-cards list with default + delete (HoldToConfirm).
19. PaymentMethodPicker    cards / cash / wallet / installments with radio-card animation.
20. CheckoutStepper        Address → Delivery → Payment → Review; animated progress line,
                           step validation, back/forward without losing data.
21. PlaceOrderButton       HoldToConfirm OR ProgressButton (configurable), disabled until valid,
                           double-submit protection, success screen with confetti/pulse.
22. OrderSummary           itemised list, discounts, delivery, total; sticky on desktop.

After purchase / account
23. OrdersList + OrderDetail   status badges, timeline stepper (placed → packed → shipped →
                           out for delivery → delivered) with animated progress, tracking number copy button,
                           reorder, cancel (HoldToConfirm), return request.
24. WishlistPage           grid with LikeButton, move-to-cart, share list.
25. NotificationsCenter    bell with badge bounce, grouped list, mark all read, toast system.
26. ChatWithSeller         bubbles, typing indicator, image upload, unread badge.
27. Profile & Settings     avatar upload, ToggleSwitch settings (notifications, language, theme),
                           language switcher (uz/ru/en), dark/light theme.

Seller side (only if my app has sellers)
28. AddProductForm         multi-step (basics → images drag-sort upload → variants → price/stock →
                           preview), draft autosave, field-level validation, FocusStage inputs,
                           progress button to publish.
29. SellerDashboard cards  sales, orders, low-stock alerts, mini charts (sparkline), top products.
30. InventoryTable         inline edit stock/price, bulk actions, search/sort/filter, skeleton loading.

Cross-cutting
31. Toast/Snackbar system  stack, swipe-dismiss with rubber-band, Undo action, auto-timeout w/ progress.
32. Modal / BottomSheet    origin-aware open, drag-to-dismiss with rubber-band, focus trap, Esc, scroll lock.
33. Empty / Error / Offline states   friendly illustrations (inline SVG), retry ProgressButton.
34. Skeleton library       card, list row, text lines, avatar, table — all share one shimmer.
35. Form primitives        Input, Select, Textarea, Checkbox, Radio, Stepper — FocusStage compatible,
                           inline errors with shake, aria-describedby.
36. Price/Number roll      `<AnimatedNumber/>` (cart total, counters) respecting Intl formatting (UZS: 1 250 000 so'm).
37. i18n + currency        all strings through my i18n setup (uz default, ru, en); no hard-coded text.
38. Analytics hooks        optional onEvent callbacks (add_to_cart, wishlist_toggle, checkout_step…)
                           — no vendor lock-in.

════════════════════════════════════════
PHASE 3 — QUALITY GATE (must pass before you say "done")
════════════════════════════════════════
- Baseline from Phase 0 is unchanged or better: tests, lint, typecheck, build all green.
- `git diff --stat` shows only NEW files plus the minimal, listed edits to existing ones.
- No new console errors/warnings; no hydration warnings.
- Lighthouse/axe quick pass on the demo page: no critical a11y issues.
- Keyboard-only walkthrough works for every interactive component.
- prefers-reduced-motion verified.
- Test at 360px, 768px, 1280px widths, touch + mouse.
- Each component documented: props table + usage snippet in src/ui-motion/README.md.

════════════════════════════════════════
DELIVERABLE FORMAT
════════════════════════════════════════
Work in this order and commit after each step:
  1) Phase 0 report (stack, overlaps, baseline, plan)
  2) T1–T10, U1–U6 components + demo page
  3) Marketplace items 1–8 (catalog), then 9–15 (product page)
  4) Items 16–22 (cart/checkout) — behind a feature flag, default OFF
  5) Items 23–38
At the end give me: list of new files, list of modified existing files (with reasons),
how to enable/disable the feature flag, how to roll back (git revert range), and anything
that needs my backend/payment provider. If something is ambiguous, pick the safest
option, note it, and continue instead of stopping.
```

---

### Qanday ishlatish

1. Ilovangiz papkasida AI ni oching (Claude Code / Cursor).
2. Yuqoridagi blokni to'liq yopishtiring.
3. U avval **Phase 0** da stackni aniqlab, reja ko'rsatadi — rejani o'qib "ok" deng.
4. Katta qismlarni bittadan bering (masalan, avval "Phase 1 + Marketplace 1–8", keyin qolganini). Hammasini bir yo'la so'rash sifatni tushiradi.
5. Checkout/to'lov qismlari feature flag orqasida **o'chiq** keladi — sinab ko'rib keyin yoqing.
