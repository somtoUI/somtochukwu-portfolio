# Somtochukwu Samuel Ojukwu: portfolio

Next.js (App Router), TypeScript and Tailwind CSS. No backend or database.

## Run it on your computer

1. Install Node.js 20.9 or newer (the LTS version from nodejs.org).
2. Open a terminal in this folder.
3. Run `npm install`, then `npm run dev`.
4. Open http://localhost:3000.

Before publishing, `npm run build` should finish without errors.

## Update your content

| To change | Edit |
| --- | --- |
| Name, introduction, About text | `content/profile.ts` |
| Email, phone, LinkedIn, other links | `content/profile.ts` |
| Projects, prototype links, case-study text | `content/projects.ts` |
| Experience, volunteering, skills | `content/experience.ts` |
| Show or hide "to be added" notes | `content/settings.ts` |
| CV | replace `public/cv/Somtochukwu-Ojukwu-CV.pdf` (same file name) |
| Project images | `public/images/projects/<project>/` |
| Colours and fonts | `app/globals.css` |

The colours of the hero illustration and social preview image are set in
`components/Fidelity.tsx` and `app/opengraph-image.tsx`.

### Images

Project folders are `futaid`, `yumrush`, `airbills` and `fitness-app`.

- `cover.png` (or `.jpg`, `.webp`): landscape 4:3, about 2400 x 1800. It is cropped
  to 2:1 at the top of the case study on wider screens, so keep the subject centred.
- `screen-1.png` to `screen-6.png`: phone screens, shown uncropped.

Restart `npm run dev` after adding images.

## Before you share the site

- [ ] Replace the placeholder CV.
- [ ] Add contact details. A phone number on a public site can be collected by spammers.
- [ ] Add cover images, screens and prototype links.
- [ ] Write the case-study sections. Start with FUTAID.
- [ ] Add dates, volunteering and fuller role descriptions.
- [ ] Check the About text and introduction sound like you.
- [ ] FUTAID was commissioned: confirm the client allows you to show it.
- [ ] Airbills: say which competition it was, and do not present it as official work for the company.
- [ ] Set `showPlaceholders: false` in `content/settings.ts`.

## Put it on GitHub

1. Create an empty repository on github.com (no README).
2. In this folder:

```bash
git init
git add .
git commit -m "Portfolio site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

## Deploy on Vercel

1. Sign in at vercel.com with GitHub and choose the free Hobby plan.
2. Select **Add New > Project** and import the repository.
3. Keep the detected Next.js settings and select **Deploy**.

Each later `git push` redeploys the site. The Hobby plan is for personal,
non-commercial use; check Vercel's current terms if that changes.

If you add a custom domain, add an environment variable in Vercel called
`NEXT_PUBLIC_SITE_URL` (for example `https://yourdomain.com`) and redeploy.

## Folders

```
app/          pages, SEO files, global styles
components/   reusable interface pieces
content/      everything you are likely to edit
lib/          small helpers
public/       CV and images
```

## FUTAID case-study image galleries

The FUTAID case study now supports separate, automatically populated galleries for its information architecture, early paper wireframes, and final UI screens. You are no longer limited to three or six images.

Add the exported images to `public/images/projects/futaid/` using these names:

- Information architecture: `ia-1.png`, `ia-2.png`, `ia-3.png`, and so on.
- Seven arranged paper wireframes: `wireframe-1.png` through `wireframe-7.png`.
- Final mobile UI: `screen-1.png`, `screen-2.png`, `screen-3.png`, and so on. Add as many as needed.

JPG, JPEG, PNG and WEBP are supported. Keep the number sequence continuous and use the same prefix. The page detects all numbered images automatically and displays them in the relevant gallery. Images open at full size when selected.
