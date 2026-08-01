# Hostinger deployment guide

## Build

Run:

```bash
npm install
npm run build
```

This creates the production files in the `dist` folder.

## Upload to Hostinger

Upload the contents of the `dist` folder to the public_html directory.

## Important notes

- The project uses client-side routing, so the included `.htaccess` file rewrites unknown routes to `index.html`.
- If your Hostinger account uses a subfolder install (for example, `example.com/subfolder`), update the `base` setting in `vite.config.ts` accordingly.
- Environment variables such as Supabase and EmailJS are read from Vite env vars at build time. Add them in your hosting panel if the app depends on them.
