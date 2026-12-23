# drdonoso.com

Personal portfolio of **David Rodríguez Donoso** — Cloud & DevOps Consultant at Microsoft, based in Barcelona.

Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), deployed as a fully static site.

## Getting started

```bash
npm install
npm run dev      # http://localhost:4321
```

| Command | Action |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Build the static site to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run refresh-previews` | Refresh the local project screenshots from GitHub for review |

## Editing the content

Almost everything lives in a single file: **`src/config.ts`**.

| Field | What it controls |
|---|---|
| `name`, `title`, `company` | The hero heading and page `<title>` |
| `handle`, `city`, `intro`, `photoAlt`, `photoCaption` | The wordmark, location, introduction and portrait |
| `accentColor`, `accentTextColor`, `dark` | Decorative and text/button accents for both themes |
| `social` | Email, LinkedIn and GitHub in Contact; other profiles in the footer or Certifications |
| `aboutMe`, `skills`, `languages` | Bio, skills grouped by specialism, and language proficiency |
| `projects` | Ordered projects with independent `link` (GitHub) and optional `demo` and `demoNote` |
| `experience`, `education` | Roles grouped by employer and degrees grouped by school |
| `certifications`, `certificationsUrl` | Credential list and link to the Credly profile |

### Featuring a project or refreshing its preview

Keep the two `featured: true` entries first. They share a row on larger
screens and appear above the other projects on phones. Each project is
rendered once.

Each project's `preview` is the filename stem of a cropped thumbnail and a
full screenshot in `public/projects/` (e.g. `timelife.webp` and
`timelife-full.webp`). Only the thumbnail loads with the page. Selecting it
opens the full screenshot in a new tab.

After updating the public **demo screenshots** on the projects' `main`
branches, run `npm run refresh-previews`. This downloads the PNGs listed in
`scripts/refresh-previews.mjs`, checks their dimensions and generates both
WebPs. It does not take screenshots of the running apps, run on build or
publish changes. A failed download or size check leaves the current files intact.

Review the crops in `npm run dev` before committing. If a layout changes,
adjust `size` and `crop` in the script and `previewAlt` in `src/config.ts`.
Use 4:3 crops for featured projects and 640:300 for the other cards. Check
the full images too: they must contain only public, non-sensitive sample data.

### Adding a social network

Add the key to `social` in `src/config.ts`. Supported keys are defined in
`src/socialIcons.ts` — anything not listed there is skipped silently.

```ts
social: {
  github: "https://github.com/DrDonoso",
  bluesky: "https://bsky.app/profile/...",  // needs an icon in socialIcons.ts
}
```

## Project structure

```
src/
├── components/
│   ├── Header.astro          Sticky nav, mobile menu and theme switch
│   ├── Hero.astro            Landing section
│   ├── About.astro           Bio, skills, languages
│   ├── Projects.astro        Featured projects and gallery
│   ├── Experience.astro      Work timeline
│   ├── Education.astro       Schools and degrees
│   ├── Certifications.astro  Credentials and verification
│   ├── Contact.astro         Email, copy action and professional profiles
│   ├── Footer.astro          Other profiles and back to top
│   ├── Fonts.astro           Self-hosted IBM Plex and font preloads
│   └── SocialLinks.astro     Shared social icon row
├── config.ts                 ← all the content
├── socialIcons.ts            Brand icon paths
├── layouts/Page.astro        Shared shell, fonts and initial theme
├── pages/index.astro         Portfolio content and metadata
└── styles/global.css
```

## Credits

Project screenshots from [Timelife](https://github.com/DrDonoso/timelife),
[DiskSprawl](https://github.com/DrDonoso/disksprawl),
[Finlytics](https://github.com/DrDonoso/Finlytics) and
[Juntia](https://github.com/DrDonoso/juntia) (Copyright (c) 2026 DrDonoso,
[MIT](LICENSE.md)), and the Windows Terminal settings capture from
[PowerShell Terminal](https://github.com/DrDonoso/PowershellTerminal).

Based on the [devportfolio](https://github.com/RyanFitzgerald/devportfolio)
template by Ryan Fitzgerald (MIT), with a shared social-links component,
certifications and languages sections, location fields on experience entries
and a split accent-colour token for accessibility.

Brand icons from [Simple Icons](https://simpleicons.org) (CC0-1.0) and
[Bootstrap Icons](https://icons.getbootstrap.com) (MIT).

Typeset in [IBM Plex](https://github.com/IBM/plex) Mono and Sans (SIL Open
Font License 1.1), self-hosted through [Fontsource](https://fontsource.org).

## License

MIT — see [LICENSE.md](LICENSE.md).
