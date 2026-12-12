# App Management (Masud Labs)

All app information is managed in `assets/apps.json`. Do not edit the generated `assets/data.js`, generated app route files, or `sitemap.xml` manually; the deployment workflow rebuilds them from `apps.json`.

## Edit an existing app

1. Open [assets/apps.json](https://github.com/masud-labs/masudlabs/blob/main/assets/apps.json).
2. Click the pencil (Edit this file).
3. Find the app object by its `id` or `name`.
4. Change only the values you need, keeping JSON syntax valid.
5. Commit the change to `main`. GitHub Actions will regenerate the site.

Example: change an app's display name and status:

```json
{
  "id": "takalog-money-tracker",
  "slug": "takalog-money-tracker",
  "name": "TakaLog Money Tracker",
  "status": "Ready for Release"
}
```

This is an illustration of fields to edit, not a replacement for the complete app object. Keep all the other existing fields in that object.

## Add a new app

1. Copy one complete existing app object in `assets/apps.json`.
2. Paste it as a new item at the end of the array. Put a comma between the previous object and the new object.
3. Give the new app a unique `id` and a unique lowercase `slug` using letters, numbers, and hyphens only.
4. Update its name, description, category, platform, status, icon key, features, screenshots, store links, and policy text as applicable. Remove copied details that do not belong to the new app.
5. Commit to `main`.

Minimal illustration of the identity fields (copy a full existing object in practice):

```json
{
  "id": "my-new-app",
  "slug": "my-new-app",
  "name": "My New App",
  "shortDescription": "A short, accurate description of the app.",
  "category": "Productivity",
  "platform": "Android",
  "status": "In Development",
  "iconKey": "my-new-app"
}
```

The full object must also retain any other fields required by the current website renderer. The build checks the required fields and duplicate/invalid slugs.

## Remove an app

1. In `assets/apps.json`, find the complete object for the app.
2. Remove that object and its adjacent comma as needed.
3. Commit to `main`.

The next deployment regenerates the app list and sitemap without that app. Its generated app pages will no longer be included in the published artifact.

## After committing

Open the repository's [Actions page](https://github.com/masud-labs/masudlabs/actions). Wait for **Deploy Masud Labs Static Site** to show a green check and **success**. If it fails, open the run and read the failed step before making another change.

Published app pages follow this pattern:

- `https://masudlabs.de5.net/apps/APP-SLUG/`
- `https://masudlabs.de5.net/apps/APP-SLUG/privacy-policy/`
- `https://masudlabs.de5.net/apps/APP-SLUG/terms-of-service/`
- `https://masudlabs.de5.net/apps/APP-SLUG/data-deletion/`

Replace `APP-SLUG` with the exact slug from `assets/apps.json`.

**Important:** Keep privacy, terms, and data-deletion text accurate to the actual app. Do not copy another app's data practices unchanged.
