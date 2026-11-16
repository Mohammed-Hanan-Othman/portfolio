# Architecture rules

- Use the existing Vite configuration's Nitro Vercel preset for external deployment; it generates Vercel's Build Output API including SSR and static files without catch-all HTML rewrites.
- Keep deployment commands in vercel.json and local development on the existing Vite script so hosted configuration does not change portfolio behavior.