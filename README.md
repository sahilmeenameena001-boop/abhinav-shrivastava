# Abhinav Shrivastava, Advocate-on-Record

Website for Abhinav Shrivastava, Advocate-on-Record, Supreme Court of India. Built by Shadow Creative Labs.

- `src/content.mjs` holds all copy. Facts come from his earlier site (abhinavshrivastava.com), reworded.
- `scripts/build-pages.mjs` generates every HTML page from it (`npm run pages`; runs before `dev` and `build`).
- `scripts/make-logo.py` reads the client's two logo files (`LOGO/as12.pdf`, the arch-and-gavel emblem, and `LOGO/AS123.pdf`, the AS monogram; the folder is not in git) into `src/marks.js` (`npm run logo`, needs `pip install pymupdf`).
- `scripts/precompile-morph.mjs` precomputes the emblem-to-monogram morph into `src/morph.js`. Run it after changing the logo, with `npm run dev` running.
- `scripts/process-photos.py` enlarges and cleans his own photographs from `PHOTO/old-site` (kept out of git) into `public/images`.
- `npm run dev` (port 5193), `npm run build`, `npm run preview` (port 4194).

## Waiting on the client

- Better photographs of him. His portrait, office and event images come from the earlier site and are small; the portrait is cropped to hide a foreign court house behind him.
- Confirmation of the seven practice areas added from the Diligent Lawyers site (the last seven in `src/content.mjs`).
- Confirmation of the reworded profile, and of the list of Senior Advocates named on the profile page.
- Blog articles and captions for the media photographs (the earlier site had none).
- Where the contact form should send. For now it opens the visitor's email app; set `site.formEndpoint` to change that.
