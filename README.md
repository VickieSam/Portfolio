# Portfolio website

Next.js, TypeScript and plain CSS, with Three.js for the 3D scenes. Every page is pre-built, so it loads fast. The only server code is the contact form.

## Update the content

Edit a file on GitHub (open it, press the pencil icon, then "Commit changes"). Vercel publishes the change in about a minute.

| To change | Edit |
|---|---|
| A project | `content/projects/*.md` |
| Add a project | Copy a file in `content/projects`, rename it (for example `10-new-project.md`), and change the details at the top. It appears in the list, the filters and the sitemap automatically. |
| Experience and education | `content/experience.ts` |
| Certifications | `content/certifications.ts`. Add `date`, `verify` and `image` when you have them. |
| Expertise, workflow, tools | `content/expertise.ts` |
| Introduction, phone, LinkedIn, key figures | `content/site.ts` |
| PMO page and simulation | `content/pmo.ts` and `content/simulation.md` |
| CV | It is shown as page images so it can be read but not downloaded. Export each page as `public/view/cv-1.webp` and `cv-2.webp` (1700 pixels wide). The links on top of the page are in `content/cv.ts`. |
| Images | `public/work` and `public/certificates` |

The number of projects is also written in words in `app/page.tsx` and `app/projects/page.tsx`.

## Design

- Colours: the first block in `app/globals.css`. Pages and 3D scenes follow it. The icon (`app/icon.svg`) and social image (`app/opengraph-image.tsx`) have their own copies.
- Project colours and cover notes: `content/covers.ts`. The artwork is drawn in `components/cover.tsx`, and each cover counts something true about its project. A new project gets a plain cover until you add one.
- Which projects each capability links to, and what each tool is used for: `content/expertise.ts`.
- 3D scenes: `lib/scenes`. `threads` is the hero, `story` the four-step scroll scene, `models` the nine project objects, `flow` the workflow. Each has a flat version for devices without 3D.
- Labels on the project objects: `parts` in `content/covers.ts`.
- Scroll effects, counters and the back-to-top ring: `components/motion.tsx`. The hero threads: `components/threads.tsx`. Both respect the visitor's reduced-motion setting.
- The previous design is kept on the `previous-design` branch.

## Settings (Vercel, Settings, Environment Variables)

| Name | Purpose |
|---|---|
| `NEXT_PUBLIC_CONTACT_EMAIL` | Email address shown on the site |
| `CONTACT_TO` | Where contact form messages are delivered |
| `RESEND_API_KEY` | Key from resend.com that sends the messages |
| `CONTACT_FROM` | Optional verified sender, once you own a domain |
| `NEXT_PUBLIC_SITE_URL` | Optional custom domain |

Redeploy after changing a setting. Until you verify a domain, Resend only delivers to the address of your own Resend account, so sign up there with the address in `CONTACT_TO`.

## Custom domain

In Vercel, open the project, then Settings, Domains. Add the domain and copy the DNS records it shows to your registrar. Then set `NEXT_PUBLIC_SITE_URL`.

## Run it on a computer

```
npm install
npm run dev
```

`npm run build` then `npm run qa` runs the full test suite (needs Chrome).

## HSE portfolio

- Page text, competency levels and placements: `content/hse.ts`.
- Training documents: one file each in `content/hse`. Add a file and it gets its own page and appears in the list. Keep every one labelled as a training exercise.
- The risk matrix reads its figures from the register in `content/hse/01-hira-oil-gas-facility.md`.
- Certificates are in `content/certifications.ts`. Those with `id: "hse"` or `id: "health"` also show on the HSE page.
