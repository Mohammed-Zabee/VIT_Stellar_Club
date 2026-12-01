# Improvements to Celestial Dive 5.0

This document describes the improvements made to the original Celestial Dive site, with before-and-after screenshots. The event's identity (name, visual style, copy and structure) is unchanged. Existing content is kept, and the changes build on it.

## Source project attribution

> **TODO: fill in before submitting.** Name of the source project, its author or organisation, and a link to the original repository or site.
>
> Example: *Original project: Celestial Dive by VIT Stellar, https://github.com/...*

---

## 1. Larger, more readable text

| Before | After |
|--------|-------|
| ![Before: hero bar](screenshots/before-hero-bar.png) | ![After: hero bar](screenshots/after-hero-bar.png) |
| ![Before: sky map](screenshots/before-sky-map.png) | ![After: sky map](screenshots/after-sky-map-orion.png) |

**What changed:** Much of the supporting text was 6–10px, which is hard to read. Sizes were raised across the site (CSS only, in `src/styles/global.css`):

- Small labels and captions: 6–8px → 9–11px
- Star names on the sky map: 7px → 11px
- Helper text, notes and disclaimers: 10–11px → 13–15px
- Body text beside the sky map: 13–14px → 16–17px
- Section headings: up to 82px → up to 96px

The tablet and phone breakpoints were raised too, because several sizes there were as small as 6px.

**Why it helps visitors:** Many visitors open the site on a phone or outdoors in low light. The hint text, labels and notes now read comfortably without zooming, including for people with low vision.

**How it was verified:** The same sections were captured before and after at a desktop width and compared side by side (screenshots above).

### Numeral fix

The edition tabs used the serif font's default old-style numerals, which made "1" look like a capital "I" ("I.O", "OI"). Edition 1 now uses lining numerals (`font-variant-numeric: lining-nums`), so it reads as a normal "1". The change is in `src/features/Legacy.tsx` and `src/styles/global.css`.

---

## 2. Choose between three constellations

| Before | After: Orion | After: Cassiopeia | After: Ursa Major |
|--------|--------------|-------------------|-------------------|
| ![Before](screenshots/before-sky-map.png) | ![Orion](screenshots/after-sky-map-orion.png) | ![Cassiopeia](screenshots/after-sky-map-cassiopeia.png) | ![Ursa Major](screenshots/after-sky-map-ursa-major.png) |

**What changed:** The sky guide only showed Orion. A switcher now lets visitors choose Orion, Cassiopeia or Ursa Major, and each one has its own star map, its own stars to explore, and its own plate number (001 to 003). The helper text now reads "Choose a constellation, then tap a star to explore."

**Why it helps visitors:** There is more to discover in the section, and Cassiopeia and Ursa Major (the Big Dipper) are easy to find in the real sky, which fits the event's stargazing theme.

**How it was verified:** Each of the three constellations was opened and checked (screenshots above).

---

## 3. Copy-email button

| Before | After |
|--------|-------|
| ![Before](screenshots/before-footer-contact.png) | ![After](screenshots/after-footer-contact.png) |

**What changed:** A "Copy email" button now sits beside the contact address `astronomy@vit.ac.in`.

**Why it helps visitors:** Not everyone has a mail app set up, so the mailto link does not always work. One click copies the address so it can be pasted anywhere.

**How it was verified:** The button was clicked and the copied address pasted elsewhere. *(Edit this line to match what you actually did.)*

---

## 4. Clear registration details

| Before | After |
|--------|-------|
| ![Before](screenshots/before-about-glance.png) | ![After](screenshots/after-registration.png) |

**What changed:** The "Your night, at a glance" panel said "To be announced" and "Registration opens soon". There is now a registration card with the date (September 18 and 19), time (9:00 PM to 6:00 AM IST), venue (K.C. Lawn, VIT Vellore Campus), a live status, and a "Register now" button. The hero bar status was also updated to "Registrations are now open!!!".

**Why it helps visitors:** The key questions (when, where, how do I sign up) are answered in one place, with a clear call to action.

**How it was verified:** The details were compared against the event announcement, and the "Register now" button was clicked. *(Edit this line to match what you actually did.)*

---

## 5. Real event photos in the gallery

| Before | After |
|--------|-------|
| ![Before](screenshots/before-gallery.png) | ![After](screenshots/after-gallery.png) |

**What changed:** The gallery showed illustrated placeholders and the note "The photo archive is coming together". It now shows real photographs from past editions, with captions, a link arrow on each card, and an "All editions" filter button.

**Why it helps visitors:** Real photos show newcomers what the evening is actually like, which is more convincing than illustrations.

**How it was verified:** The section was compared before and after (screenshots above).

---

## Remaining limitations

- Star name labels on the sky map use fixed pixel offsets, so some labels (for example Mintaka and Alnitak in Orion) sit on top of connecting lines.
- Lining numerals depend on the font file including them. If a browser falls back to another font, the "1" may look different.
- The hero bar and ticker strip are tight on very small phones after the size increase.
- Event photos are cropped by the card layout, so the sponsor logo in the corner is partly cut off.
- The photos have no alt text beyond their captions, so screen-reader users get little detail.
- Before/after screenshots were taken at one desktop width. Phone and tablet layouts were not captured here.
