# Masud Labs — Static Website

This branch contains the plain HTML, CSS, and JavaScript version of the Masud Labs website.

## No Node.js or TypeScript required

The website is static. It uses:
- `index.html` and route folders with their own `index.html`
- `assets/style.css` for design
- `assets/app.js` for page rendering and interactions
- `assets/data.js` for the application catalogue and legal content
- `screenshots/` and `mmusic_privacy/` for existing images and policy documents

## Updating application information

Edit `assets/data.js`. The `window.APPS_DATA` array contains all application entries, features, privacy policies, terms, and data-deletion instructions.

## Updating the website design

Edit `assets/style.css`.

## Updating page layout and behavior

Edit `assets/app.js`.

## Deployment

The `static-html-test` branch workflow builds an artifact only. It does not deploy to the live GitHub Pages site. Do not change the Pages deployment workflow until the static preview has been reviewed.
