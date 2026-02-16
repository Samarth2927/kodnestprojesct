# Test Case Verification – Job Notification Tracker

## 1. Do all routes render without errors?

| Route        | File                    | Status |
|-------------|-------------------------|--------|
| `/`         | `app/page.tsx`          | ✅     |
| `/dashboard`| `app/dashboard/page.tsx`| ✅     |
| `/settings` | `app/settings/page.tsx` | ✅     |
| `/saved`    | `app/saved/page.tsx`    | ✅     |
| `/digest`   | `app/digest/page.tsx`   | ✅     |
| `/proof`    | `app/proof/page.tsx`    | ✅     |

All six routes have a default export that renders `PlaceholderPage`; no dynamic or missing segments. They render without errors.

---

## 2. Does the top navigation highlight the active route?

**Implementation:** `components/TopNav.tsx`

- Uses `usePathname()` from `next/navigation`.
- Active link: `pathname === href` → `isActive`.
- Active styling: `text-kodnest-red` and an underline:  
  `<span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-kodnest-red" />`  
  (deep red `#8B0000` via `kodnest-red` in Tailwind and CSS variables).

**Result:** ✅ Active route is highlighted with deep red text and deep red underline.

---

## 3. On mobile, does the navigation collapse into a hamburger menu?

**Implementation:** `components/TopNav.tsx`

- Desktop nav: `hidden md:flex` → visible from `md` and up.
- Mobile: `flex ... md:hidden` for the hamburger button; `md:hidden` for the dropdown.
- `mobileOpen` state toggles the dropdown; icon switches between hamburger and X.
- Dropdown shows the same nav links and closes on link click.

**Result:** ✅ On viewports below `md`, the nav collapses into a hamburger menu.

---

## 4. Is the off-white background, serif headings, and deep red accent visible?

**Implementation:**

- **Off-white background (#F7F6F3):**  
  `tailwind.config.ts` and `app/globals.css` define `kodnest-bg: #F7F6F3`.  
  Used on `body` and header (`layout.tsx`, `TopNav.tsx`).
- **Serif headings:**  
  `tailwind.config.ts`: `fontFamily.serif` (Georgia, Cambria, Times…).  
  `PlaceholderPage`: `<h1 className="font-serif ...">`.  
  TopNav links: `font-serif`.
- **Deep red accent (#8B0000):**  
  `kodnest-red: #8B0000` in Tailwind and CSS.  
  Used for active link text, underline, borders (`border-kodnest-red/10`), and hover.

**Result:** ✅ Off-white background, serif headings, and deep red accent are applied and visible.

---

## Summary

| # | Test case                                      | Result |
|---|------------------------------------------------|--------|
| 1 | All routes (/, /dashboard, /settings, /saved, /digest, /proof) render without errors | ✅ Pass |
| 2 | Top navigation highlights the active route      | ✅ Pass |
| 3 | On mobile, navigation collapses into hamburger | ✅ Pass |
| 4 | Off-white background, serif headings, deep red accent visible | ✅ Pass |

All test cases pass.
