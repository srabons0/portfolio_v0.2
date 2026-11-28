# Sadman Sakid, Portfolio

Next.js (App Router), TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Lenis.

## Run
```bash
npm install
npm run dev        # http://localhost:3000
npm run lint && npx tsc --noEmit && npm run build && npm start
```

## Edit content
Everything lives in `lib/data.ts`: projects (live and concept), skills, timeline, process, connect cards. The resume is `public/resume.pdf` and the portrait is `public/images/portrait.webp` (transparent cutout).

## Placeholders to fill (search for TODO)
- `lib/data.ts` `socials.whatsapp`: digits with country code, no `+` (Bangladesh is 880, e.g. `8801XXXXXXXXX`). Empty shows a disabled "Coming soon" card.
- `lib/data.ts` `socials.facebook`: full profile URL. Empty shows a disabled "Coming soon" card.
- `lib/data.ts` `connectCards[].response`: the "usually replies" lines are placeholders. Edit them to match reality.
- `lib/data.ts` `name` and `app/layout.tsx` title: confirm "Sadman Sakid" or "Sadman Sakid Srabon".
- `lib/data.ts` timeline: add `date` to the Independent Developer entry (it is shown without a date for now).
- Project images: every cover in `public/images/projects/*.svg` is placeholder artwork. Replace `everyday-wears.svg` and `epiqura.svg` with real screenshots (update `cover` in `lib/data.ts` if the file name or type changes). The three concept projects can keep their artwork.
- `components/Contact.tsx`: the form uses `mailto:`. Replace with a real endpoint (Formspree, Resend, API route) for in-page sending.
- Open Graph: add a 1200x630 `public/og.png` and point `app/layout.tsx` at it.

## Structure
`components/Intro.tsx` (orchestrator, scroll lock, reveal) -> `IntroGate.tsx` -> `EnterLoader.tsx` (real preload of fonts and the hero image, 2 s minimum) and `ParticleLayer.tsx` (a few subtle dots). `Projects.tsx` + `ProjectPanel.tsx` (hover preview, detail dialog), `Connect.tsx`, `Process.tsx`, `Navbar.tsx` (mobile menu). Shared easing and durations are in `lib/gsap.ts`; scroll locking is in `lib/scrollLock.ts`.

## Deploy
Vercel: import the repo. Netlify: import the repo (Next.js is auto-detected).
