# The Puschendorf Family in Central America

A static family-history website (plain HTML + CSS, no build step), in three languages:
`index.html` (English), `es.html` (Español), `de.html` (Deutsch). Any change must be made in all three.

The family tree is drawn as an SVG (generated); the same tree is kept as a plain nested list inside
"Show the tree as a list" (search for `FAMILY TREE`). Ask Claude to redraw the SVG when the tree changes.

## Version and date
The footer of each page shows `Version X.Y · Last updated ...`. Bump it in all three pages on every update
(current: 2.0, 21 December 2026).

## Feedback form (Formspree)
The "Write to us" form posts to `https://formspree.io/f/YOUR_FORM_ID`. Until the placeholder is replaced the
Send button stays switched off. Sign up at formspree.io, create a form, and replace `YOUR_FORM_ID` with the
form ID in index.html, es.html and de.html. Your email address never appears on the site.

## Video
`video/home-movie-germany.mp4` (silent copy, about 7 MB; the original's music track was removed) with
captions in `video/*.vtt` (en/es/de). Keep every file under 100 MB for GitHub.
Analytics: `analytics.js` loads Google Tag Manager (container `GTM-PB6XLHJN`) only after a visitor
clicks Accept on the cookie notice. GTM by itself records nothing: in tagmanager.google.com, add a
"Google tag" with your GA4 measurement ID (`G-...`) firing on "All Pages", then click Submit / Publish.

## Adding family photos
Put photos in `images/family/`. Each page has ready-made photo slots marked `PHOTO SLOT`
(one in "The family", one in "Businesses" for Auto Mercantil). Remove the comment markers
around the `<figure>`, set the file name, alt text and caption, and do the same in all three pages.

## Publish on GitHub Pages

**Option A: your personal site (username.github.io)**
1. Create a repository named `YOUR-USERNAME.github.io` on GitHub (skip if you have one).
2. Upload `index.html`, `es.html`, `de.html`, `style.css`, `analytics.js` and the `images` folder to the root of that repository ("Add file" > "Upload files").
3. The site appears at `https://YOUR-USERNAME.github.io/` within a minute or two.

If that repository already has a home page, put these files in a folder instead,
e.g. `puschendorf/`, and the page will be at `https://YOUR-USERNAME.github.io/puschendorf/`.

**Option B: a separate project repository**
1. Create a repository, e.g. `puschendorf-history`, and upload `index.html`, `es.html`, `de.html`, `style.css`, `analytics.js` and the `images` folder.
2. In the repo, open Settings > Pages. Under "Build and deployment", choose
   "Deploy from a branch", branch `main`, folder `/ (root)`, and Save.
3. The site appears at `https://YOUR-USERNAME.github.io/puschendorf-history/`.
