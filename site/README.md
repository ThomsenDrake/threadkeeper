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

This directory is ready for a static host, but adding or merging it does **not**
deploy it. No hosting configuration, DNS, deployment automation, or memory-app
routes are changed. The existing live marketing source was not present in this
repository when this site was added. The operator must explicitly approve the
hosting cutover separately.

Fonts are the same Latin subsets embedded in the approved brand preview,
self-hosted here with their SIL Open Font License notices in `assets/fonts/OFL.txt`.
The Continuity artwork is unchanged; its SVG viewboxes include clear space.
