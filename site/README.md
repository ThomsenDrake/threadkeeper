# Threadkeeper company site

Static source for the threadkeep.si marketing site, following `../brand/BRAND.md`
and Variation B. It is separate from `apps/web`, the existing memory product.

## Preview locally

From the repository root:

```sh
python3 -m http.server 8080 --bind 0.0.0.0 --directory site
```

Open http://localhost:8080. The static design and evidence example work without
a build, account, or database. Static preview does not handle waitlist
submissions. To test the waitlist with local D1:

```sh
pnpm exec wrangler d1 migrations apply WAITLIST --local --persist-to ./node_modules/.cache/threadkeeper-wrangler
pnpm exec wrangler dev --local --persist-to ./node_modules/.cache/threadkeeper-wrangler --compatibility-date 2026-12-04
```

The local date override is for the pinned Wrangler runtime. It does not
change the deployed compatibility date.

The evidence example uses simulated records, not live Cestus data. JavaScript
switches between a linked passage and an unreadable source. Without JavaScript,
the linked passage remains visible with a note about the alternate example.

## Publishing boundary

The root `wrangler.jsonc` serves this directory as Cloudflare Workers Static
Assets and handles waitlist submissions through the `WAITLIST` D1 binding.
Adding or merging it does **not** deploy it. The configuration targets only
`threadkeeper-marketing-site-preview`; it has no production routes or custom
domains. The preview database is not bound to the live Worker.

From the repository root, run `pnpm site:check` to package and validate locally
without uploading. The [Cloudflare preview](https://threadkeeper-marketing-site-preview.drake-t.workers.dev/)
is public; use synthetic addresses for testing. To refresh it, authenticate to
the account that owns the zone and run `pnpm exec wrangler deploy` with this
preview configuration. Do not target the live Worker.

### Live updates — approval required

The `threadkeep.si/*` route already points to `threadkeeper-marketing-site`.
The more specific `threadkeep.si/pitch*` route and the `www` redirect are
independent of the marketing Worker. Do not move the live route to the preview.
After explicit approval, prepare a separate production D1 database, apply the
waitlist migration, and deploy a new version of the live Worker without changing
its routes. Keep the old Worker version available for rollback.

Fonts are the same Latin subsets embedded in the approved brand preview,
self-hosted here with their SIL Open Font License notices in `assets/fonts/OFL.txt`.
The Continuity artwork is unchanged; its SVG viewboxes include clear space.
