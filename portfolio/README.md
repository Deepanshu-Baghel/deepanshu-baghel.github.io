# Deepanshu Baghel — Cinematic Portfolio

React + Vite (JavaScript), GSAP (ScrollTrigger, CustomEase), Three.js via React Three Fiber + drei, Lenis.

```
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Things to fill in

| What | Where |
|---|---|
| Resume PDF | `public/resume/Deepanshu_Baghel_Resume.pdf` — replace this file to update the download |
| Portrait photo | `src/assets/deepanshu-portrait.webp` (set in `PROFILE.photo`) |
| LinkedIn / GitHub / LeetCode URLs | `CONTACT.socials` in `src/data/content.js` |
| Contact form delivery | FormSubmit forwards to the public contact email in `src/data/content.js`. Submit once from the live site, then confirm the activation email. Set `VITE_CONTACT_ENDPOINT` in `.env` to use another JSON endpoint. |

## Structure

One continuous page: Home → Skills → Journey → Projects → Contact → Footer, with anchors
`#home #skills #journey #projects #contact` (old `/skills`-style URLs redirect to the anchor).

- `src/data/content.js` — all resume copy
- `src/components/SectionNav.jsx` — click-to-scroll, scroll-spy (active nav), deep links
- `src/hooks/useIntro.js` — `useReveal` (scroll-triggered, play-once intros) and `useInView`
- `src/components/Shatter.jsx` — lightweight fragment reveal for the portrait and project visuals
- `src/three/` — WebGL scenes, each created only when it nears the viewport and paused off-screen
- `src/pages/` — the five sections
