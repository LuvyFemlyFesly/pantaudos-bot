# DESIGN.md — PantauDos (S1 Sistem Informasi 2025 C UNESA)

Reading this as: academic class schedule & negotiation web app for S1 Sistem Informasi 2025 C UNESA (Dosen, PJ Kelas, and Mahasiswa), in a crisp institutional utility style, dial `ENERGY 1 / RHYTHM 2 / MOTION 2`.

## 1. Visual Identity & Dials

- **ENERGY 1 (Calm):** Academic utility tool used daily in classrooms and on mobile. Clean hierarchy without decorative glows or pulsing alarm badges.
- **RHYTHM 2 (Consistent with breaks):** Structured dashboard shell with a dark navy sidebar (`#111622`) anchoring a light neutral workspace (`#F5F7FA`) and white content surfaces (`#FFFFFF`).
- **MOTION 2 (Purposeful micro-interactions & transitions):**
  - Filter/view switch transitions & staggered day-card reveals (180ms) so users immediately perceive schedule updates.
  - Skeleton shimmer during initial Supabase fetch to preserve layout stability before data arrives.
  - Tactile button press (`scale(0.97)`) and one-shot checkmark/quorum pop to confirm user actions.
  - Smooth `x-collapse` toggle on Papan Pengumuman to save vertical space on mobile.
  - Contextual inline SVG illustration ("mahasiswa lagi nugas") on Login and Tugas Mandiri empty state, paired with an accessible Pause/Play control (WCAG 2.2.2 / R-39).
  - All non-essential motion is wrapped in `@media (prefers-reduced-motion: no-preference)` and disabled under `prefers-reduced-motion: reduce`.

## 2. Color Palette (WCAG AA Verified >= 4.5:1)

- **Core Surfaces:**
  - Sidebar / Dark Header: `#111622` (`brand-navy`)
  - Page Canvas: `#F5F7FA`
  - Card / Panel Surface: `#FFFFFF`
  - Borders: `#E2E8F0` (`slate-200`) / `#CBD5E1` (`slate-300`)
- **Text Hierarchy:**
  - Primary on Light: `#0F172A` (`slate-900`) / `#1E293B` (`slate-800`)
  - Secondary on Light: `#475569` (`slate-600`, **7.58:1** on white, **7.06:1** on `#F5F7FA`) — never use `slate-400` or `slate-500` on `#F5F7FA`.
  - Primary on Navy: `#FFFFFF` / `#F8FAFC`
  - Secondary on Navy: `#CBD5E1` (`slate-300`, **12.18:1**) / `#94A3B8` (`slate-400`, **7.05:1**) — never use `slate-500` on navy.
- **Primary Accent:**
  - Royal Blue: `#2563EB` (`brand-royal`, hover `#1D4ED8`) — white text contrast **5.17:1**.
- **Semantic Accents (with white text >= 4.5:1):**
  - Success / Present / Online: `#047857` (`emerald-700`, **5.48:1**)
  - Danger / Reject / Logout: `#DC2626` (`red-600`, **4.83:1**)
  - Task / Async: `#6D28D9` (`purple-700`, **7.10:1**)
  - Warning Surface: `#78350F` (`amber-900`) on `#FFFBEB` (`amber-50`, **8.75:1**)

## 3. Typography & Radius Hierarchy

- **Typeface:** `Plus Jakarta Sans` for crisp Indonesian UI legibility and numeric alignment in timetables.
- **Minimum readable label size:** `12px` (`text-xs`) for body/meta/table text and `11px` (`text-[11px]`) only for compact status badges. Avoid `text-[9px]` and wide `tracking-widest` uppercase labels.
- **Border Radius:**
  - `rounded-xl` (12px): Primary containers, cards, modals.
  - `rounded-lg` (8px): Buttons, inputs, selects, nested info panels.
  - `rounded-md` (6px): Status badges and inline tags.
  - `rounded-full`: Avatars, status dots, segmented view toggle.

## 4. Accessibility & Mobile Ergonomics

- Minimum **44×44 px** tap targets on mobile navigation, close buttons, and primary interactive controls.
- Full keyboard navigation (`Tab`, `Shift+Tab`, `Enter`/`Space`, `Escape` to close modals/drawers/dropdowns) with high-contrast `:focus-visible` outlines.
- `cursor: pointer` applied globally to enabled interactive controls; `cursor: not-allowed` for disabled controls.
- Use `100dvh` (`h-dvh`) to prevent mobile browser address bars from clipping the top navigation bar.
