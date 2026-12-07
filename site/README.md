# Threadkeeper company site

Static source for the threadkeep.si marketing site, following `../brand/BRAND.md`
and Variation B. It is separate from `apps/web`, the existing memory product.

## Preview locally

From the repository root:

```sh
python3 -m http.server 8080 --bind 0.0.0.0 --directory site
```

Open http://localhost:8080. No package install, build, account, database, external
font request, or API is needed. You can also open `index.html` directly.

The evidence example uses simulated records, not live Cestus data. JavaScript
switches between a linked passage and an unreadable source. Without JavaScript,
the linked passage remains visible with a note about the alternate example.

## Publishing boundary

The root `wrangler.jsonc` serves this directory as Cloudflare Workers Static
Assets. Adding or merging it does **not** deploy it. The configuration only
enables the Worker's `workers.dev` address; it has no production routes or custom
domains.

From the repository root, run `pnpm site:check` to package and validate locally
without uploading. The [Cloudflare preview](https://threadkeeper-marketing-site.drake-t.workers.dev/)
is public. To refresh it before cutover, authenticate to the account that owns
the zone, confirm the Worker still has no production bindings, then run
`pnpm exec wrangler deploy` and verify the homepage and its assets at the preview
URL. Do not run that command against a Worker bound to the live domain.

### Live cutover — approval required

The apex is an active custom domain on the `threadkeeper-website` Pages project,
with a proxied CNAME to `threadkeeper-website.pages.dev`. The only Worker route
in the zone is `threadkeep.si/pitch*`, served by `threadkeeper-pitch`. A separate
redirect rule sends `www.threadkeep.si` to the apex, preserving the path and
query string. Recheck these bindings before cutover.

After approval, in **Workers & Pages → threadkeeper-marketing-site → Settings →
Domains & Routes → Add → Route**, select the `threadkeep.si` zone and add exactly
`threadkeep.si/*`. Use **Route**, not **Custom Domain**, so the Pages binding and
DNS remain in place for rollback. The more specific `threadkeep.si/pitch*` route
keeps precedence; the `www` redirect is unchanged. If the bindings no longer
match the above, stop and recheck the route plan rather than removing DNS or
Pages bindings.

Verify that `https://threadkeep.si/` serves the new homepage and that
`https://www.threadkeep.si/` still redirects to it. Confirm
`https://threadkeep.si/pitch` still responds with the pitch PDF. To roll back,
remove only the new `threadkeep.si/*` route; the existing Pages project resumes
serving the apex. Verify all three URLs again.

Fonts are the same Latin subsets embedded in the approved brand preview,
self-hosted here with their SIL Open Font License notices in `assets/fonts/OFL.txt`.
The Continuity artwork is unchanged; its SVG viewboxes include clear space.
