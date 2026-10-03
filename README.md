# Milk Management website

A responsive Next.js marketing site for the Milk Management Android app. The site uses the App Router and builds as static files in `out/`; it does not require a Next.js server at runtime.

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Build and preview

```bash
npm run build
npm run start
```

`next build` uses `output: "export"` and writes the static website to `out/`. `npm run start` serves that folder locally at <http://127.0.0.1:3000> for preview. The deployed website itself is static and does not need Node.js.

## Update the website

- Edit product settings, app availability, WhatsApp number, endpoint, and release details in `config/app.ts`.
- Edit the feature list and “Coming soon” states in `config/features.ts`.
- Add a blog article as a Markdown file in `content/blog/`. Include `title`, `slug`, `date` (`YYYY-MM-DD`), `excerpt`, `tags`, `cover`, and `author` in its frontmatter. Blog pages, metadata, and sitemap entries are generated at build time.
- Set `siteUrl` in `config/app.ts` to the public production origin before deployment. Canonical URLs, QR links, sitemap, robots, and article sharing use this value.
- Configure `formEndpoint` with an HTTPS form endpoint that accepts browser form submissions before inviting people to submit early-access requests. The form deliberately reports that it is not connected while this value is empty.

## Release an Android APK

1. Build and test a release APK, then sign it with the same release keystore used for every prior release. Back up that keystore securely; changing it prevents existing installations from updating in place.
2. Upload the signed APK to GitHub Releases or Cloudflare R2 (recommended for large files), or place it at `public/downloads/milk-management.apk` and configure the host’s download headers.
3. Update `apkAvailable`, `apkUrl`, `version`, `releaseDate` (DD-MM-YYYY), `fileSize`, `sha256`, and `releaseNotes` in `config/app.ts`, then rebuild and deploy the site.

For a local `public/downloads/` APK, the included `public/_headers` sets the Android APK content type and attachment disposition on Netlify and Cloudflare Pages. Other hosts need equivalent host-level configuration (for example `vercel.json` on Vercel). Static-export builds do not apply `next.config` response headers. GitHub Releases or Cloudflare R2 avoids static-host file-size limits and lets you replace a release without rebuilding the website.

## Deploy

Build with `npm run build` and publish the generated `out/` directory on Vercel, Cloudflare Pages, Netlify, or another static host. Configure the platform to use `out/` as its publish directory.

`siteUrl` is set to the current Vercel production URL. If you add a custom domain or deploy under a different project URL, update it before rebuilding so canonical URLs, QR codes, social links, and sitemap entries point to the live site.

The initial Vercel deployment was uploaded as a static export. GitHub pushes do not trigger a new Vercel deployment until the private repository is connected in the Vercel project’s Git settings. The GitHub account that owns the repository must be authorized for the Vercel integration.
