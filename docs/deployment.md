# Deployment — future setup

No deployment was performed. Phase 1 is a local working project. For a Cloudflare Pages demo, set build command `npm run build` and output directory `dist`; use Node 24 or a newer compatible runtime. Vite emits static assets; Pages should serve the SPA fallback for unknown paths. Test direct navigation to /book and /appointments after deployment. Do not add a top-level 404.html that disables SPA fallback.

Future connected deployments require a Supabase project, reviewed migrations/RLS, allowed Auth redirect URLs, public frontend configuration and tested RPCs. Keep privileged credentials only in server-side secret storage. Do not claim email delivery without configuring and testing a provider. CI runs frontend checks and Chromium end-to-end tests; database checks must be added when migrations exist.
