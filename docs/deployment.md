# Deployment (Vercel)

The site is static. No environment variables or secrets are required.

## From the Vercel dashboard

1. Push the repository to GitHub.
2. In Vercel choose **Add New → Project** and import the repository.
3. Vercel detects Vite. Confirm: build command `npm run build`, output directory `dist`.
4. Deploy.

## From the CLI

```bash
npm i -g vercel
vercel        # preview deployment
vercel --prod
```

## After the first deploy

1. Set the real URLs so canonical links, Open Graph tags and the sitemap are correct. Either edit `site.config.json` (`siteUrl`, `repoUrl`) or add `VITE_SITE_URL` and `VITE_REPO_URL` as Vercel environment variables, then redeploy.
2. Visit `/sitemap.xml` and `/robots.txt`.
3. Submit the sitemap in Google Search Console.
4. Enable private vulnerability reporting in the GitHub repository settings (see SECURITY.md) and add a contact to CODE_OF_CONDUCT.md.

## Routing

`vercel.json` rewrites each app route to `/index.html`, so refreshing or directly opening a supported page or `/tools/<slug>` works. Real files (assets, `sitemap.xml`, `robots.txt`) are served first. Paths not listed in the rewrites receive Vercel's native 404 response instead of the app shell.

To check a deployment, run `curl -I https://<your-domain>/not-a-real-route` and confirm `404`, then run `curl -I https://<your-domain>/tools/json-formatter` and confirm `200`. When adding an app route or tool, add its path to `vercel.json`; `src/tests/vercel-routing.test.ts` checks that all registered app and tool routes are included.
