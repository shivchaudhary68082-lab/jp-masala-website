# JP Masala — Project Rules & Engineering Guidelines

This document records the non-negotiable rules for building and maintaining the official website for **JP Masala**, a pure Indian spices brand located on NH58 (Palanpur-Ambaji Highway) in Jalotra, Banaskantha, Gujarat, India.

## 1. Mobile-First Priority
- Design and verify for **360px Android mobile screens first**, then scale cleanly to **768px tablet** and **1440px desktop**.
- Avoid horizontal overflow at all breakpoints.
- Ensure interactive touch targets are at least 44px tall on mobile.

## 2. Strict Brand Identity
- The brand name is strictly **`JP Masala`**. Never add `"Center"` or `"Number 1"`.
- We sell **pure Indian spices only**. Never mention, imply, or add dry fruits.
- Location reference: **NH58 (Palanpur-Ambaji Highway), Jalotra, Banaskantha, Gujarat, India**.

## 3. Zero Invented Facts
- **NEVER invent** products, prices, pack weights, awards, founding years, customer reviews, certifications, health claims, phone numbers, WhatsApp numbers, email addresses, or FSSAI numbers.
- Wherever real business data has not yet been provided, render an explicit **`[PLACEHOLDER]`** marker so it can be replaced safely later.

## 4. Architecture & Data Separation
- Tech stack: React, TypeScript, Tailwind CSS, `gsap`, `@gsap/react`, `lucide-react`, and `react-router-dom`.
- Keep the build **compatible with static Firebase Hosting**. Do **not** use Next.js APIs (no `next/font`, no `next/image`, no Next App Router, no Server Components).
- Keep all product, recipe, and site configuration data cleanly separated inside `src/data/` files — never hardcode catalog or recipe data inside page components.

## 5. Brand Design System
Use the official JP Masala color palette and typography pairing:
- **Brand Dark**: `#241712`
- **Brand Red**: `#a62e24`
- **Brand Gold**: `#d7a638`
- **Brand Cream**: `#f3ebdd`
- **Brand Green**: `#263d2c`
- **Display Serif**: `Playfair Display` (editorial headings)
- **Body Sans-Serif**: `Plus Jakarta Sans` (UI and readable prose)

Maintain generous spacing, WCAG AA contrast or stronger (use `#241712` text on `#d7a638` gold backgrounds), and zero visual clutter.

## 6. Motion & Accessibility
- Respect `prefers-reduced-motion` across all CSS transitions and GSAP animations (always guard GSAP animations with `gsap.matchMedia()`).
- Provide full keyboard accessibility on every interactive element, including a skip-to-content link, semantic landmarks, proper ARIA states on mobile menus, and clearly visible `focus-visible` outlines.
- Animate compositor-only properties (`transform`, `opacity`) where motion is applied.

## 7. Quality & Verification
- After every task, verify there are **zero TypeScript or production build errors**. Fix any issue immediately.
- Briefly report which files were created or changed at the end of each task.
