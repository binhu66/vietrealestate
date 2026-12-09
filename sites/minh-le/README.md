# Minh Le website and visitor analytics

This directory contains the personal website, its Cloudflare Worker analytics collector, an authenticated administration dashboard, database schema, tests, and a read-only daily report query.

## Configure

Copy `wrangler.example.jsonc` to `wrangler.jsonc` locally. Fill in your Cloudflare account and D1 identifiers, Supabase public URL and publishable key, and the permitted administrator email. The real deployment configuration is ignored by Git. Never commit secrets, visitor IPs, database exports, or email delivery logs.

The Supabase publishable key is intended for public clients; do not use a service-role key. Report reads verify the Supabase user, confirmed email, and configured administrator allowlist on the server. A public example account must never be allowed to read visitor data.

## Validate and deploy

Run `node --test analytics.test.mjs`. Install Wrangler using its official npm package, then run `wrangler d1 execute <database-name> --remote --file schema.sql` for initial setup and `wrangler deploy --config wrangler.jsonc` to publish. The Worker preserves static assets and injects the analytics script into served HTML pages.

`dist/` contains deployable public assets. `content/` and `scripts/` contain website authoring inputs. `media-source/source.json` contains public media provenance; original media downloads and intermediate research files are not included.

See `ANALYTICS.md` for collection semantics and privacy boundaries.
