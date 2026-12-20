# The Puschendorf Family in Central America

A static family-history website (plain HTML + CSS, no build step), in three languages:
`index.html` (English), `es.html` (Español), `de.html` (Deutsch). Any change must be made in all three.

The family tree is a plain nested list in each page (search for `FAMILY TREE`).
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
