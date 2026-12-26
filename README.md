# Portfolio website

Next.js, TypeScript and plain CSS. Every page is pre-built, so it loads fast. The only server code is the contact form.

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
| CV | Replace `public/Effiong-Victory-Edikan-CV.pdf`. Keep the same file name. |
| Images | `public/work` and `public/certificates` |

The number of projects is also written in words in `app/page.tsx` and `app/projects/page.tsx`.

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
