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
without uploading. For a Cloudflare preview, use the account that owns the
zone, confirm `threadkeeper-marketing-site` is unused (or already this preview
with no production bindings), then run `pnpm exec wrangler deploy`. Open the
public `workers.dev` URL from Wrangler and verify the new homepage and its
assets there. Do not run that command against a Worker bound to the live domain.

### Live cutover — approval required

First inspect the Cloudflare zone's apex DNS, Worker routes and custom domains,
Pages domains, and redirects. Public DNS only shows the Cloudflare proxy, not
the existing origin or bindings. Record the current apex route if it exists
and verify that no other apex paths must keep reaching the old origin.

After approval, in **Workers & Pages → threadkeeper-marketing-site → Settings →
Domains & Routes**, add the apex route `threadkeep.si/*` in the `threadkeep.si`
zone (or change that exact route's Worker if it already exists). This leaves
the existing proxied DNS and origin in place and leaves `www` alone. Confirm
that no more-specific or protocol-scoped routes would shadow the new route;
if the existing setup does not allow this single route change, stop and
resolve the conflict before switching. Do not delete any DNS records or Pages
bindings to force it through.

Verify that `https://threadkeep.si/` serves the new site and that
`https://www.threadkeep.si/` still redirects to it. To roll back, remove only
the new route, or point it back to the previous Worker if it was reassigned.
Verify both URLs again.

Fonts are the same Latin subsets embedded in the approved brand preview,
self-hosted here with their SIL Open Font License notices in `assets/fonts/OFL.txt`.
The Continuity artwork is unchanged; its SVG viewboxes include clear space.
