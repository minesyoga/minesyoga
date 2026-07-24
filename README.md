# Mine's Yoga website

A lightweight static website. No build command or framework is required.

## Before publishing

1. Open `contact.html`.
2. Replace every instance of `REPLACE-WITH-YOUR-EMAIL` with your real email address.
3. Optionally replace the abstract Miné image blocks with your own photographs later.

## Fastest publishing method: GitHub Pages

1. Upload all files and folders in this project to the root of the `minesyoga/minesyoga` repository.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**, then click **Save**.
5. GitHub will provide a temporary address such as `https://minesyoga.github.io/minesyoga/`.

## Custom domain

In GitHub **Settings → Pages**, enter `minesyoga.com` under **Custom domain**.

GitHub will then show the DNS records needed. In Squarespace Domains, edit the DNS settings for `minesyoga.com` to match those records. Do not cancel the Squarespace domain subscription; only cancel the website subscription after the new website works.

## Files

- `index.html` — Home
- `about.html` — About
- `corporate.html` — Corporate Wellness
- `yoga.html` — Private Yoga
- `children.html` — Children's Yoga
- `contact.html` — Contact
- `assets/styles.css` — Design
- `assets/site.js` — Mobile navigation

## Photo update

This version includes optimized WebP photographs in `assets/images/`.

Upload the entire project to GitHub, replacing existing HTML and CSS files and adding the new `assets/images` folder.


## Compact photo layout

This version uses smaller centered photo cards rather than large full-screen images.
Upload all files to replace the previous version.


## Final adjustments
- Restored the homepage hero to a 50/50 split layout with the seated eyes-closed photo larger and centered on the right
- Cropped the About portrait more tightly so it does not show below the waist
