# Ciradeep US — Portfolio

Interactive developer portfolio built with **React 19 + TypeScript + Vite**, **Framer Motion** (page transitions and UI motion), **Three.js / React Three Fiber / Drei** (3D hero scene) and **tsParticles** (interactive background). Styling is Tailwind CSS v4 with a monochrome design system (black, white and greys only) defined as tokens and shared classes (`surface`, `btn-primary`, `btn-outline`, `icon-tile`, `chip`) in `src/index.css`. Deployed to GitHub Pages by `.github/workflows/deploy.yml`.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
npm run lint
```

## Structure

```
src/
  App.tsx                 shell: router, AnimatePresence, backgrounds, lazy pages
  animations/variants.ts  shared easings, reveal variants, one transition per page
  lib/                    hash router, hooks (media queries, idle mount), GitHub API
  data/                   ALL content lives here (single source of truth)
  components/             Navbar, Footer, GradientBackground, ParticleBackground,
                          ThreeDScene, PageTransition, AnimatedText, TiltCard,
                          ProjectCard, SocialLinks, ui/
  pages/                  Home, About, Skills, Projects (+ ProjectDetail),
                          CodingProfiles, Achievements, Articles, Resume, Contact
```

Pages use hash URLs (`#/projects/lantra`) so deep links work on GitHub Pages without server rewrites.

## Editing content

| What | File |
| --- | --- |
| Name, intro, email, education, internship | `src/data/personalInfo.ts` |
| Projects (+ live demo links via `liveUrl`) | `src/data/projects.ts` |
| Skills and hero 3D tokens | `src/data/skills.ts` |
| Achievements / certifications (dates, verify URLs) | `src/data/achievements.ts` |
| Social and coding-profile links | `src/data/socialLinks.ts` |
| Articles | `src/data/articles.ts` |
| Resume PDF | `public/Ciradeep_US_Resume.pdf` |

### Placeholders to fill in
- **LeetCode / HackerRank URLs**: set `url` in `src/data/socialLinks.ts`. Until then the profile buttons and icons stay hidden; the stats shown come from the resume.
- **Articles**: `ARTICLES` is empty, so the Articles page shows labelled "Coming soon" placeholders. Add entries to show real articles.
- **Achievement dates / certificate links**: optional `date` and `url` fields in `src/data/achievements.ts`.

## Contact form

The form posts to **Web3Forms** using the public access key in `personalInfo.ts` (`web3formsKey`). Messages go to the email registered with that key.
- If the key is cleared, it falls back to **FormSubmit** (`formsubmit.co/ajax/<email>`). The first submission sends an activation email that must be confirmed once.
- If sending fails for any reason, the user gets a pre-filled `mailto:` button so the message can still be sent.
- Spam protection: a hidden honeypot field (`botcheck`) plus a minimum fill time.

## Performance notes
- Every page is code-split and prefetched when the browser is idle.
- The 3D scene (three.js) is a separate lazy chunk mounted after first paint. It renders only while visible and uses fewer objects and a lower pixel ratio on touch devices.
- Particles are lazy-loaded, reduced on mobile, and disabled for `prefers-reduced-motion`. With reduced motion on, the 3D scene renders statically and Framer Motion skips transforms.
