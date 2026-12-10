# Abhinav Shrivastava, Advocate-on-Record

Website for Abhinav Shrivastava, Advocate-on-Record, Supreme Court of India. Built by Shadow Creative Labs.

- `src/content.mjs` holds all copy. Facts come from his earlier site (abhinavshrivastava.com), reworded.
- `scripts/build-pages.mjs` generates every HTML page from it (`npm run pages`; runs before `dev` and `build`).
- `scripts/make-logo.py` draws the logo (an A whose crossbar is a balance) and the lettering into `src/marks.js` (`npm run logo`).
- `scripts/precompile-morph.mjs` precomputes the mark-to-name morph into `src/morph.js`. Run it after changing the logo, with `npm run dev` running.
- `npm run dev` (port 5193), `npm run build`, `npm run preview` (port 4194).

## Waiting on the client

- His photographs. The site is built without any; the earlier site has a portrait and event photographs.
- Confirmation of the reworded profile, and of the list of Senior Advocates named on the profile page.
- Blog articles and captions for the media photographs (the earlier site had none).
- Where the contact form should send. For now it opens the visitor's email app; set `site.formEndpoint` to change that.
